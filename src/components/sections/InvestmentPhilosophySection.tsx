'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionTitle from '@/components/ui/SectionTitle';
import { PhilosophyCard } from '@/components/ui/Card';

export default function InvestmentPhilosophySection() {
  const { t } = useLanguage();

  const pillars = [
    {
      number: t.investmentPhilosophy.pillar1.number,
      title: t.investmentPhilosophy.pillar1.title,
      description: t.investmentPhilosophy.pillar1.description,
    },
    {
      number: t.investmentPhilosophy.pillar2.number,
      title: t.investmentPhilosophy.pillar2.title,
      description: t.investmentPhilosophy.pillar2.description,
    },
    {
      number: t.investmentPhilosophy.pillar3.number,
      title: t.investmentPhilosophy.pillar3.title,
      description: t.investmentPhilosophy.pillar3.description,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t.investmentPhilosophy.title}
          subtitle={t.investmentPhilosophy.subtitle}
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.number}
              className="animate-fadeInUp"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <PhilosophyCard
                number={pillar.number}
                title={pillar.title}
                description={pillar.description}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/investment"
            className="inline-flex items-center text-[#0D8A8A] font-medium hover:text-[#0a6e6e] transition-colors group"
          >
            {t.investmentPhilosophy.learnMore}
            <svg
              className="w-5 h-5 ml-2 rtl:ml-0 rtl:mr-2 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
