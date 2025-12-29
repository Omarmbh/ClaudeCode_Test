'use client';

import React from 'react';
import HeroSection from '@/components/sections/HeroSection';
import PlatformSection from '@/components/sections/PlatformSection';
import InvestmentPhilosophySection from '@/components/sections/InvestmentPhilosophySection';
import HeritageSection from '@/components/sections/HeritageSection';

export default function HomePage() {
  return (
    <>
      {/* Hero Section with main tower image */}
      <HeroSection
        backgroundImage="/images/hero-tower.jpg"
        showScrollIndicator={true}
      />

      {/* Platform Section - Three Pillars */}
      <PlatformSection />

      {/* Investment Philosophy Preview */}
      <InvestmentPhilosophySection />

      {/* Heritage & Bin Hamoodah Connection */}
      <HeritageSection />
    </>
  );
}
