'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionTitle from '@/components/ui/SectionTitle';
import { PlatformCard } from '@/components/ui/Card';

export default function PlatformSection() {
  const { t } = useLanguage();

  const platforms = [
    {
      name: t.platform.holding.name,
      description: t.platform.holding.description,
      href: '/about',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
    {
      name: t.platform.properties.name,
      description: t.platform.properties.description,
      href: '/properties',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      name: t.platform.trading.name,
      description: t.platform.trading.description,
      href: '/trading',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-24 bg-gray-50 bg-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t.platform.title}
          subtitle={t.platform.subtitle}
          className="mb-16"
        />

        {/* Organization Diagram */}
        <div className="relative">
          {/* Connection Lines (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#0D8A8A]/20 via-[#0D8A8A]/40 to-[#0D8A8A]/20 -translate-y-1/2 z-0"></div>

          {/* Cards */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {platforms.map((platform, index) => (
              <div
                key={platform.name}
                className="animate-fadeInUp"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <PlatformCard
                  icon={platform.icon}
                  name={platform.name}
                  description={platform.description}
                  href={platform.href}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Organizational Structure Note */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 italic">
            An integrated ecosystem combining investment expertise with operational excellence
          </p>
        </div>
      </div>
    </section>
  );
}
