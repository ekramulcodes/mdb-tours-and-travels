import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FiCheck,
  FiClock,
  FiPhone,
  FiArrowRight,
  FiMail,
  FiGlobe,
  FiShield,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS_INFO, buildWhatsAppUrl, formatDigits } from '../data/business';
import {
  REGION_LABELS,
  WORK_COUNTRIES,
  type CountryRegion,
} from '../data/workCountries';
import { useLanguage } from '../context/LanguageContext';
import { InquiryForm } from '../components/InquiryForm';

type FilterRegion = 'all' | CountryRegion;

export function ServicesPage() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [regionFilter, setRegionFilter] = useState<FilterRegion>('all');
  const countryParam = searchParams.get('country');
  const [selectedCountryId, setSelectedCountryId] = useState<string>(
    countryParam && WORK_COUNTRIES.some((c) => c.id === countryParam)
      ? countryParam
      : WORK_COUNTRIES[0].id
  );
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [showEmailChecklist, setShowEmailChecklist] = useState(false);

  useEffect(() => {
    if (countryParam && WORK_COUNTRIES.some((c) => c.id === countryParam)) {
      setSelectedCountryId(countryParam);
      const targetEl = document.getElementById('country-inquiry-panel');
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [countryParam]);

  const filteredCountries =
    regionFilter === 'all'
      ? WORK_COUNTRIES
      : WORK_COUNTRIES.filter((c) => c.region === regionFilter);

  const selectedCountry =
    WORK_COUNTRIES.find((c) => c.id === selectedCountryId) || WORK_COUNTRIES[0];

  // Reuse the standard Work Permit checklist from translations
  const workServiceChecklist = t.servicesPage.tabs[0];
  const readyDocs = workServiceChecklist.documents.filter((doc) => checkedDocs[doc.id]);
  const missingDocs = workServiceChecklist.documents.filter((doc) => !checkedDocs[doc.id]);

  const handleSelectCountry = (countryId: string) => {
    setSelectedCountryId(countryId);
    setSearchParams({ country: countryId }, { replace: true });
    setShowEmailChecklist(true);
    const targetEl = document.getElementById('country-inquiry-panel');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleDoc = (docId: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docId]: !prev[docId],
    }));
  };

  const selectedCountryLabel =
    language === 'en' ? selectedCountry.nameEn : selectedCountry.nameBn;
  const selectedInquiryValue =
    language === 'en' ? selectedCountry.inquiryValueEn : selectedCountry.inquiryValueBn;

  const checklistWhatsAppMessage = [
    'Assalamu Alaikum MDB Tours and Travels,',
    `I am inquiring about a Work Permit Visa for: ${selectedCountry.nameEn} (${selectedCountry.nameBn})`,
    `Reference: ${BUSINESS_INFO.partnerCreditEn}`,
    `Documents ready (${readyDocs.length}/${workServiceChecklist.documents.length}): ${
      readyDocs.length > 0 ? readyDocs.map((d) => d.name).join(', ') : 'None ticked yet'
    }`,
    missingDocs.length > 0
      ? `Need guidance on: ${missingDocs.map((d) => d.name).join(', ')}`
      : 'All listed standard documents are ready for office verification.',
  ].join('\n');

  const checklistWhatsAppUrl = buildWhatsAppUrl(checklistWhatsAppMessage);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F5F7FA] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#F47721] mb-2">{t.servicesPage.kicker}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0D2C6C] max-w-3xl">
            {t.servicesPage.heading}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-3xl">
            {t.servicesPage.subheading}
          </p>

          {/* RL-1127 Swajan Overseas Coordination Notice */}
          <div className="mt-6 bg-white border border-[#E2E8F0] border-l-4 border-l-[#F47721] rounded-md px-5 py-3.5 inline-flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0D2C6C]">
              <FiShield className="w-4 h-4 text-[#F47721] shrink-0" aria-hidden="true" />
              <span>
                {language === 'en' ? BUSINESS_INFO.partnerCreditEn : BUSINESS_INFO.partnerCreditBn}
              </span>
            </span>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              {language === 'en'
                ? `Recruiting License: ${BUSINESS_INFO.partnerLicenseEn}`
                : `রিক্রুটিং লাইসেন্স: ${BUSINESS_INFO.partnerLicenseBn}`}
            </span>
          </div>

          {/* Region Filter Tabs */}
          <div className="mt-8">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E2E8F0] rounded-lg"
              role="tablist"
              aria-label="Filter destination countries by region"
            >
              {(['all', 'middle-east', 'south-southeast-asia', 'east-asia-africa'] as FilterRegion[]).map(
                (region) => {
                  const isActive = regionFilter === region;
                  const count =
                    region === 'all'
                      ? WORK_COUNTRIES.length
                      : WORK_COUNTRIES.filter((c) => c.region === region).length;
                  return (
                    <button
                      key={region}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setRegionFilter(region)}
                      className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0D2C6C] text-white'
                          : 'text-slate-600 hover:text-[#0D2C6C] hover:bg-[#F5F7FA]'
                      }`}
                    >
                      {REGION_LABELS[region][language]}{' '}
                      <span className="tabular-nums opacity-75">
                        ({formatDigits(count, language)})
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 15 Destination Countries Grid */}
      <section className="bg-white py-14 lg:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCountries.map((country) => {
              const isSelected = country.id === selectedCountry.id;
              return (
                <article
                  key={country.id}
                  className={`flex flex-col justify-between border rounded-lg p-6 transition-colors ${
                    isSelected
                      ? 'border-[#0D2C6C] bg-[#F5F7FA]'
                      : 'border-[#E2E8F0] bg-white hover:border-[#0D2C6C]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-semibold text-slate-500 tabular-nums">
                        {formatDigits(country.number, language)} ·{' '}
                        {REGION_LABELS[country.region][language]}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-md border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#0D2C6C] border-[#0D2C6C] text-white'
                            : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#0D2C6C]'
                        }`}
                      >
                        <FiGlobe className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-[#0D2C6C] leading-snug">
                      {language === 'en' ? country.nameEn : country.nameBn}
                    </h2>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {language === 'en' ? country.descriptionEn : country.descriptionBn}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                    <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                      {language === 'en' ? country.sectorsEn : country.sectorsBn}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectCountry(country.id)}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'text-[#F47721]'
                          : 'text-[#0D2C6C] hover:text-[#F47721]'
                      }`}
                    >
                      <span>
                        {language === 'en'
                          ? 'Apply / Check Documents'
                          : 'আবেদন ও কাগজপত্র দেখুন'}
                      </span>
                      <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected Country Inquiry + Work Permit Document Checklist */}
      <section id="country-inquiry-panel" className="bg-white py-14 lg:py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Selected Country + Document Checklist */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="text-xs font-semibold text-[#F47721] mb-1.5 tabular-nums">
                  {formatDigits(selectedCountry.number, language)} ·{' '}
                  {REGION_LABELS[selectedCountry.region][language]}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2C6C]">
                  {selectedCountryLabel}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {language === 'en'
                    ? selectedCountry.descriptionEn
                    : selectedCountry.descriptionBn}
                </p>
                <p className="mt-2 text-sm font-medium text-[#0D2C6C]">
                  {language === 'en'
                    ? BUSINESS_INFO.partnerCreditEn
                    : BUSINESS_INFO.partnerCreditBn}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#0D2C6C]">
                      {t.servicesPage.checklistHeading}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{t.servicesPage.checklistHint}</p>
                  </div>
                  <div className="text-sm font-semibold text-[#0D2C6C] tabular-nums">
                    {formatDigits(readyDocs.length, language)} /{' '}
                    {formatDigits(workServiceChecklist.documents.length, language)}{' '}
                    {t.servicesPage.readyCountSuffix}
                  </div>
                </div>

                {/* DaisyUI Accordion Rows paired with readiness checkboxes */}
                <div className="space-y-3">
                  {workServiceChecklist.documents.map((doc, idx) => {
                    const isChecked = Boolean(checkedDocs[doc.id]);
                    return (
                      <div
                        key={doc.id}
                        className={`border rounded-lg transition-colors ${
                          isChecked
                            ? 'border-[#0D2C6C]/40 bg-[#F5F7FA]'
                            : 'border-[#E2E8F0] bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-3 p-4">
                          <button
                            type="button"
                            onClick={() => toggleDoc(doc.id)}
                            aria-pressed={isChecked}
                            aria-label={`Mark ${doc.name} as ready`}
                            className={`mt-0.5 w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                              isChecked
                                ? 'bg-[#0D2C6C] border-[#0D2C6C] text-white'
                                : 'bg-white border-slate-300 hover:border-[#0D2C6C]'
                            }`}
                          >
                            {isChecked && <FiCheck className="w-3.5 h-3.5" aria-hidden="true" />}
                          </button>

                          <div className="collapse collapse-arrow flex-1 rounded-none">
                            <input
                              type="checkbox"
                              defaultChecked={idx === 0}
                              aria-label={`Toggle details for ${doc.name}`}
                            />
                            <div className="collapse-title p-0 min-h-0 pr-8 text-sm sm:text-[15px] font-semibold text-[#0D2C6C]">
                              {doc.name}
                            </div>
                            <div className="collapse-content px-0 pb-0 pt-2 text-sm text-slate-600 leading-relaxed">
                              {doc.detail}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowEmailChecklist((prev) => !prev)}
                    aria-expanded={showEmailChecklist}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0D2C6C] hover:bg-[#091F4E] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FiMail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.servicesPage.sendChecklistEmailBtn}</span>
                  </button>
                  <a
                    href={checklistWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#F47721] hover:bg-[#DC6515] rounded-md transition-colors whitespace-nowrap"
                  >
                    <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.servicesPage.sendChecklistBtn}</span>
                  </a>
                  <Link
                    to="/process"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#0D2C6C] hover:text-[#F47721] transition-colors whitespace-nowrap"
                  >
                    <span>{t.nav.process}</span>
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                {showEmailChecklist && (
                  <div className="mt-6 space-y-3">
                    <div>
                      <h4 className="text-base font-bold text-[#0D2C6C]">
                        {t.servicesPage.emailChecklistHeading}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1">
                        {t.servicesPage.emailChecklistSubheading}
                      </p>
                    </div>
                    <InquiryForm
                      defaultCountry={selectedInquiryValue}
                      defaultVisaType={t.inquiry.visaTypes[0]}
                      showNotesField={true}
                      formSource="Document Checklist"
                      checklistReady={readyDocs.map((d) => d.name)}
                      checklistMissing={missingDocs.map((d) => d.name)}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Processing Stages & Desk Guidance */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-lg p-6">
                <div className="flex items-start gap-3 pb-5 border-b border-[#E2E8F0]">
                  <FiClock className="w-5 h-5 text-[#F47721] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      {t.servicesPage.timelineLabel}
                    </div>
                    <div className="text-sm font-semibold text-[#0D2C6C] mt-1 leading-snug">
                      {workServiceChecklist.timeline}
                    </div>
                  </div>
                </div>

                <div className="pt-5">
                  <h3 className="text-base font-bold text-[#0D2C6C] mb-4">
                    {t.servicesPage.stepsHeading}
                  </h3>
                  <ol className="space-y-4">
                    {workServiceChecklist.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="w-6 h-6 rounded-md bg-white border border-[#E2E8F0] text-xs font-bold text-[#0D2C6C] flex items-center justify-center shrink-0 tabular-nums">
                          {formatDigits(idx + 1, language)}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="bg-[#0D2C6C] text-white rounded-lg p-6 space-y-4">
                <h3 className="text-base font-bold">
                  {language === 'en'
                    ? `Interested in working in ${selectedCountry.nameEn}?`
                    : `${selectedCountry.nameBn}-এ কাজ করতে আগ্রহী?`}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {language === 'en'
                    ? 'Call our Khilkhet office or bring your passport and supporting documents for an in-person eligibility check.'
                    : 'আপনার পাসপোর্ট ও প্রয়োজনীয় কাগজপত্র যাচাই করতে আমাদের খিলক্ষেত অফিসে কল করুন অথবা সরাসরি দেখা করুন।'}
                </p>
                <p className="text-xs text-[#FDBA74] font-semibold">
                  {language === 'en'
                    ? BUSINESS_INFO.partnerCreditEn
                    : BUSINESS_INFO.partnerCreditBn}
                </p>
                <div className="pt-1 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS_INFO.primaryPhoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0D2C6C] bg-white hover:bg-slate-100 rounded-md transition-colors tabular-nums"
                  >
                    <FiPhone className="w-4 h-4" aria-hidden="true" />
                    <span>{formatDigits(BUSINESS_INFO.primaryPhoneDisplay, language)}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors"
                  >
                    <span>{t.nav.contact}</span>
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
