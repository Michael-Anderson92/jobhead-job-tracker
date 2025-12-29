'use client';

import React from 'react';
import Link from "next/link";

export default function LogoCard() {
  return (
    <div className="flex flex-col items-start gap-6 max-w-md">
      {/* Logo */}
      <span
        style={{
          fontFamily: 'var(--font-archivo)',
          fontSize: 'clamp(3rem, 8vw, 4.5rem)',
          color: 'var(--text)',
          letterSpacing: '0.05em',
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        JOBHEAD
      </span>

      {/* Tagline */}
      <h1 
        className="text-3xl md:text-4xl font-semibold leading-tight"
        style={{ color: 'var(--text)' }}
      >
        Job search,<br />minus the chaos.
      </h1>

      {/* Subtext */}
      <p 
        className="text-lg"
        style={{ color: 'var(--text)', opacity: 0.8 }}
      >
        Track applications, stay organized, and land your next role faster.
      </p>

      {/* CTA Buttons - Neobrutalist style */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        {/* Primary button - filled */}
        <Link
          href="/jobs"
          className="flex h-14 items-center justify-center px-8 font-bold text-lg transition-all hover:-translate-y-1 hover:shadow-none"
          style={{
            backgroundColor: 'var(--text)',
            color: 'var(--component-bg)',
            border: '3px solid var(--text)',
            boxShadow: '4px 4px 0px var(--border)',
          }}
        >
          Get Started
        </Link>
        
        {/* Secondary button - outline */}
        <Link
          href="/notes"
          className="flex h-14 items-center justify-center px-8 font-bold text-lg transition-all hover:-translate-y-1 hover:shadow-none"
          style={{
            backgroundColor: 'transparent',
            color: 'var(--text)',
            border: '3px solid var(--text)',
            boxShadow: '4px 4px 0px var(--text)',
          }}
        >
          Learn More
        </Link>
      </div>

      {/* Social proof / stats */}
      <div 
        className="flex gap-8 pt-6 border-t-2 mt-2 w-full"
        style={{ borderColor: 'var(--text)', opacity: 0.7 }}
      >
        <div className="flex flex-col">
          <span className="text-2xl font-bold" style={{ color: 'var(--text)' }}>100%</span>
          <span className="text-sm" style={{ color: 'var(--text)' }}>Free</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold" style={{ color: 'var(--text)' }}>∞</span>
          <span className="text-sm" style={{ color: 'var(--text)' }}>Applications</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold" style={{ color: 'var(--text)' }}>0</span>
          <span className="text-sm" style={{ color: 'var(--text)' }}>Chaos</span>
        </div>
      </div>
    </div>
  );
}