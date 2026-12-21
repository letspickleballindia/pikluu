'use client';

import { useEffect, useState } from 'react';
import { PickleballOrb } from './BrandMark';

/**
 * Pure-CSS compositor-threaded branded loader:
 * - Animates immediately at frame 0 (ZERO waiting for React/Motion JS hydration on Slow 4G)
 * - Frame LP logo mark, synchronized scaleX bar, rolling perforated pickleball directly over rail
 * - "Let's Pick-A-Ball" tagline directly beneath
 * - Skipped instantly on repeat navigations/reloads via html[data-lpi-seen="1"] in <head>
 * - Skipped instantly when prefers-reduced-motion: reduce
 */
export function PageLoader() {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (
      document.documentElement.dataset.lpiSeen === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setMounted(false);
      return;
    }

    const t = window.setTimeout(() => setMounted(false), 1050);
    return () => window.clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Lets Pickleball India"
      className="lpi-loader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#faf3e6] px-6 text-[#0f2119]"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 600 400"
        className="pointer-events-none absolute inset-0 h-full w-full text-[#0f2119] opacity-[0.045]"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <rect x="60" y="40" width="480" height="320" stroke="currentColor" strokeWidth="3" />
        <line x1="300" y1="40" x2="300" y2="360" stroke="currentColor" strokeWidth="3" />
        <line x1="200" y1="40" x2="200" y2="360" stroke="currentColor" strokeWidth="2.5" />
        <line x1="400" y1="40" x2="400" y2="360" stroke="currentColor" strokeWidth="2.5" />
        <line x1="60" y1="200" x2="200" y2="200" stroke="currentColor" strokeWidth="2" />
        <line x1="400" y1="200" x2="540" y2="200" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
        <div className="lpi-loader__logo">
          <svg
            width="116"
            height="116"
            viewBox="0 0 256 256"
            fill="none"
            aria-hidden="true"
            className="drop-shadow-[0_18px_36px_rgba(15,33,25,0.16)]"
          >
            <rect x="16" y="16" width="224" height="224" rx="44" fill="#0f2119" />
            <path fill="#fffdf8" d="M54 60 H84 V168 H114 V196 H54 Z" />
            <path
              fill="#fffdf8"
              fillRule="evenodd"
              d="M126 60 H168 A40 40 0 0 1 168 140 H156 V196 H126 Z M156 88 H164 A12 12 0 0 1 164 112 H156 Z"
            />
            <circle cx="190" cy="180" r="18" fill="#dce84b" className="lpi-loader__dot" />
          </svg>
        </div>

        <div className="relative mt-11 flex h-[34px] w-[260px] items-center">
          <div
            className="relative h-[8px] w-[260px] overflow-hidden rounded-full bg-[#dce6d9]"
            aria-hidden="true"
          >
            <div className="lpi-loader__bar absolute inset-0 rounded-full bg-gradient-to-r from-[#0f2119] via-[#1d4633] to-[#2d5634]" />
          </div>

          <div className="lpi-loader__ball pointer-events-none absolute top-1/2 left-0 z-10 -mt-[15px]">
            <PickleballOrb size={30} />
          </div>
        </div>

        <p className="font-poster mt-5 text-[32px] font-bold tracking-[0.04em] text-[#0f2119] sm:text-[37px]">
          Let&apos;s Pick-A-Ball
        </p>
      </div>
    </div>
  );
}
