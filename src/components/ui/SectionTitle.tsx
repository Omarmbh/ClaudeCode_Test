'use client';

import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = true,
  light = false,
  className = '',
}: SectionTitleProps) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg md:text-xl max-w-3xl ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-white/80' : 'text-gray-600'}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 flex items-center space-x-2 rtl:space-x-reverse ${
          centered ? 'justify-center' : ''
        }`}
      >
        <div className={`w-12 h-1 ${light ? 'bg-white' : 'bg-[#0D8A8A]'}`}></div>
        <div className="w-3 h-1 bg-[#c9a227]"></div>
      </div>
    </div>
  );
}
