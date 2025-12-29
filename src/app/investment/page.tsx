'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import HeroSection from '@/components/sections/HeroSection';
import SectionTitle from '@/components/ui/SectionTitle';

export default function InvestmentPage() {
  const { t } = useLanguage();

  const philosophyItems = [
    {
      title: t.investmentPage.philosophy.fractionalOwnership.title,
      description: t.investmentPage.philosophy.fractionalOwnership.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: t.investmentPage.philosophy.qualityFranchises.title,
      description: t.investmentPage.philosophy.qualityFranchises.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      title: t.investmentPage.philosophy.concentration.title,
      description: t.investmentPage.philosophy.concentration.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
  ];

  const processItems = [
    {
      title: t.investmentPage.process.sectorFocus.title,
      description: t.investmentPage.process.sectorFocus.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
    },
    {
      title: t.investmentPage.process.methodology.title,
      description: t.investmentPage.process.methodology.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      title: t.investmentPage.process.privateMarkets.title,
      description: t.investmentPage.process.privateMarkets.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
  ];

  const partnershipItems = [
    {
      title: t.investmentPage.lookingAhead.equityPartnerships.title,
      description: t.investmentPage.lookingAhead.equityPartnerships.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: t.investmentPage.lookingAhead.operationalExecution.title,
      description: t.investmentPage.lookingAhead.operationalExecution.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: t.investmentPage.lookingAhead.activeApproach.title,
      description: t.investmentPage.lookingAhead.activeApproach.description,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Hero */}
      <HeroSection
        backgroundImage="/images/golden-tower.jpg"
        title={t.investmentPage.hero.title}
        subtitle={t.investmentPage.hero.subtitle}
        showScrollIndicator={false}
        minHeight="min-h-[60vh]"
      />

      {/* Stage 01 - Philosophy */}
      <section id="philosophy" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-16">
            <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
              <span className="text-6xl font-bold text-[#0D8A8A]/20">{t.investmentPage.philosophy.number}</span>
              <div>
                <h2 className="text-sm font-semibold text-[#0D8A8A] uppercase tracking-wider">
                  {t.investmentPage.philosophy.title}
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                  {t.investmentPage.philosophy.subtitle}
                </h3>
              </div>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mt-6">
              <div className="w-16 h-1 bg-[#0D8A8A]"></div>
              <div className="w-4 h-1 bg-[#c9a227]"></div>
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {philosophyItems.map((item, index) => (
              <div
                key={item.title}
                className="bg-gray-50 rounded-lg p-8 card-hover animate-fadeInUp"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-12 h-12 bg-[#0D8A8A] rounded-full flex items-center justify-center text-white mb-6">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stage 02 - Process */}
      <section id="process" className="py-24 bg-gray-50 bg-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-16">
            <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
              <span className="text-6xl font-bold text-[#0D8A8A]/20">{t.investmentPage.process.number}</span>
              <div>
                <h2 className="text-sm font-semibold text-[#0D8A8A] uppercase tracking-wider">
                  {t.investmentPage.process.title}
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                  {t.investmentPage.process.subtitle}
                </h3>
              </div>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mt-6">
              <div className="w-16 h-1 bg-[#0D8A8A]"></div>
              <div className="w-4 h-1 bg-[#c9a227]"></div>
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processItems.map((item, index) => (
              <div
                key={item.title}
                className="bg-white rounded-lg p-8 shadow-lg card-hover animate-fadeInUp"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-12 h-12 bg-[#0D8A8A]/10 rounded-full flex items-center justify-center text-[#0D8A8A] mb-6">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stage 03 - Partnerships */}
      <section id="partnerships" className="py-24 bg-[#1a1a1a] islamic-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-16">
            <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
              <span className="text-6xl font-bold text-white/10">{t.investmentPage.lookingAhead.number}</span>
              <div>
                <h2 className="text-sm font-semibold text-[#0D8A8A] uppercase tracking-wider">
                  {t.investmentPage.lookingAhead.title}
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold text-white">
                  {t.investmentPage.lookingAhead.subtitle}
                </h3>
              </div>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mt-6">
              <div className="w-16 h-1 bg-[#0D8A8A]"></div>
              <div className="w-4 h-1 bg-[#c9a227]"></div>
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partnershipItems.map((item, index) => (
              <div
                key={item.title}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10 card-hover animate-fadeInUp"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-12 h-12 bg-[#0D8A8A] rounded-full flex items-center justify-center text-white mb-6">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{item.title}</h4>
                <p className="text-white/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
