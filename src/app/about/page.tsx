'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import HeroSection from '@/components/sections/HeroSection';
import SectionTitle from '@/components/ui/SectionTitle';
import { ValueCard } from '@/components/ui/Card';

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    {
      title: t.about.values.accountability,
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: t.about.values.precision,
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: t.about.values.longTermThinking,
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: t.about.values.islamicPrinciples,
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      title: t.about.values.operationalExcellence,
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Hero */}
      <HeroSection
        backgroundImage="/images/hero-tower.jpg"
        title={t.about.hero.title}
        subtitle={t.about.hero.subtitle}
        showScrollIndicator={false}
        minHeight="min-h-[60vh]"
      />

      {/* Our Story Section */}
      <section id="story" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle
                title={t.about.story.title}
                centered={false}
                className="mb-8"
              />
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {t.about.story.p1}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                {t.about.story.p2}
              </p>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/about-story.jpg"
                alt="Afhad Holding Story"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem & Heritage Section */}
      <section id="heritage" className="py-24 bg-gray-50 bg-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title={t.about.ecosystem.title}
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Operational Link Card */}
            <div className="bg-white rounded-lg shadow-lg p-8 card-hover">
              <div className="w-16 h-16 bg-[#0D8A8A]/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0D8A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t.about.ecosystem.operationalLink.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t.about.ecosystem.operationalLink.description}
              </p>
            </div>

            {/* Abu Dhabi HQ Card */}
            <div className="bg-white rounded-lg shadow-lg p-8 card-hover">
              <div className="w-16 h-16 bg-[#0D8A8A]/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0D8A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t.about.ecosystem.headquarters.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t.about.ecosystem.headquarters.description}
              </p>
            </div>
          </div>

          {/* Quote */}
          <div className="mt-16 text-center">
            <blockquote className="text-2xl md:text-3xl font-light text-gray-700 italic max-w-3xl mx-auto">
              &ldquo;{t.heritage.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Leadership & Governance Section */}
      <section id="governance" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title={t.about.governance.title}
            subtitle={t.about.governance.description}
            className="mb-16"
          />

          {/* Organizational Chart */}
          <div className="max-w-4xl mx-auto">
            {/* Board of Directors */}
            <div className="text-center mb-8">
              <div className="inline-block bg-[#1a1a1a] text-white px-8 py-4 rounded-lg">
                <span className="font-semibold">{t.about.governance.boardOfDirectors}</span>
              </div>
            </div>

            {/* Connecting Line */}
            <div className="flex justify-center mb-8">
              <div className="w-0.5 h-12 bg-[#0D8A8A]"></div>
            </div>

            {/* Executive President */}
            <div className="text-center mb-8">
              <div className="inline-block bg-[#0D8A8A] text-white px-8 py-4 rounded-lg">
                <span className="font-semibold">{t.about.governance.executivePresident}</span>
              </div>
            </div>

            {/* Connecting Lines */}
            <div className="flex justify-center mb-8">
              <div className="relative w-full max-w-lg">
                <div className="absolute left-1/2 top-0 w-0.5 h-8 bg-[#0D8A8A] -translate-x-1/2"></div>
                <div className="absolute top-8 left-1/6 right-1/6 h-0.5 bg-[#0D8A8A]"></div>
                <div className="absolute left-1/6 top-8 w-0.5 h-8 bg-[#0D8A8A]"></div>
                <div className="absolute left-1/2 top-8 w-0.5 h-8 bg-[#0D8A8A] -translate-x-1/2"></div>
                <div className="absolute right-1/6 top-8 w-0.5 h-8 bg-[#0D8A8A]"></div>
                <div className="h-16"></div>
              </div>
            </div>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="text-center">
                <div className="inline-block bg-gray-100 text-gray-800 px-6 py-3 rounded-lg border-2 border-[#0D8A8A]">
                  <span className="font-medium">{t.about.governance.finance}</span>
                </div>
              </div>
              <div className="text-center">
                <div className="inline-block bg-gray-100 text-gray-800 px-6 py-3 rounded-lg border-2 border-[#0D8A8A]">
                  <span className="font-medium">{t.about.governance.legal}</span>
                </div>
              </div>
              <div className="text-center">
                <div className="inline-block bg-gray-100 text-gray-800 px-6 py-3 rounded-lg border-2 border-[#0D8A8A]">
                  <span className="font-medium">{t.about.governance.investment}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title={t.about.values.title}
            className="mb-16"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ValueCard
                  icon={value.icon}
                  title={value.title}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
