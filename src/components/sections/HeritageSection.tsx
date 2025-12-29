'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

export default function HeritageSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 bg-[#1a1a1a] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 islamic-pattern opacity-50"></div>

      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c9a227] to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="text-white">
            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
              <div className="w-12 h-1 bg-[#0D8A8A]"></div>
              <div className="w-3 h-1 bg-[#c9a227]"></div>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {t.heritage.title}
            </h2>
            <p className="text-[#c9a227] text-xl font-medium mb-8">
              {t.heritage.subtitle}
            </p>

            <p className="text-white/80 text-lg leading-relaxed mb-8">
              {t.heritage.description}
            </p>

            {/* Quote */}
            <blockquote className="border-l-4 rtl:border-l-0 rtl:border-r-4 border-[#0D8A8A] pl-6 rtl:pl-0 rtl:pr-6">
              <p className="text-xl italic text-white/90">
                &ldquo;{t.heritage.quote}&rdquo;
              </p>
            </blockquote>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/heritage-building.jpg"
                alt="Afhad Holding Heritage"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent"></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-8 -left-8 rtl:-left-auto rtl:-right-8 bg-white rounded-lg shadow-xl p-6">
              <div className="text-center">
                <span className="block text-4xl font-bold text-[#0D8A8A]">30+</span>
                <span className="text-sm text-gray-600">Years of Excellence</span>
              </div>
            </div>

            <div className="absolute -top-8 -right-8 rtl:-right-auto rtl:-left-8 bg-[#0D8A8A] rounded-lg shadow-xl p-6">
              <div className="text-center text-white">
                <span className="block text-4xl font-bold">UAE</span>
                <span className="text-sm opacity-80">Headquartered</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gold accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#c9a227] to-transparent"></div>
    </section>
  );
}
