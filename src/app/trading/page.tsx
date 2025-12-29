'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import HeroSection from '@/components/sections/HeroSection';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';

export default function TradingPage() {
  const { t } = useLanguage();

  const valueProps = [
    {
      title: t.tradingPage.valueProposition.deRisk.title,
      description: t.tradingPage.valueProposition.deRisk.description,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: t.tradingPage.valueProposition.frameworks.title,
      description: t.tradingPage.valueProposition.frameworks.description,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      title: t.tradingPage.valueProposition.localExpertise.title,
      description: t.tradingPage.valueProposition.localExpertise.description,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
    },
  ];

  const sectors = [
    {
      name: t.tradingPage.sectors.industrial,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      name: t.tradingPage.sectors.technical,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
    },
    {
      name: t.tradingPage.sectors.manufacturing,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      name: t.tradingPage.sectors.engineering,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
  ];

  const modelPoints = [
    t.tradingPage.model.item1,
    t.tradingPage.model.item2,
    t.tradingPage.model.item3,
  ];

  return (
    <>
      {/* Hero */}
      <HeroSection
        backgroundImage="/images/golden-tower.jpg"
        title={t.tradingPage.hero.title}
        subtitle={t.tradingPage.hero.subtitle}
        showScrollIndicator={false}
        minHeight="min-h-[60vh]"
      />

      {/* Mission Statement */}
      <section className="py-16 bg-[#0D8A8A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {t.tradingPage.mission.title}
          </h2>
          <p className="text-xl md:text-2xl text-white/90 font-light">
            {t.tradingPage.mission.description}
          </p>
        </div>
      </section>

      {/* The Model Section */}
      <section id="model" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle
                title={t.tradingPage.model.title}
                centered={false}
                className="mb-8"
              />
              <ul className="space-y-6">
                {modelPoints.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start space-x-4 rtl:space-x-reverse animate-fadeInUp"
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div className="w-8 h-8 bg-[#0D8A8A]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-[#0D8A8A] font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-gray-700 text-lg leading-relaxed">{point}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Value Proposition Cards */}
            <div className="space-y-6">
              {valueProps.map((prop, index) => (
                <div
                  key={prop.title}
                  className="bg-gray-50 rounded-lg p-6 card-hover animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div className="w-14 h-14 bg-[#0D8A8A] rounded-full flex items-center justify-center text-white flex-shrink-0">
                      {prop.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{prop.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{prop.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Sectors Section */}
      <section id="sectors" className="py-24 bg-gray-50 bg-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title={t.tradingPage.sectors.title}
            className="mb-16"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {sectors.map((sector, index) => (
              <div
                key={sector.name}
                className="bg-white rounded-lg p-8 text-center shadow-lg card-hover animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-[#0D8A8A]/10 rounded-full flex items-center justify-center text-[#0D8A8A] transition-all duration-300 group-hover:bg-[#0D8A8A] group-hover:text-white">
                  {sector.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{sector.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner With Us CTA Section */}
      <section id="partner" className="py-24 bg-[#1a1a1a] islamic-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fadeInUp">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {t.tradingPage.cta.title}
            </h2>
            <p className="text-xl text-white/80 mb-10">
              {t.tradingPage.cta.description}
            </p>
            <Button href="/contact" variant="primary" size="lg">
              {t.tradingPage.cta.button}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
