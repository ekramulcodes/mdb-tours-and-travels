import express from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import { BUSINESS_INFO } from './src/data/business.ts';
import {
  BD_MOBILE_REGEX,
  EMAIL_REGEX,
  buildInquiryEmailHtml,
  formatInquiryEmail,
  sanitizeHeaderText,
  type FormSource,
  type InquiryPayload,
} from './src/lib/emailFormatter.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Single configurable recipient email: override anytime via INQUIRY_RECIPIENT_EMAIL env var
// or update BUSINESS_INFO.formRecipientEmail in src/data/business.ts.
function getRecipientEmail(): string {
  const envEmail = process.env.INQUIRY_RECIPIENT_EMAIL?.trim();
  if (envEmail && EMAIL_REGEX.test(envEmail)) {
    return envEmail;
  }
  return BUSINESS_INFO.formRecipientEmail;
}

// Simple bounded in-memory rate limiter (15 requests per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const timestamps = (ipHits.get(ip) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  ipHits.set(ip, timestamps);

  // Periodically prune stale entries so memory stays bounded
  if (ipHits.size > 1000) {
    for (const [key, list] of ipHits.entries()) {
      const fresh = list.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, fresh);
      }
    }
  }

  return false;
}

function sanitizeStringArray(input: unknown, maxItems = 25, maxLen = 140): string[] {
  if (!Array.isArray(input)) return [];
  return input
    .filter((item): item is string => typeof item === 'string')
    .map((item) => sanitizeHeaderText(item).slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

async function sendViaResend(
  recipient: string,
  subject: string,
  html: string,
  text: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const fromAddress =
    process.env.RESEND_FROM?.trim() || 'MDB Tours Website <onboarding@resend.dev>';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        subject,
        html,
        text,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.warn('[mail] Resend rejected request with status', response.status);
      return false;
    }

    return true;
  } catch (err) {
    console.warn('[mail] Resend delivery error:', err instanceof Error ? err.message : 'unknown');
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

async function sendViaSmtp(
  recipient: string,
  subject: string,
  html: string,
  text: string
): Promise<boolean> {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const host = process.env.SMTP_HOST?.trim() || (user && pass ? 'smtp.gmail.com' : '');

  if (!host || !user || !pass) return false;

  const port = Number(process.env.SMTP_PORT || 465);
  const secure = port === 465;
  const from = process.env.SMTP_FROM?.trim() || `"MDB Tours Website" <${user}>`;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to: recipient,
      subject,
      text,
      html,
    });
    return true;
  } catch (err) {
    console.warn('[mail] SMTP delivery error:', err instanceof Error ? err.message : 'unknown');
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.post('/api/inquiry', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        delivered: false,
        error: 'Too many submissions. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, delivered: false, error: 'Invalid request body.' });
      return;
    }

    // Honeypot bot check — return silent success without dispatching email
    if (typeof body._honey === 'string' && body._honey.trim().length > 0) {
      res.json({ ok: true, delivered: true, mode: 'server_sent' });
      return;
    }

    const fullName = typeof body.fullName === 'string' ? sanitizeHeaderText(body.fullName) : '';
    const mobile = typeof body.mobile === 'string' ? body.mobile.replace(/\D/g, '') : '';
    const country = typeof body.country === 'string' ? sanitizeHeaderText(body.country) : '';
    const visaType = typeof body.visaType === 'string' ? sanitizeHeaderText(body.visaType) : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 1500) : '';
    const language = body.language === 'bn' ? 'bn' : 'en';
    const formSource: FormSource =
      body.formSource === 'Document Checklist' ? 'Document Checklist' : 'Visa Inquiry Form';
    const checklistReady = sanitizeStringArray(body.checklistReady);
    const checklistMissing = sanitizeStringArray(body.checklistMissing);

    if (!fullName || fullName.length > 120) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please enter a valid full name.',
      });
      return;
    }

    if (!BD_MOBILE_REGEX.test(mobile)) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please enter a valid 11-digit Bangladeshi mobile number starting with 013–019.',
      });
      return;
    }

    if (!country || country.length > 100) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please select a target country.',
      });
      return;
    }

    if (!visaType || visaType.length > 120) {
      res.status(400).json({
        ok: false,
        delivered: false,
        error: 'Please select a visa type.',
      });
      return;
    }

    const payload: InquiryPayload = {
      fullName,
      mobile,
      country,
      visaType,
      notes,
      formSource,
      language,
      checklistReady,
      checklistMissing,
    };

    const recipient = getRecipientEmail();
    const formatted = formatInquiryEmail(payload);
    const html = buildInquiryEmailHtml(payload, formatted);

    const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
    const hasSmtp = Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim());

    let delivered = false;
    if (hasResend) {
      delivered = await sendViaResend(recipient, formatted.subject, html, formatted.plainText);
    } else if (hasSmtp) {
      delivered = await sendViaSmtp(recipient, formatted.subject, html, formatted.plainText);
    }

    res.json({
      ok: true,
      delivered,
      mode: delivered ? 'server_sent' : 'client_relay',
      recipient,
      subject: formatted.subject,
      headline: formatted.headline,
      description: formatted.description,
      plainText: formatted.plainText,
      whatsappText: formatted.whatsappText,
    });
  });

  app.all(/^\/api(\/.*)?$/, (_req, res) => {
    res.status(404).json({ ok: false, error: 'API route not found.' });
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MDB Tours server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
