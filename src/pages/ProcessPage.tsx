import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export function ProcessPage() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F5F7FA] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#F47721] mb-2">{t.processPage.kicker}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0D2C6C] max-w-3xl">
            {t.processPage.heading}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            {t.processPage.subheading}
          </p>
        </div>
      </section>

      {/* 4-Step Horizontal Overview + Detailed Structured Breakdown */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Horizontal Step Rail */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-6 mb-12 relative">
            <div
              className="absolute top-5 left-6 right-6 h-px bg-[#E2E8F0] -z-0"
              aria-hidden="true"
            />
            {t.processPage.steps.map((item) => (
              <div key={item.step} className="relative z-10">
                <div className="w-10 h-10 rounded-md bg-[#0D2C6C] text-white font-bold text-sm flex items-center justify-center tabular-nums mb-3">
                  {item.step}
                </div>
                <div className="text-sm font-bold text-[#0D2C6C] pr-4">{item.title}</div>
                <div className="text-xs text-slate-500 mt-1 tabular-nums">{item.duration}</div>
              </div>
            ))}
          </div>

          {/* Detailed Vertical Timeline Cards */}
          <div className="space-y-6">
            {t.processPage.steps.map((item) => (
              <article
                key={item.step}
                className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-9 h-9 rounded-md bg-[#0D2C6C] text-white text-sm font-bold flex items-center justify-center tabular-nums shrink-0">
                        {item.step}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 tabular-nums">
                        <FiClock className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
                        <span>
                          {t.processPage.durationLabel}: {item.duration}
                        </span>
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-[#0D2C6C]">{item.title}</h2>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] lg:pl-8">
                    <div className="bg-[#F5F7FA] rounded-md p-4">
                      <div className="text-xs font-semibold text-slate-500 mb-1.5">
                        {t.processPage.applicantLabel}
                      </div>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {item.applicantBrings}
                      </p>
                    </div>
                    <div className="bg-[#F5F7FA] rounded-md p-4">
                      <div className="text-xs font-semibold text-[#0D2C6C] mb-1.5">
                        {t.processPage.agencyLabel}
                      </div>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {item.agencyHandles}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Practical FAQ Accordion Section */}
      <section className="bg-[#F5F7FA] border-y border-[#E2E8F0] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2C6C]">
              {t.processPage.faqHeading}
            </h2>
            <p className="mt-2 text-base text-slate-600">{t.processPage.faqSubheading}</p>
          </div>

          <div className="space-y-3">
            {t.processPage.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="collapse collapse-plus bg-white border border-[#E2E8F0] rounded-lg"
              >
                <input
                  type="radio"
                  name="process-faq-accordion"
                  defaultChecked={idx === 0}
                  aria-label={faq.question}
                />
                <div className="collapse-title text-base font-semibold text-[#0D2C6C] pr-10">
                  {faq.question}
                </div>
                <div className="collapse-content text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Action Band */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0D2C6C] text-white rounded-lg p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold">{t.processPage.ctaHeading}</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
                {t.processPage.ctaSubtext}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#F47721] hover:bg-[#DC6515] rounded-md transition-colors whitespace-nowrap"
              >
                <span>{t.processPage.ctaPrimary}</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                <span>{t.processPage.ctaSecondary}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
