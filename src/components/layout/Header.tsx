'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Header() {
  const { t, language, setLanguage, dir } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const navItems = [
    {
      label: t.nav.about,
      href: '/about',
      dropdown: [
        { label: t.nav.ourStory, href: '/about#story' },
        { label: t.nav.binHamoodah, href: '/about#heritage' },
        { label: t.nav.leadership, href: '/about#governance' },
      ],
    },
    {
      label: t.nav.investment,
      href: '/investment',
      dropdown: [
        { label: t.nav.philosophy, href: '/investment#philosophy' },
        { label: t.nav.globalMarkets, href: '/investment#process' },
        { label: t.nav.partnerships, href: '/investment#partnerships' },
      ],
    },
    {
      label: t.nav.properties,
      href: '/properties',
      dropdown: [
        { label: t.nav.development, href: '/properties#approach' },
        { label: t.nav.portfolio, href: '/properties#portfolio' },
        { label: t.nav.assetManagement, href: '/properties#management' },
      ],
    },
    {
      label: t.nav.trading,
      href: '/trading',
      dropdown: [
        { label: t.nav.commercialRep, href: '/trading#model' },
        { label: t.nav.keySectors, href: '/trading#sectors' },
        { label: t.nav.partnerWithUs, href: '/trading#partner' },
      ],
    },
    {
      label: t.nav.contact,
      href: '/contact',
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <div className="flex flex-col">
              <span
                className={`text-sm font-medium ${
                  isScrolled ? 'text-gray-500' : 'text-white/80'
                }`}
                style={{ fontFamily: 'var(--font-arabic)' }}
              >
                افهاد القابضة
              </span>
              <span
                className={`text-2xl font-bold tracking-wide ${
                  isScrolled ? 'text-[#0D8A8A]' : 'text-white'
                }`}
              >
                AFHAD
              </span>
              <span
                className={`text-xs tracking-[0.3em] ${
                  isScrolled ? 'text-gray-600' : 'text-white/80'
                }`}
              >
                HOLDING
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative group"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isScrolled
                      ? 'text-gray-700 hover:text-[#0D8A8A]'
                      : 'text-white hover:text-white/80'
                  }`}
                >
                  {item.label}
                </Link>

                {/* Dropdown */}
                {item.dropdown && (
                  <div
                    className={`absolute top-full ${dir === 'rtl' ? 'right-0' : 'left-0'} pt-2 transition-all duration-200 ${
                      activeDropdown === item.label
                        ? 'opacity-100 visible translate-y-0'
                        : 'opacity-0 invisible -translate-y-2'
                    }`}
                  >
                    <div className="bg-white rounded-lg shadow-xl py-2 min-w-[200px] border border-gray-100">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0D8A8A] transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                isScrolled
                  ? 'text-[#0D8A8A] border border-[#0D8A8A] hover:bg-[#0D8A8A] hover:text-white'
                  : 'text-white border border-white/50 hover:bg-white/10'
              }`}
            >
              {t.nav.languageToggle}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`block w-full h-0.5 transition-all duration-300 ${
                  isScrolled ? 'bg-gray-700' : 'bg-white'
                } ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`block w-full h-0.5 transition-all duration-300 ${
                  isScrolled ? 'bg-gray-700' : 'bg-white'
                } ${isMobileMenuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block w-full h-0.5 transition-all duration-300 ${
                  isScrolled ? 'bg-gray-700' : 'bg-white'
                } ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? 'max-h-screen mt-4' : 'max-h-0'
          }`}
        >
          <div className="bg-white rounded-lg shadow-xl p-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="block py-2 text-gray-700 font-medium hover:text-[#0D8A8A]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <div className="pl-4 rtl:pr-4 rtl:pl-0 space-y-1">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className="block py-1 text-sm text-gray-500 hover:text-[#0D8A8A]"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button
              onClick={() => {
                toggleLanguage();
                setIsMobileMenuOpen(false);
              }}
              className="w-full mt-4 px-4 py-2 text-sm font-medium text-[#0D8A8A] border border-[#0D8A8A] rounded-md hover:bg-[#0D8A8A] hover:text-white transition-colors"
            >
              {t.nav.languageToggle}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
