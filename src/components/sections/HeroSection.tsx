'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import Button from '@/components/ui/Button';

interface HeroSectionProps {
  backgroundImage?: string;
  title?: string;
  arabicTitle?: string;
  subtitle?: string;
  showScrollIndicator?: boolean;
  minHeight?: string;
  overlay?: boolean;
}

export default function HeroSection({
  backgroundImage = '/images/hero-tower.jpg',
  title,
  arabicTitle,
  subtitle,
  showScrollIndicator = true,
  minHeight = 'min-h-screen',
  overlay = true,
}: HeroSectionProps) {
  const { t, language } = useLanguage();

  const displayTitle = title || (
    <span className="flex flex-col items-center">
      <span className="text-lg md:text-xl mb-2 font-normal opacity-90" style={{ fontFamily: 'var(--font-arabic)' }}>
        افهاد القابضة
      </span>
      <span className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wide">
        AFHAD
      </span>
      <span className="text-sm md:text-base tracking-[0.4em] mt-2 opacity-80">
        HOLDING
      </span>
    </span>
  );

  return (
    <section className={`relative ${minHeight} flex items-center justify-center overflow-hidden`}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt="Afhad Holding Hero"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {overlay && <div className="absolute inset-0 hero-overlay"></div>}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <div className="animate-fadeInUp">
          <h1 className="mb-6">
            {typeof displayTitle === 'string' ? (
              <span className="text-4xl md:text-5xl lg:text-6xl font-bold">
                {displayTitle}
              </span>
            ) : (
              displayTitle
            )}
          </h1>
        </div>

        <div className="animate-fadeInUp delay-200">
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-4 font-light">
            {subtitle || t.hero.tagline}
          </p>
        </div>

        {!title && (
          <div className="animate-fadeInUp delay-300">
            <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto mb-8">
              {t.hero.subtitle}
            </p>
          </div>
        )}

        <div className="animate-fadeInUp delay-400 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/about" variant="ghost" size="lg">
            {t.hero.discover}
          </Button>
          <Button href="/investment" variant="primary" size="lg">
            {t.hero.learnMore}
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/80 rounded-full animate-pulse"></div>
          </div>
        </div>
      )}
    </section>
  );
}
