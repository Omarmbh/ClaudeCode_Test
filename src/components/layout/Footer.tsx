'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t, dir } = useLanguage();

  const quickLinks = [
    { label: t.nav.about, href: '/about' },
    { label: t.nav.investment, href: '/investment' },
    { label: t.nav.properties, href: '/properties' },
    { label: t.nav.trading, href: '/trading' },
    { label: t.nav.contact, href: '/contact' },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Islamic geometric pattern overlay */}
      <div className="islamic-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <span
                  className="block text-sm text-gray-400 mb-1"
                  style={{ fontFamily: 'var(--font-arabic)' }}
                >
                  افهاد القابضة
                </span>
                <span className="block text-3xl font-bold text-white tracking-wide">
                  AFHAD
                </span>
                <span className="block text-xs tracking-[0.3em] text-gray-400">
                  HOLDING
                </span>
              </div>
              <p className="text-gray-400 text-sm max-w-md leading-relaxed">
                {t.footer.tagline}
              </p>
              <div className="mt-6 flex items-center space-x-1 rtl:space-x-reverse">
                <div className="w-8 h-1 bg-[#0D8A8A]"></div>
                <div className="w-2 h-1 bg-[#c9a227]"></div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">
                {t.footer.quickLinks}
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-[#0D8A8A] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">
                {t.footer.contact}
              </h3>
              <div className="space-y-4 text-sm text-gray-400">
                <div className="flex items-start space-x-3 rtl:space-x-reverse">
                  <svg
                    className="w-5 h-5 text-[#0D8A8A] mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{t.contactPage.headquarters.address}</span>
                </div>
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <svg
                    className="w-5 h-5 text-[#0D8A8A] flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{t.contactPage.headquarters.email}</span>
                </div>
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  <svg
                    className="w-5 h-5 text-[#0D8A8A] flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span dir="ltr">{t.contactPage.headquarters.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Afhad Holding. {t.footer.rights}
            </p>
            <div className="flex items-center space-x-6 rtl:space-x-reverse text-sm text-gray-500">
              <Link href="/privacy" className="hover:text-[#0D8A8A] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#0D8A8A] transition-colors">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
