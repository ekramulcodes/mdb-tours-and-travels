import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const href = buildWhatsAppUrl(t.floatingWhatsapp.defaultMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.floatingWhatsapp.label} — 01300861791`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#0D2C6C] hover:bg-[#091F4E] text-white border border-white/15 shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47721]"
    >
      <FaWhatsapp className="w-5 h-5 text-[#25D366] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        {t.floatingWhatsapp.label}
      </span>
    </a>
  );
}
