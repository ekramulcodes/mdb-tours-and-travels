import { BUSINESS_INFO, buildMailtoUrl, buildWhatsAppUrl } from '../data/business';
import {
  buildFormSubmitPayload,
  formatInquiryEmail,
  type InquiryPayload,
} from './emailFormatter';

export type EmailDeliveryStatus = 'sent' | 'needs_activation' | 'fallback';

export interface SubmitInquiryResult {
  status: EmailDeliveryStatus;
  subject: string;
  headline: string;
  description: string;
  plainText: string;
  whatsappText: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

interface ServerInquiryResponse {
  ok?: boolean;
  delivered?: boolean;
  mode?: 'server_sent' | 'client_relay';
  recipient?: string;
  subject?: string;
  headline?: string;
  description?: string;
  plainText?: string;
  whatsappText?: string;
  error?: string;
}

async function sendViaFormSubmit(
  recipient: string,
  payload: InquiryPayload,
  formatted: ReturnType<typeof formatInquiryEmail>
): Promise<'sent' | 'needs_activation' | 'fallback'> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(buildFormSubmitPayload(payload, formatted)),
      signal: controller.signal,
    });

    if (!response.ok) {
      return 'fallback';
    }

    const data = (await response.json().catch(() => null)) as {
      success?: string | boolean;
      message?: string;
    } | null;

    if (data?.success === true || data?.success === 'true') {
      return 'sent';
    }

    const msg = String(data?.message || '').toLowerCase();
    if (msg.includes('activat') || msg.includes('confirm')) {
      return 'needs_activation';
    }

    return 'fallback';
  } catch {
    return 'fallback';
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function submitInquiryToEmail(
  payload: InquiryPayload,
  honeypotValue = ''
): Promise<SubmitInquiryResult> {
  const formatted = formatInquiryEmail(payload);
  let recipient: string = BUSINESS_INFO.formRecipientEmail;
  let subject = formatted.subject;
  let headline = formatted.headline;
  let description = formatted.description;
  let plainText = formatted.plainText;
  let whatsappText = formatted.whatsappText;
  let status: EmailDeliveryStatus = 'fallback';

  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    let serverData: ServerInquiryResponse | null = null;
    try {
      const apiBase = import.meta.env.BASE_URL.replace(/\/$/, '');
      const response = await fetch(`${apiBase}/api/inquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          _honey: honeypotValue,
        }),
        signal: controller.signal,
      });

      if (response.status === 400 || response.status === 429) {
        const errBody = (await response.json().catch(() => null)) as ServerInquiryResponse | null;
        throw new Error(errBody?.error || 'Unable to submit your inquiry right now.');
      }

      if (response.ok) {
        serverData = (await response.json().catch(() => null)) as ServerInquiryResponse | null;
      }
    } finally {
      window.clearTimeout(timeoutId);
    }

    if (serverData?.recipient) recipient = serverData.recipient;
    if (serverData?.subject) subject = serverData.subject;
    if (serverData?.headline) headline = serverData.headline;
    if (serverData?.description) description = serverData.description;
    if (serverData?.plainText) plainText = serverData.plainText;
    if (serverData?.whatsappText) whatsappText = serverData.whatsappText;

    if (serverData?.delivered && serverData?.mode === 'server_sent') {
      status = 'sent';
    } else {
      status = await sendViaFormSubmit(recipient, payload, {
        ...formatted,
        subject,
        headline,
        description,
        plainText,
        whatsappText,
      });
    }
  } catch (err) {
    if (err instanceof Error && err.message && !err.message.toLowerCase().includes('fetch')) {
      throw err;
    }
    // Static hosting fallback (e.g., GitHub Pages without Node backend)
    status = await sendViaFormSubmit(recipient, payload, formatted);
  }

  return {
    status,
    subject,
    headline,
    description,
    plainText,
    whatsappText,
    whatsappUrl: buildWhatsAppUrl(whatsappText, BUSINESS_INFO.primaryWhatsappNumber),
    mailtoUrl: buildMailtoUrl(recipient, subject, plainText),
  };
}
