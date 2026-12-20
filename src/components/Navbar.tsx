import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMapPin, FiPhone, FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook } from 'react-icons/fa';
import { BUSINESS_INFO, buildWhatsAppUrl, formatDigits } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/services', label: t.nav.services, end: false },
    { to: '/process', label: t.nav.process, end: false },
    { to: '/about', label: t.nav.about, end: false },
    { to: '/contact', label: t.nav.contact, end: false },
  ];

  const whatsappHref = buildWhatsAppUrl(t.floatingWhatsapp.defaultMessage);

  return (
    <>
      {/* Top Utility Bar (scrolls away naturally so sticky height remains minimal on mobile) */}
      <div className="bg-[#0D2C6C] text-white/95 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <FiMapPin className="w-3.5 h-3.5 text-[#F47721] shrink-0" aria-hidden="true" />
              <span>{language === 'en' ? BUSINESS_INFO.shortAddressEn : BUSINESS_INFO.shortAddressBn}</span>
            </span>
            <span className="hidden sm:inline text-white/25" aria-hidden="true">
              |
            </span>
            <div className="flex items-center gap-3 tabular-nums">
              <a
                href={BUSINESS_INFO.phones[0].href}
                className="inline-flex items-center gap-1.5 text-white hover:text-[#F47721] transition-colors whitespace-nowrap"
              >
                <FiPhone className="w-3.5 h-3.5 text-[#F47721] shrink-0" aria-hidden="true" />
                <span>{formatDigits(BUSINESS_INFO.phones[0].display, language)}</span>
              </a>
              <span className="text-white/30" aria-hidden="true">
                /
              </span>
              <a
                href={BUSINESS_INFO.phones[1].href}
                className="text-slate-200 hover:text-white transition-colors whitespace-nowrap"
              >
                {formatDigits(BUSINESS_INFO.phones[1].display, language)}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MDB Tours and Travels Facebook Page"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
            >
              <FaFacebook className="w-3.5 h-3.5 text-[#F47721] shrink-0" aria-hidden="true" />
              <span className="hidden md:inline">Facebook</span>
            </a>

            {/* Working English / বাংলা Language Toggle */}
            <div
              className="inline-flex items-center rounded-md border border-white/20 bg-white/5 p-0.5 shrink-0"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-0.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap font-en ${
                  language === 'en'
                    ? 'bg-white text-[#0D2C6C]'
                    : 'text-slate-200 hover:text-white'
                }`}
                aria-pressed={language === 'en'}
              >
                English
              </button>
              <button
                type="button"
                lang="bn"
                onClick={() => setLanguage('bn')}
                className={`px-2.5 py-0.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap font-bn ${
                  language === 'bn'
                    ? 'bg-white text-[#0D2C6C]'
                    : 'text-slate-200 hover:text-white'
                }`}
                aria-pressed={language === 'bn'}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Corporate Navbar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-xs border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Circular Logo + Single-Line Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2C6C] rounded-md"
          >
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#E2E8F0] bg-white shrink-0 block">
              <SafeImage
                src={BUSINESS_INFO.assets.logo}
                alt="MDB Tours and Travels circular emblem"
                className="w-full h-full object-cover scale-[1.06]"
                fallbackLabel="MDB"
              />
            </span>
            <span className="text-base sm:text-lg font-bold tracking-tight text-[#0D2C6C] whitespace-nowrap shrink-0">
              {language === 'en' ? BUSINESS_INFO.nameEn : BUSINESS_INFO.nameBn}
            </span>
          </Link>

          {/* Zone 2: Clean Single-Line Text Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#0D2C6C] after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-0.5 after:bg-[#F47721]'
                      : 'text-slate-600 hover:text-[#0D2C6C]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#F47721] hover:bg-[#DC6515] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2C6C]"
            >
              <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.whatsappInquiry}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E2E8F0] text-[#0D2C6C] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {mobileMenuOpen ? (
                <FiX className="w-5 h-5" aria-hidden="true" />
              ) : (
                <FiMenu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] bg-white">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F5F7FA] text-[#0D2C6C]'
                        : 'text-slate-700 hover:bg-[#F5F7FA] hover:text-[#0D2C6C]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-[#E2E8F0] flex flex-col gap-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#F47721] hover:bg-[#DC6515] rounded-md transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                  <span>{t.nav.whatsappInquiry}</span>
                </a>
                <a
                  href={BUSINESS_INFO.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0D2C6C] border border-[#0D2C6C] rounded-md hover:bg-[#F5F7FA] transition-colors tabular-nums"
                >
                  <FiPhone className="w-4 h-4" aria-hidden="true" />
                  <span>{formatDigits(BUSINESS_INFO.primaryPhoneDisplay, language)}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
