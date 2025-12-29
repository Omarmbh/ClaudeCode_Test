'use client';

import React from 'react';
import Link from 'next/link';

interface CardProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  hoverable?: boolean;
}

export default function Card({
  children,
  href,
  className = '',
  hoverable = true,
}: CardProps) {
  const baseStyles = `bg-white rounded-lg shadow-lg overflow-hidden ${
    hoverable ? 'card-hover' : ''
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={baseStyles}>
        {children}
      </Link>
    );
  }

  return <div className={baseStyles}>{children}</div>;
}

interface PlatformCardProps {
  icon: React.ReactNode;
  name: string;
  description: string;
  href?: string;
}

export function PlatformCard({ icon, name, description, href }: PlatformCardProps) {
  const content = (
    <div className="p-8 text-center group">
      <div className="w-16 h-16 mx-auto mb-6 bg-[#0D8A8A]/10 rounded-full flex items-center justify-center text-[#0D8A8A] group-hover:bg-[#0D8A8A] group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{name}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block bg-white rounded-lg shadow-lg card-hover">
        {content}
      </Link>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg card-hover">
      {content}
    </div>
  );
}

interface PhilosophyCardProps {
  number: string;
  title: string;
  description: string;
}

export function PhilosophyCard({ number, title, description }: PhilosophyCardProps) {
  return (
    <div className="relative bg-white rounded-lg shadow-lg p-8 card-hover overflow-hidden">
      <span className="absolute top-4 right-4 rtl:left-4 rtl:right-auto text-6xl font-bold text-[#0D8A8A]/10">
        {number}
      </span>
      <div className="relative z-10">
        <div className="w-12 h-1 bg-[#0D8A8A] mb-6"></div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
}

export function ValueCard({ icon, title }: ValueCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 text-center card-hover">
      <div className="w-12 h-12 mx-auto mb-4 text-[#0D8A8A]">
        {icon}
      </div>
      <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
    </div>
  );
}
