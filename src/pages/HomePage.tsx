import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiGlobe,
  FiShield,
  FiArrowRight,
  FiPhone,
  FiClock,
  FiMapPin,
} from 'react-icons/fi';
import { BUSINESS_INFO, formatDigits } from '../data/business';
import { REGION_LABELS, WORK_COUNTRIES } from '../data/workCountries';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/SafeImage';
import { InquiryForm } from '../components/InquiryForm';

export function HomePage() {
  const { language, t } = useLanguage();

  const scrollToInquiry = () => {
    const el = document.getElementById('quick-inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. Hero Section — Asymmetric Split Layout */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Direct Value Proposition & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-medium text-slate-500 mb-3">
                {t.hero.kicker}
              </p>

              <h1 className="text-[clamp(2.1rem,3.6vw,3.25rem)] font-bold tracking-tight text-[#0D2C6C] leading-[1.14]">
                {t.hero.headline}
              </h1>

              <p className="mt-5 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
                {t.hero.subtext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToInquiry}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#F47721] hover:bg-[#DC6515] rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2C6C]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <FiArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href={BUSINESS_INFO.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0D2C6C] bg-white border border-[#0D2C6C] hover:bg-[#F5F7FA] rounded-md transition-colors whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2C6C]"
                >
                  <FiPhone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Right Column: High-Res Aviation & Passport Photography */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#F5F7FA] flex flex-col h-full">
                <div className="relative flex-1 min-h-[260px] sm:min-h-[340px]">
                  <SafeImage
                    src={BUSINESS_INFO.assets.heroPhoto}
                    alt={t.hero.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel="MDB Tours and Travels — Visa & Travel Desk"
                  />
                </div>
                <div className="px-4 py-3 bg-white border-t border-[#E2E8F0] flex items-center justify-between gap-4 text-xs text-slate-600">
                  <span>{t.hero.photoCaption}</span>
                  <span className="font-semibold text-[#0D2C6C] whitespace-nowrap tabular-nums">
                    {language === 'en' ? 'Est. 1990' : 'প্রতিষ্ঠিত ১৯৯০'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip — 4 Horizontal Metrics Separated by Thin Dividers */}
      <section className="bg-[#F5F7FA] border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {t.trustStrip.map((item) => (
              <div key={item.title} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="text-base font-bold text-[#0D2C6C] tabular-nums">
                  {item.title}
                </div>
                <div className="text-sm text-slate-600 mt-1">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Overseas Work Permit Countries Grid (15 Countries) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F47721] mb-2">
                {t.homeServices.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D2C6C]">
                {t.homeServices.heading}
              </h2>
              <p className="text-slate-600 mt-2.5 text-base leading-relaxed">
                {t.homeServices.subheading}
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D2C6C] hover:text-[#F47721] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.homeServices.viewAllServices}</span>
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Partner Coordination Credit (RL-1127, Swajan Overseas) */}
          <div className="mb-8 bg-[#F5F7FA] border border-[#E2E8F0] border-l-4 border-l-[#F47721] rounded-md px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0D2C6C]">
              <FiShield className="w-4 h-4 text-[#F47721] shrink-0" aria-hidden="true" />
              <span>
                {language === 'en' ? BUSINESS_INFO.partnerCreditEn : BUSINESS_INFO.partnerCreditBn}
              </span>
            </div>
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              {language === 'en'
                ? `${BUSINESS_INFO.partnerLicenseEn} · ${BUSINESS_INFO.partnerNameEn}`
                : `${BUSINESS_INFO.partnerLicenseBn} · ${BUSINESS_INFO.partnerNameBn}`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORK_COUNTRIES.map((country) => (
              <article
                key={country.id}
                className="flex flex-col justify-between bg-white border border-[#E2E8F0] hover:border-[#0D2C6C]/40 rounded-lg p-6 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {formatDigits(country.number, language)} ·{' '}
                      {REGION_LABELS[country.region][language]}
                    </span>
                    <span className="w-8 h-8 rounded-md bg-[#F5F7FA] border border-[#E2E8F0] flex items-center justify-center text-[#0D2C6C] shrink-0">
                      <FiGlobe className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0D2C6C] leading-snug">
                    {language === 'en' ? country.nameEn : country.nameBn}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {language === 'en' ? country.descriptionEn : country.descriptionBn}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                  <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                    {language === 'en' ? country.sectorsEn : country.sectorsBn}
                  </p>
                  <Link
                    to={`/services?country=${country.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D2C6C] hover:text-[#F47721] transition-colors whitespace-nowrap"
                  >
                    <span>{t.homeServices.checkRequirements}</span>
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Proprietor's Note Section */}
      <section className="bg-[#F5F7FA] border-y border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden max-w-md mx-auto lg:max-w-none">
                <div className="aspect-square w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={BUSINESS_INFO.assets.proprietorPhoto}
                    alt={`${BUSINESS_INFO.proprietorFull} — Proprietor, MDB Tours and Travels`}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={BUSINESS_INFO.proprietorShort}
                  />
                </div>
                <div className="px-5 py-4 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-base font-bold text-[#0D2C6C]">
                      {language === 'en' ? BUSINESS_INFO.proprietorShort : BUSINESS_INFO.proprietorBn}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {t.proprietorNote.badge}
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#0D2C6C] tabular-nums">
                    {formatDigits(BUSINESS_INFO.primaryPhoneDisplay, language)}
                  </span>
                </div>
              </div>
            </div>

            {/* Grounded Message Column */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#F47721] mb-2">
                {t.proprietorNote.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D2C6C]">
                {t.proprietorNote.heading}
              </h2>

              <div className="mt-5 space-y-4 text-base text-slate-700 leading-relaxed">
                {t.proprietorNote.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 pt-6 border-t border-[#CBD5E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold text-[#0D2C6C]">
                    {t.proprietorNote.signatureName}
                  </div>
                  <div className="text-sm text-slate-600">
                    {t.proprietorNote.signatureRole}
                  </div>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D2C6C] hover:text-[#F47721] transition-colors whitespace-nowrap"
                >
                  <span>{t.proprietorNote.readMoreLink}</span>
                  <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quick Callback / Inquiry Form Section */}
      <section id="quick-inquiry" className="bg-white py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#F47721] mb-2">
                  {t.inquiry.kicker}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0D2C6C]">
                  {t.inquiry.heading}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {t.inquiry.subheading}
                </p>
              </div>

              <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-lg p-5 space-y-4">
                <h3 className="text-sm font-bold text-[#0D2C6C]">
                  {t.inquiry.whatHappensTitle}
                </h3>
                <ol className="space-y-2.5 text-sm text-slate-700">
                  {t.inquiry.whatHappensSteps.map((stepText, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-bold text-[#0D2C6C] tabular-nums shrink-0">
                        {formatDigits(`0${idx + 1}.`, language)}
                      </span>
                      <span className="leading-relaxed">{stepText}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3 pt-1 text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <FiPhone className="w-4 h-4 text-[#F47721] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#0D2C6C]">{t.inquiry.directPhonesLabel}</div>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.href}
                          className="text-slate-700 hover:text-[#0D2C6C] underline underline-offset-2"
                        >
                          {formatDigits(phone.display, language)}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <FiMapPin className="w-4 h-4 text-[#F47721] shrink-0 mt-1" aria-hidden="true" />
                  <span>{language === 'en' ? BUSINESS_INFO.addressEn : BUSINESS_INFO.addressBn}</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <FiClock className="w-4 h-4 text-[#F47721] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0D2C6C]">{t.inquiry.officeHoursLabel}:</strong>{' '}
                    {language === 'en' ? BUSINESS_INFO.officeHoursEn : BUSINESS_INFO.officeHoursBn}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <InquiryForm showNotesField={true} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
