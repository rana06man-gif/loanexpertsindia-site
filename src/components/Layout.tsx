import React, {useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {BUSINESS, NAV_LINKS} from '../data/site';
import {Link, useRouter} from '../lib/router';

export function Layout({children}: {children: React.ReactNode}) {
  const {pathname} = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#0F4C5C] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 h-[72px] lg:h-[80px] flex items-center justify-between gap-6 lg:gap-8">
          <Link
            href="/"
            aria-label="Loan Experts India — Home"
            className="inline-flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C5C]"
          >
            <img
              src="/logo.png"
              alt="Loan Experts India logo"
              className="h-10 md:h-12 lg:h-14 w-auto object-contain rounded-md bg-[#F7F7F6] ring-1 ring-[#E2E8F0] shrink-0"
            />
            <span className="font-display text-lg lg:text-xl font-semibold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0">
              {BUSINESS.name}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C5C] ${
                    active
                      ? 'text-[#0F4C5C] border-[#0F4C5C]'
                      : 'text-[#475569] border-transparent hover:text-[#0F172A] hover:border-[#CBD5E1]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F4C5C] hover:bg-[#0A3642] rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C] tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F1F5F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-nav" className="lg:hidden bg-[#FFFFFF] border-t border-[#E2E8F0]">
            <nav aria-label="Mobile" className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`min-h-[44px] flex items-center text-base font-medium border-b border-[#F1F5F9] last:border-b-0 ${
                      active ? 'text-[#0F4C5C]' : 'text-[#334155]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={BUSINESS.phoneHref}
                className="mt-3 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F4C5C] hover:bg-[#0A3642] rounded-lg tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="bg-[#0F172A] text-[#E2E8F0] mt-20">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#1E293B]">
            <div className="md:col-span-5">
              <Link
                href="/"
                aria-label="Loan Experts India — Home"
                className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-lg"
              >
                <span className="inline-flex items-center justify-center bg-white rounded-xl p-1.5 shadow-sm shrink-0">
                  <img
                    src="/logo.png"
                    alt="Loan Experts India logo"
                    className="h-14 w-auto object-contain rounded-lg"
                  />
                </span>
                <span className="font-display text-xl font-semibold text-white tracking-tight group-hover:text-[#E8F1F3]">
                  {BUSINESS.name}
                </span>
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] max-w-md">
                {BUSINESS.fullAddress}
              </p>
              <p className="mt-3 text-xs text-[#94A3B8] font-mono tabular-nums">
                Udyam Registration: {BUSINESS.udyamNumber}
              </p>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-sans text-sm font-semibold text-white mb-4">Pages</h2>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#CBD5E1] hover:text-white underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-sans text-sm font-semibold text-white mb-4">Direct contact</h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-[#CBD5E1] hover:text-white underline-offset-4 hover:underline tabular-nums"
                  >
                    Phone: {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#CBD5E1] hover:text-white underline-offset-4 hover:underline"
                  >
                    WhatsApp: +91 97189 51505
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.emailHref}
                    className="text-[#CBD5E1] hover:text-white underline-offset-4 hover:underline break-all"
                  >
                    {BUSINESS.email}
                  </a>
                </li>
                <li className="text-xs text-[#94A3B8] pt-1">{BUSINESS.hours}</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 space-y-5">
            <p className="text-sm leading-relaxed text-[#F1F5F9] font-medium max-w-4xl">
              {BUSINESS.footerDisclaimer}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#94A3B8]">
              <p>
                &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  href="/privacy-policy"
                  className="text-[#CBD5E1] hover:text-white underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-[#CBD5E1] hover:text-white underline underline-offset-4"
                >
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
