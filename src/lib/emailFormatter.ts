export type FormSource = 'Visa Inquiry Form' | 'Document Checklist';

export interface InquiryPayload {
  fullName: string;
  mobile: string;
  country: string;
  visaType: string;
  notes?: string;
  formSource?: FormSource;
  language?: 'en' | 'bn';
  checklistReady?: string[];
  checklistMissing?: string[];
}

export interface FormattedInquiryEmail {
  subject: string;
  headline: string;
  description: string;
  plainText: string;
  whatsappText: string;
  submittedAt: string;
}

export const BD_MOBILE_REGEX = /^01[3-9][0-9]{8}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatDhakaTimestamp(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date) + ' (BST)';
  } catch {
    return date.toISOString();
  }
}

export function formatInquiryEmail(payload: InquiryPayload): FormattedInquiryEmail {
  const fullName = sanitizeHeaderText(payload.fullName);
  const mobile = sanitizeHeaderText(payload.mobile);
  const country = sanitizeHeaderText(payload.country);
  const visaType = sanitizeHeaderText(payload.visaType);
  const formSource: FormSource =
    payload.formSource === 'Document Checklist' ? 'Document Checklist' : 'Visa Inquiry Form';
  const notes = (payload.notes || '').trim();
  const ready = (payload.checklistReady || []).map((item) => item.trim()).filter(Boolean);
  const missing = (payload.checklistMissing || []).map((item) => item.trim()).filter(Boolean);
  const submittedAt = formatDhakaTimestamp();

  const subject =
    formSource === 'Document Checklist'
      ? `[MDB Tours Checklist] ${visaType} — ${country} (${fullName})`
      : `[MDB Tours Inquiry] ${visaType} — ${country} (${fullName})`;

  const headline =
    formSource === 'Document Checklist'
      ? `New Document Checklist Submission — ${visaType}`
      : `New Visa Inquiry — ${visaType}`;

  const descriptionParts: string[] = [
    `${fullName} submitted a ${formSource.toLowerCase()} for ${visaType} (${country}).`,
  ];

  if (notes) {
    descriptionParts.push(`Applicant Note: ${notes}`);
  } else {
    descriptionParts.push('Please contact the applicant to confirm eligibility, document checklist, and appointment timing.');
  }

  if (ready.length > 0 || missing.length > 0) {
    descriptionParts.push(
      `Checklist Status: ${ready.length} ready, ${missing.length} needed.`
    );
  }

  const description = descriptionParts.join('\n');

  const lines: string[] = [
    'MDB TOURS AND TRAVELS — WEBSITE SUBMISSION',
    '===========================================',
    `Title: ${headline}`,
    `Submitted At: ${submittedAt}`,
    `Form Source: ${formSource}`,
    `Preferred Language: ${payload.language === 'bn' ? 'Bengali (বাংলা)' : 'English'}`,
    '',
    'APPLICANT DETAILS',
    '-----------------',
    `Full Name: ${fullName}`,
    `Mobile Number: ${mobile}`,
    `Target Country: ${country}`,
    `Visa Type: ${visaType}`,
  ];

  if (notes) {
    lines.push('', 'INQUIRY DESCRIPTION / NOTES', '---------------------------', notes);
  }

  if (ready.length > 0 || missing.length > 0) {
    lines.push('', 'DOCUMENT CHECKLIST STATUS', '-------------------------');
    lines.push(`Ready (${ready.length}): ${ready.length > 0 ? ready.join(', ') : 'None ticked yet'}`);
    lines.push(`Needs Guidance (${missing.length}): ${missing.length > 0 ? missing.join(', ') : 'None'}`);
  }

  lines.push(
    '',
    'QUICK ACTIONS',
    '-------------',
    `Call Applicant: tel:+88${mobile}`,
    `WhatsApp Applicant: https://wa.me/88${mobile}`,
    '',
    'Sent automatically from the MDB Tours and Travels website.'
  );

  const whatsappLines: string[] = [
    'Assalamu Alaikum MDB Tours and Travels,',
    formSource === 'Document Checklist'
      ? 'I have submitted my document checklist via your website:'
      : 'I would like to request visa processing information:',
    '',
    `Name: ${fullName}`,
    `Mobile: ${mobile}`,
    `Target Country: ${country}`,
    `Visa Type: ${visaType}`,
  ];

  if (notes) {
    whatsappLines.push(`Additional Details: ${notes}`);
  }

  if (ready.length > 0 || missing.length > 0) {
    whatsappLines.push(
      `Documents Ready (${ready.length}): ${ready.length > 0 ? ready.join(', ') : 'None ticked yet'}`
    );
    if (missing.length > 0) {
      whatsappLines.push(`Need Guidance On: ${missing.join(', ')}`);
    }
  }

  whatsappLines.push('', 'Sent via MDB Tours and Travels website');

  return {
    subject,
    headline,
    description,
    plainText: lines.join('\n'),
    whatsappText: whatsappLines.join('\n'),
    submittedAt,
  };
}

export function buildInquiryEmailHtml(
  payload: InquiryPayload,
  formatted: FormattedInquiryEmail
): string {
  const safeName = escapeHtml(sanitizeHeaderText(payload.fullName));
  const safeMobile = escapeHtml(sanitizeHeaderText(payload.mobile));
  const safeCountry = escapeHtml(sanitizeHeaderText(payload.country));
  const safeVisaType = escapeHtml(sanitizeHeaderText(payload.visaType));
  const safeSource = escapeHtml(
    payload.formSource === 'Document Checklist' ? 'Document Checklist' : 'Visa Inquiry Form'
  );
  const safeLang = payload.language === 'bn' ? 'Bengali (বাংলা)' : 'English';
  const safeNotes = (payload.notes || '').trim()
    ? escapeHtml((payload.notes || '').trim()).replace(/\r?\n/g, '<br />')
    : '';
  const safeHeadline = escapeHtml(formatted.headline);
  const safeDescription = escapeHtml(formatted.description).replace(/\r?\n/g, '<br />');
  const safeSubmittedAt = escapeHtml(formatted.submittedAt);
  const digitsOnly = payload.mobile.replace(/\D/g, '');
  const telHref = `tel:+88${digitsOnly}`;
  const waHref = `https://wa.me/88${digitsOnly}`;

  const ready = (payload.checklistReady || []).map((item) => item.trim()).filter(Boolean);
  const missing = (payload.checklistMissing || []).map((item) => item.trim()).filter(Boolean);

  const checklistSection =
    ready.length > 0 || missing.length > 0
      ? `
        <tr>
          <td style="padding: 0 28px 20px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
              <tr>
                <td style="background-color: #F5F7FA; padding: 10px 14px; font-size: 12px; font-weight: 700; color: #0D2C6C; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid #E2E8F0;">
                  Document Checklist Status
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 14px; font-size: 13px; color: #334155; line-height: 1.6;">
                  <div style="margin-bottom: 8px;"><strong style="color: #166534;">Ready (${ready.length}):</strong> ${
                    ready.length > 0 ? ready.map(escapeHtml).join(', ') : 'None ticked yet'
                  }</div>
                  <div><strong style="color: #9A3412;">Needs Guidance (${missing.length}):</strong> ${
                    missing.length > 0 ? missing.map(escapeHtml).join(', ') : 'None'
                  }</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `
      : '';

  const notesSection = safeNotes
    ? `
      <tr>
        <td style="padding: 0 28px 20px;">
          <div style="font-size: 12px; font-weight: 700; color: #0D2C6C; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 8px;">
            Applicant Description / Notes
          </div>
          <div style="background-color: #F8FAFC; border-left: 3px solid #F47721; border-radius: 4px; padding: 12px 14px; font-size: 14px; color: #1E293B; line-height: 1.6;">
            ${safeNotes}
          </div>
        </td>
      </tr>
    `
    : '';

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeHeadline}</title>
  </head>
  <body style="margin: 0; padding: 24px 12px; background-color: #F1F5F9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #0F172A;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 620px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 10px; overflow: hidden;">
      <tr>
        <td style="background-color: #0D2C6C; padding: 22px 28px; border-bottom: 4px solid #F47721;">
          <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #FDBA74; margin-bottom: 4px;">
            MDB Tours and Travels · Website Notification
          </div>
          <h1 style="margin: 0; font-size: 20px; line-height: 1.3; font-weight: 700; color: #FFFFFF;">
            ${safeHeadline}
          </h1>
          <div style="margin-top: 6px; font-size: 12px; color: #CBD5E1;">
            Submitted on ${safeSubmittedAt} · ${safeSource}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding: 22px 28px 16px;">
          <div style="font-size: 14px; color: #334155; line-height: 1.6;">
            ${safeDescription}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding: 0 28px 20px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
            <tr>
              <td style="padding: 11px 14px; background-color: #F8FAFC; font-size: 13px; font-weight: 600; color: #475569; width: 38%; border-bottom: 1px solid #E2E8F0;">Full Name</td>
              <td style="padding: 11px 14px; font-size: 14px; font-weight: 600; color: #0F172A; border-bottom: 1px solid #E2E8F0;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 11px 14px; background-color: #F8FAFC; font-size: 13px; font-weight: 600; color: #475569; border-bottom: 1px solid #E2E8F0;">Mobile Number</td>
              <td style="padding: 11px 14px; font-size: 14px; font-weight: 600; border-bottom: 1px solid #E2E8F0;">
                <a href="${telHref}" style="color: #0D2C6C; text-decoration: none;">${safeMobile}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 11px 14px; background-color: #F8FAFC; font-size: 13px; font-weight: 600; color: #475569; border-bottom: 1px solid #E2E8F0;">Target Country</td>
              <td style="padding: 11px 14px; font-size: 14px; color: #0F172A; border-bottom: 1px solid #E2E8F0;">${safeCountry}</td>
            </tr>
            <tr>
              <td style="padding: 11px 14px; background-color: #F8FAFC; font-size: 13px; font-weight: 600; color: #475569; border-bottom: 1px solid #E2E8F0;">Visa Type</td>
              <td style="padding: 11px 14px; font-size: 14px; color: #0F172A; border-bottom: 1px solid #E2E8F0;">${safeVisaType}</td>
            </tr>
            <tr>
              <td style="padding: 11px 14px; background-color: #F8FAFC; font-size: 13px; font-weight: 600; color: #475569;">Preferred Language</td>
              <td style="padding: 11px 14px; font-size: 14px; color: #0F172A;">${safeLang}</td>
            </tr>
          </table>
        </td>
      </tr>
      ${notesSection}
      ${checklistSection}
      <tr>
        <td style="padding: 4px 28px 26px;">
          <table role="presentation" cellspacing="0" cellpadding="0">
            <tr>
              <td style="padding-right: 10px;">
                <a href="${telHref}" style="display: inline-block; padding: 10px 18px; background-color: #0D2C6C; color: #FFFFFF; font-size: 13px; font-weight: 600; text-decoration: none; border-radius: 6px;">
                  Call ${safeMobile}
                </a>
              </td>
              <td>
                <a href="${waHref}" style="display: inline-block; padding: 10px 18px; background-color: #F47721; color: #FFFFFF; font-size: 13px; font-weight: 600; text-decoration: none; border-radius: 6px;">
                  Message on WhatsApp
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="background-color: #F8FAFC; padding: 14px 28px; border-top: 1px solid #E2E8F0; font-size: 12px; color: #64748B;">
          MDB Tours and Travels · Baparipara, Khilkhet, Dhaka-1229, Bangladesh
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildFormSubmitPayload(
  payload: InquiryPayload,
  formatted: FormattedInquiryEmail
): Record<string, string> {
  const fields: Record<string, string> = {
    _subject: formatted.subject,
    _template: 'table',
    _captcha: 'false',
    Title: formatted.headline,
    Description: formatted.description,
    'Applicant Name': sanitizeHeaderText(payload.fullName),
    'Mobile Number': sanitizeHeaderText(payload.mobile),
    'Target Country': sanitizeHeaderText(payload.country),
    'Visa Type': sanitizeHeaderText(payload.visaType),
    'Form Source':
      payload.formSource === 'Document Checklist' ? 'Document Checklist' : 'Visa Inquiry Form',
    'Preferred Language': payload.language === 'bn' ? 'Bengali (বাংলা)' : 'English',
    'Submitted At': formatted.submittedAt,
  };

  if ((payload.notes || '').trim()) {
    fields['Additional Notes'] = (payload.notes || '').trim();
  }

  const ready = (payload.checklistReady || []).map((item) => item.trim()).filter(Boolean);
  const missing = (payload.checklistMissing || []).map((item) => item.trim()).filter(Boolean);
  if (ready.length > 0 || missing.length > 0) {
    fields[`Documents Ready (${ready.length})`] = ready.length > 0 ? ready.join(', ') : 'None ticked yet';
    fields[`Documents Needed (${missing.length})`] = missing.length > 0 ? missing.join(', ') : 'None';
  }

  return fields;
}
