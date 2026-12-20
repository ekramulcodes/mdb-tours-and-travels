import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiCheckCircle, FiCopy, FiCheck, FiEdit2 } from 'react-icons/fi';
import { BUSINESS_INFO, buildWhatsAppUrl, normalizeDigitsToAscii } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

interface InquiryFormProps {
  defaultVisaType?: string;
  showNotesField?: boolean;
}

const BD_MOBILE_REGEX = /^01[3-9][0-9]{8}$/;

export function InquiryForm({ defaultVisaType = '', showNotesField = true }: InquiryFormProps) {
  const { language, t } = useLanguage();
  const f = t.inquiry.form;

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [country, setCountry] = useState('');
  const [visaType, setVisaType] = useState(defaultVisaType);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = normalizeDigitsToAscii(e.target.value);
    const digitsOnly = normalized.replace(/\D/g, '').slice(0, 11);
    setMobile(digitsOnly);
    if (errorMsg) {
      setErrorMsg('');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedMobile = mobile.trim();

    if (!trimmedName) {
      setErrorMsg(language === 'en' ? 'Please enter your full name.' : 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।');
      return;
    }

    if (!BD_MOBILE_REGEX.test(trimmedMobile)) {
      setErrorMsg(f.phoneError);
      return;
    }

    if (!country) {
      setErrorMsg(
        language === 'en' ? 'Please select your target country.' : 'অনুগ্রহ করে গন্তব্য দেশ নির্বাচন করুন।'
      );
      return;
    }

    if (!visaType) {
      setErrorMsg(
        language === 'en' ? 'Please select your visa type.' : 'অনুগ্রহ করে ভিসার ধরন নির্বাচন করুন।'
      );
      return;
    }

    setErrorMsg('');

    const lines = [
      'Assalamu Alaikum MDB Tours and Travels,',
      'I would like to request visa processing information:',
      '',
      `Name: ${trimmedName}`,
      `Mobile: ${trimmedMobile}`,
      `Target Country: ${country}`,
      `Visa Type: ${visaType}`,
    ];

    if (notes.trim()) {
      lines.push(`Additional Details: ${notes.trim()}`);
    }

    lines.push('', 'Sent via MDB Tours and Travels website');

    const formattedMessage = lines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(formattedMessage, BUSINESS_INFO.primaryWhatsappNumber);

    setSubmittedPayload({
      message: formattedMessage,
      whatsappUrl,
    });

    // Open WhatsApp link in a new tab via synthetic anchor (avoids window.open popup blocks)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  if (submittedPayload) {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <FiCheckCircle className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-bold text-[#0D2C6C]">{f.readyTitle}</h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">{f.readyDesc}</p>
          </div>
        </div>

        <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-md p-4 text-sm text-slate-700 whitespace-pre-line font-mono leading-relaxed">
          {submittedPayload.message}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={submittedPayload.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#F47721] hover:bg-[#DC6515] rounded-md transition-colors whitespace-nowrap"
          >
            <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{f.openWhatsappBtn}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0D2C6C] bg-white border border-[#E2E8F0] hover:bg-[#F5F7FA] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <FiCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <FiCopy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? f.copiedMsgBtn : f.copyMsgBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubmittedPayload(null)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0D2C6C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FiEdit2 className="w-4 h-4" aria-hidden="true" />
            <span>{f.resetBtn}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 space-y-5"
      noValidate={false}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-name" className="block text-sm font-semibold text-[#0D2C6C] mb-1.5">
            {f.nameLabel} <span className="text-[#F47721]">*</span>
          </label>
          <input
            id="inquiry-name"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={f.namePlaceholder}
            className="w-full h-11 px-3.5 text-sm text-slate-900 bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#0D2C6C] focus:ring-2 focus:ring-[#0D2C6C]/15 transition-colors"
          />
        </div>

        {/* Bangladeshi Mobile Number with HTML5 validation */}
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-mobile" className="block text-sm font-semibold text-[#0D2C6C] mb-1.5">
            {f.phoneLabel} <span className="text-[#F47721]">*</span>
          </label>
          <input
            id="inquiry-mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            required
            maxLength={11}
            pattern="01[3-9][0-9]{8}"
            title={f.phoneError}
            value={mobile}
            onChange={handleMobileChange}
            placeholder={f.phonePlaceholder}
            className="w-full h-11 px-3.5 text-sm text-slate-900 bg-white border border-[#CBD5E1] rounded-md tabular-nums focus:outline-none focus:border-[#0D2C6C] focus:ring-2 focus:ring-[#0D2C6C]/15 transition-colors"
          />
          <p className="text-xs text-slate-500 mt-1.5">{f.phoneHelper}</p>
        </div>

        {/* Target Country */}
        <div>
          <label htmlFor="inquiry-country" className="block text-sm font-semibold text-[#0D2C6C] mb-1.5">
            {f.countryLabel} <span className="text-[#F47721]">*</span>
          </label>
          <select
            id="inquiry-country"
            name="country"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full h-11 px-3 text-sm text-slate-900 bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#0D2C6C] focus:ring-2 focus:ring-[#0D2C6C]/15 transition-colors"
          >
            <option value="">{f.countryPlaceholder}</option>
            {t.inquiry.countries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Visa Type */}
        <div>
          <label htmlFor="inquiry-visa-type" className="block text-sm font-semibold text-[#0D2C6C] mb-1.5">
            {f.visaTypeLabel} <span className="text-[#F47721]">*</span>
          </label>
          <select
            id="inquiry-visa-type"
            name="visaType"
            required
            value={visaType}
            onChange={(e) => setVisaType(e.target.value)}
            className="w-full h-11 px-3 text-sm text-slate-900 bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#0D2C6C] focus:ring-2 focus:ring-[#0D2C6C]/15 transition-colors"
          >
            <option value="">{f.visaTypePlaceholder}</option>
            {t.inquiry.visaTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Optional Notes */}
        {showNotesField && (
          <div className="sm:col-span-2">
            <label htmlFor="inquiry-notes" className="block text-sm font-semibold text-[#0D2C6C] mb-1.5">
              {f.notesLabel}
            </label>
            <textarea
              id="inquiry-notes"
              name="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={f.notesPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#0D2C6C] focus:ring-2 focus:ring-[#0D2C6C]/15 transition-colors resize-y"
            />
          </div>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
        >
          {errorMsg}
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#F47721] hover:bg-[#DC6515] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2C6C]"
        >
          <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{f.submitBtn}</span>
        </button>
      </div>
    </form>
  );
}
