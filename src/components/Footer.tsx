import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import { FaFacebook } from 'react-icons/fa';
import { BUSINESS_INFO, formatDigits } from '../data/business';
import { WORK_COUNTRIES } from '../data/workCountries';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

export function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-[#0D2C6C] text-slate-200 border-t border-[#091F4E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Agency Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="w-12 h-12 rounded-full overflow-hidden border border-white/25 bg-white shrink-0 block">
                <SafeImage
                  src={BUSINESS_INFO.assets.logo}
                  alt="MDB Tours and Travels logo"
                  className="w-full h-full object-cover scale-[1.06]"
                  fallbackLabel="MDB"
                />
              </span>
              <div>
                <div className="text-base font-bold text-white leading-tight">
                  {language === 'en' ? BUSINESS_INFO.nameEn : BUSINESS_INFO.nameBn}
                </div>
                <div
                  lang={language === 'en' ? 'bn' : 'en'}
                  className={`text-xs text-slate-300 mt-0.5 ${language === 'en' ? 'font-bn' : 'font-en'}`}
                >
                  {language === 'en' ? BUSINESS_INFO.nameBn : BUSINESS_INFO.nameEn}
                </div>
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {t.footer.aboutSummary}
            </p>
            <p className="text-xs text-slate-300/90 pt-1">
              {t.footer.establishedNote}
            </p>
            <p className="text-xs font-semibold text-[#FDBA74]">
              {language === 'en' ? BUSINESS_INFO.partnerCreditEn : BUSINESS_INFO.partnerCreditBn}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-300 hover:text-white transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/process" className="text-slate-300 hover:text-white transition-colors">
                  {t.nav.process}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Top Work Permit Destinations */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              {WORK_COUNTRIES.slice(0, 5).map((country) => (
                <li key={country.id}>
                  <Link
                    to={`/services?country=${country.id}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {language === 'en' ? country.nameEn : country.nameBn}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/services"
                  className="text-[#FDBA74] hover:text-white font-semibold transition-colors"
                >
                  {language === 'en' ? 'View all 15 countries →' : 'সকল ১৫টি দেশ দেখুন →'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Dhaka Office Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="w-4 h-4 text-[#F47721] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {language === 'en' ? BUSINESS_INFO.addressEn : BUSINESS_INFO.addressBn}
                </span>
              </li>
              <li className="flex items-start gap-2.5 tabular-nums">
                <FiPhone className="w-4 h-4 text-[#F47721] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="hover:text-white transition-colors"
                    >
                      {formatDigits(phone.display, language)}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <FiMail className="w-4 h-4 text-[#F47721] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FiClock className="w-4 h-4 text-[#F47721] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {language === 'en' ? BUSINESS_INFO.officeHoursEn : BUSINESS_INFO.officeHoursBn}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FaFacebook className="w-4 h-4 text-[#F47721] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {language === 'en' ? 'Official Facebook Page' : 'অফিসিয়াল ফেসবুক পেজ'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-300/90">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.proprietorCredit}</p>
        </div>
      </div>
    </footer>
  );
}
