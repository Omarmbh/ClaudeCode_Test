'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import HeroSection from '@/components/sections/HeroSection';
import SectionTitle from '@/components/ui/SectionTitle';
import PropertyCard from '@/components/ui/PropertyCard';

export default function PropertiesPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');

  const pillars = [
    {
      title: t.propertiesPage.pillars.directExecution.title,
      description: t.propertiesPage.pillars.directExecution.description,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: t.propertiesPage.pillars.developmentFocus.title,
      description: t.propertiesPage.pillars.developmentFocus.description,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      title: t.propertiesPage.pillars.operationalAlpha.title,
      description: t.propertiesPage.pillars.operationalAlpha.description,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      title: t.propertiesPage.pillars.theAdvantage.title,
      description: t.propertiesPage.pillars.theAdvantage.description,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  const properties = [
    {
      id: 'bin-hamoodah-tower',
      image: '/images/bin-hamoodah-tower.jpg',
      name: t.propertiesPage.portfolio.properties.binHamoodahTower.name,
      type: t.propertiesPage.portfolio.properties.binHamoodahTower.type,
      status: t.propertiesPage.portfolio.properties.binHamoodahTower.status,
      strategy: t.propertiesPage.portfolio.properties.binHamoodahTower.strategy,
      category: 'commercial',
    },
    {
      id: 'industrial-warehouse',
      image: '/images/industrial-warehouse.jpg',
      name: t.propertiesPage.portfolio.properties.industrialWarehouse.name,
      type: t.propertiesPage.portfolio.properties.industrialWarehouse.type,
      status: t.propertiesPage.portfolio.properties.industrialWarehouse.status,
      strategy: t.propertiesPage.portfolio.properties.industrialWarehouse.strategy,
      category: 'industrial',
    },
    {
      id: 'residential-tower',
      image: '/images/residential-tower.jpg',
      name: t.propertiesPage.portfolio.properties.residentialDevelopment.name,
      type: t.propertiesPage.portfolio.properties.residentialDevelopment.type,
      status: t.propertiesPage.portfolio.properties.residentialDevelopment.status,
      strategy: t.propertiesPage.portfolio.properties.residentialDevelopment.strategy,
      category: 'residential',
    },
  ];

  const filters = [
    { id: 'all', label: t.propertiesPage.portfolio.filter.all },
    { id: 'residential', label: t.propertiesPage.portfolio.filter.residential },
    { id: 'commercial', label: t.propertiesPage.portfolio.filter.commercial },
    { id: 'industrial', label: t.propertiesPage.portfolio.filter.industrial },
  ];

  const filteredProperties = activeFilter === 'all'
    ? properties
    : properties.filter(p => p.category === activeFilter);

  return (
    <>
      {/* Hero with Afhad Properties Office background */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/afhad-properties-office.jpg"
            alt="Afhad Properties"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 hero-overlay"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <div className="animate-fadeInUp">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {t.propertiesPage.hero.title}
            </h1>
          </div>
          <div className="animate-fadeInUp delay-200">
            <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-light">
              {t.propertiesPage.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Four Pillars Section */}
      <section id="approach" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="text-center animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-[#0D8A8A]/10 rounded-full flex items-center justify-center text-[#0D8A8A] transition-all duration-300 hover:bg-[#0D8A8A] hover:text-white">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-gray-50 bg-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title={t.propertiesPage.portfolio.title}
            className="mb-12"
          />

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-[#0D8A8A] text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, index) => (
              <div
                key={property.id}
                className="animate-fadeInUp"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <PropertyCard
                  image={property.image}
                  name={property.name}
                  type={property.type}
                  status={property.status}
                  strategy={property.strategy}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asset Management Section */}
      <section id="management" className="py-24 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <div className="flex items-center space-x-2 rtl:space-x-reverse mb-6">
                <div className="w-12 h-1 bg-[#0D8A8A]"></div>
                <div className="w-3 h-1 bg-[#c9a227]"></div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Asset Management</h2>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                Our integrated asset management approach ensures optimal performance throughout the property lifecycle. We leverage operational expertise from our sister company to deliver superior returns.
              </p>
              <ul className="space-y-4">
                {[
                  'Proactive tenant relationship management',
                  'Facility optimization and maintenance',
                  'Market-driven rental strategies',
                  'Sustainable building practices',
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3 rtl:space-x-reverse text-white/70">
                    <svg className="w-5 h-5 text-[#0D8A8A] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/images/afhad-properties-office.jpg"
                alt="Asset Management"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
