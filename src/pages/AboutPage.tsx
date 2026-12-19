import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiPhone, FiMail, FiClock, FiArrowRight } from 'react-icons/fi';
import { BUSINESS_INFO, formatDigits } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { language, t } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F5F7FA] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#F47721] mb-2">{t.aboutPage.kicker}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0D2C6C] max-w-3xl">
            {t.aboutPage.heading}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            {t.aboutPage.subheading}
          </p>
        </div>
      </section>

      {/* Agency History & Milestones Since 1990 */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2C6C]">
                {t.aboutPage.historyHeading}
              </h2>
              <div className="space-y-4 text-base text-slate-700 leading-relaxed pt-1">
                {t.aboutPage.historyBody.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#E2E8F0] rounded-lg divide-y divide-[#E2E8F0] bg-[#F5F7FA]">
                {t.aboutPage.milestones.map((item) => (
                  <div
                    key={item.year}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                  >
                    <div className="sm:w-28 shrink-0 text-sm font-bold text-[#F47721] tabular-nums">
                      {item.year}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#0D2C6C]">{item.title}</h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proprietor Profile Section */}
      <section className="bg-[#F5F7FA] border-y border-[#E2E8F0] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden max-w-md mx-auto lg:max-w-none">
                <div className="aspect-square w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={BUSINESS_INFO.assets.proprietorPhoto}
                    alt={`${BUSINESS_INFO.proprietorFull} — Founder & Proprietor`}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={BUSINESS_INFO.proprietorShort}
                  />
                </div>
                <div className="px-5 py-4 border-t border-[#E2E8F0]">
                  <div className="text-base font-bold text-[#0D2C6C]">
                    {language === 'en' ? BUSINESS_INFO.proprietorFull : BUSINESS_INFO.proprietorBn}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{t.proprietorNote.badge}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#F47721]">{t.proprietorNote.badge}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2C6C]">
                {t.aboutPage.proprietorHeading}
              </h2>
              <div className="space-y-4 text-base text-slate-700 leading-relaxed pt-1">
                {t.aboutPage.proprietorBio.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-[#CBD5E1] flex flex-wrap items-center gap-6 text-sm text-slate-700">
                <div>
                  <span className="text-slate-500 block text-xs">
                    {language === 'en' ? 'Proprietor' : 'প্রোপাইটর'}
                  </span>
                  <span className="font-semibold text-[#0D2C6C]">
                    {language === 'en' ? BUSINESS_INFO.proprietorFull : BUSINESS_INFO.proprietorBn}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">
                    {language === 'en' ? 'Established' : 'প্রতিষ্ঠিত'}
                  </span>
                  <span className="font-semibold text-[#0D2C6C] tabular-nums">
                    {formatDigits(BUSINESS_INFO.established, language)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Standards & Transparency Mission */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2C6C]">
              {t.aboutPage.missionHeading}
            </h2>
            <p className="mt-2 text-base text-slate-600">{t.aboutPage.missionSubheading}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.aboutPage.standards.map((std) => (
              <div
                key={std.number}
                className="bg-white border border-[#E2E8F0] rounded-lg p-6 flex flex-col"
              >
                <span className="text-sm font-bold text-[#F47721] tabular-nums mb-3">
                  {std.number}
                </span>
                <h3 className="text-lg font-bold text-[#0D2C6C]">{std.title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{std.detail}</p>
              </div>
            ))}
          </div>

          {/* Office Details Strip */}
          <div className="mt-12 bg-[#F5F7FA] border border-[#E2E8F0] rounded-lg p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-[#0D2C6C]">{t.aboutPage.officeHeading}</h3>
              <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
                {t.aboutPage.officeSubtext}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <FiMapPin className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                  <span>{language === 'en' ? BUSINESS_INFO.addressEn : BUSINESS_INFO.addressBn}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <FiPhone className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                  <a href={BUSINESS_INFO.primaryPhoneHref} className="hover:text-[#0D2C6C]">
                    {formatDigits(BUSINESS_INFO.primaryPhoneDisplay, language)}
                  </a>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiMail className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-[#0D2C6C]">
                    {BUSINESS_INFO.email}
                  </a>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiClock className="w-4 h-4 text-[#F47721]" aria-hidden="true" />
                  <span>
                    {language === 'en' ? BUSINESS_INFO.officeHoursEn : BUSINESS_INFO.officeHoursBn}
                  </span>
                </span>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#F47721] hover:bg-[#DC6515] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.aboutPage.visitOfficeCta}</span>
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
