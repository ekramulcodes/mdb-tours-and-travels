import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiCheck, FiClock, FiPhone, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS_INFO, buildWhatsAppUrl, formatDigits } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { ServiceTabItem } from '../data/translations';

const VALID_TABS: ServiceTabItem['id'][] = ['work', 'tourist', 'documentation', 'consultation'];

export function ServicesPage() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTabParam = searchParams.get('tab') as ServiceTabItem['id'] | null;
  const [activeTabId, setActiveTabId] = useState<ServiceTabItem['id']>(
    initialTabParam && VALID_TABS.includes(initialTabParam) ? initialTabParam : 'work'
  );

  // Track which checklist documents the user already has ready
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const param = searchParams.get('tab') as ServiceTabItem['id'] | null;
    if (param && VALID_TABS.includes(param) && param !== activeTabId) {
      setActiveTabId(param);
    }
  }, [searchParams, activeTabId]);

  const handleSelectTab = (tabId: ServiceTabItem['id']) => {
    setActiveTabId(tabId);
    setSearchParams({ tab: tabId }, { replace: true });
  };

  const toggleDoc = (docId: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docId]: !prev[docId],
    }));
  };

  const activeService =
    t.servicesPage.tabs.find((tab) => tab.id === activeTabId) || t.servicesPage.tabs[0];

  const readyDocs = activeService.documents.filter((doc) => checkedDocs[doc.id]);
  const missingDocs = activeService.documents.filter((doc) => !checkedDocs[doc.id]);

  const checklistWhatsAppMessage = [
    'Assalamu Alaikum MDB Tours and Travels,',
    `I am inquiring about: ${activeService.title}`,
    `Documents ready (${readyDocs.length}/${activeService.documents.length}): ${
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
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            {t.servicesPage.subheading}
          </p>

          {/* Interactive Service Tabs */}
          <div
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E2E8F0] rounded-lg"
            role="tablist"
            aria-label="Visa service categories"
          >
            {t.servicesPage.tabs.map((tab) => {
              const isActive = tab.id === activeService.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0D2C6C] text-white'
                      : 'text-slate-600 hover:text-[#0D2C6C] hover:bg-[#F5F7FA]'
                  }`}
                >
                  <span className="tabular-nums opacity-75 mr-1.5">{tab.number}.</span>
                  {tab.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Service Breakdown + Interactive Checklist */}
      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Overview + Interactive Document Checklist */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1.5 tabular-nums">
                  {activeService.number} · {activeService.scopeNote}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0D2C6C]">
                  {activeService.title}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {activeService.summary}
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
                    {formatDigits(activeService.documents.length, language)}{' '}
                    {t.servicesPage.readyCountSuffix}
                  </div>
                </div>

                {/* DaisyUI Accordion Rows paired with readiness checkboxes */}
                <div className="space-y-3">
                  {activeService.documents.map((doc, idx) => {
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
                      {activeService.timeline}
                    </div>
                  </div>
                </div>

                <div className="pt-5">
                  <h3 className="text-base font-bold text-[#0D2C6C] mb-4">
                    {t.servicesPage.stepsHeading}
                  </h3>
                  <ol className="space-y-4">
                    {activeService.steps.map((step, idx) => (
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
                    ? 'Unsure if a document is valid for submission?'
                    : 'কোনো কাগজপত্র জমা দেওয়ার উপযোগী কি না নিশ্চিত নন?'}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {language === 'en'
                    ? 'Call our Khilkhet office or bring your papers for an in-person check before paying any embassy fee.'
                    : 'যেকোনো দূতাবাস ফি জমা দেওয়ার আগে আমাদের খিলক্ষেত অফিসে কল করুন অথবা কাগজপত্র নিয়ে সরাসরি দেখা করুন।'}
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
