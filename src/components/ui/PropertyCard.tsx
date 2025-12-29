'use client';

import React from 'react';
import Image from 'next/image';

interface PropertyCardProps {
  image: string;
  name: string;
  type: string;
  status: string;
  strategy: string;
  typeColor?: string;
}

export default function PropertyCard({
  image,
  name,
  type,
  status,
  strategy,
  typeColor = 'bg-[#0D8A8A]',
}: PropertyCardProps) {
  const typeColors: Record<string, string> = {
    Commercial: 'bg-blue-600',
    Industrial: 'bg-amber-600',
    Residential: 'bg-emerald-600',
    'تجاري': 'bg-blue-600',
    'صناعي': 'bg-amber-600',
    'سكني': 'bg-emerald-600',
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden card-hover group">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

        {/* Type Badge */}
        <span
          className={`absolute top-4 left-4 rtl:left-auto rtl:right-4 px-3 py-1 text-xs font-semibold text-white rounded ${
            typeColors[type] || typeColor
          }`}
        >
          {type}
        </span>

        {/* Status Badge */}
        <span className="absolute top-4 right-4 rtl:right-auto rtl:left-4 px-3 py-1 text-xs font-medium text-white bg-black/50 rounded backdrop-blur-sm">
          {status}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0D8A8A] transition-colors">
          {name}
        </h3>
        <div className="flex items-center text-sm text-gray-600">
          <svg
            className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 text-[#c9a227]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {strategy}
        </div>
      </div>
    </div>
  );
}
