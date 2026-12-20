import React from 'react';
import { FiPhone, FiMail, FiMapPin, FiClock, FiExternalLink } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook } from 'react-icons/fa';
import { BUSINESS_INFO, buildWhatsAppUrl, formatDigits } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { InquiryForm } from '../components/InquiryForm';

export function ContactPage() {
  const { language, t } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F5F7FA] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#F47721] mb-2">{t.contactPage.kicker}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0D2C6C] max-w-3xl">
            {t.contactPage.heading}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            {t.contactPage.subheading}
          </p>
        </div>
      </section>

      {/* Contact Details + Map (Left) and Full Inquiry Form (Right) */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Clickable Phone Cards, Email, Address & Google Maps Iframe */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-lg font-bold text-[#0D2C6C] mb-3">
                  {t.contactPage.phoneSectionTitle}
                </h2>
                <div className="space-y-3">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <div
                      key={phone.display}
                      className="bg-white border border-[#E2E8F0] rounded-lg p-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500">
                          {language === 'en' ? phone.labelEn : phone.labelBn}
                        </div>
                        <a
                          href={phone.href}
                          className="text-base font-bold text-[#0D2C6C] hover:text-[#F47721] transition-colors tabular-nums block mt-0.5"
                        >
                          {formatDigits(phone.display, language)}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={phone.href}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0D2C6C] border border-[#E2E8F0] hover:bg-[#F5F7FA] rounded-md transition-colors whitespace-nowrap"
                        >
                          <FiPhone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.contactPage.callNow}</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(t.floatingWhatsapp.defaultMessage, phone.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0D2C6C] hover:bg-[#091F4E] rounded-md transition-colors whitespace-nowrap"
                        >
                          <FaWhatsapp className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                          <span>{t.contactPage.whatsappChat}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Email, Address & Hours */}
              <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-lg p-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <FiMail className="w-4 h-4 text-[#F47721] shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-500">
                      {t.contactPage.emailLabel}
                    </div>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="font-semibold text-[#0D2C6C] hover:text-[#F47721] transition-colors break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FiMapPin className="w-4 h-4 text-[#F47721] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      {t.contactPage.addressLabel}
                    </div>
                    <div className="font-semibold text-[#0D2C6C]">
                      {language === 'en' ? BUSINESS_INFO.addressEn : BUSINESS_INFO.addressBn}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FiClock className="w-4 h-4 text-[#F47721] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      {t.contactPage.hoursLabel}
                    </div>
                    <div className="font-medium text-slate-700">
                      {language === 'en' ? BUSINESS_INFO.officeHoursEn : BUSINESS_INFO.officeHoursBn}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaFacebook className="w-4 h-4 text-[#F47721] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      {language === 'en' ? 'Facebook' : 'ফেসবুক পেজ'}
                    </div>
                    <a
                      href={BUSINESS_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0D2C6C] hover:text-[#F47721] transition-colors"
                    >
                      <span>
                        {language === 'en'
                          ? 'Visit MDB Tours on Facebook'
                          : 'ফেসবুকে এম ডি বি ট্যুরস দেখুন'}
                      </span>
                      <FiExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Google Maps Iframe for Baparipara, Khilkhet, Dhaka-1229 */}
              <div className="border border-[#E2E8F0] rounded-lg overflow-hidden bg-[#F5F7FA]">
                <iframe
                  title={t.contactPage.mapTitle}
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64 border-0 block"
                  allowFullScreen
                />
                <div className="px-4 py-3 bg-white border-t border-[#E2E8F0] flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-slate-600">
                    {language === 'en' ? BUSINESS_INFO.shortAddressEn : BUSINESS_INFO.shortAddressBn}
                  </span>
                  <a
                    href={BUSINESS_INFO.googleMapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0D2C6C] hover:text-[#F47721] whitespace-nowrap"
                  >
                    <span>{t.contactPage.directionsLink}</span>
                    <FiExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Full Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="mb-5">
                <h2 className="text-2xl font-bold text-[#0D2C6C]">{t.inquiry.heading}</h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed">
                  {t.inquiry.subheading}
                </p>
              </div>
              <InquiryForm showNotesField={true} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
