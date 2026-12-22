'use client';

import { useId } from 'react';

/**
 * Primary LPI "Frame LP" logo mark (designed via kaankiziltug/logo-design-skill, 100/100 svg_audit).
 * Square geometric badge framing crisp LP letterforms and a pickleball-yellow dot.
 * In `dark` tone, auto-flips cleanly to warm-white badge when `html.dark` is active (zero flash).
 */
export function BrandMark({
  size = 28,
  tone = 'dark',
}: {
  size?: number;
  tone?: 'dark' | 'light';
}) {
  const isLight = tone === 'light';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="none"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      <rect
        x="16"
        y="16"
        width="224"
        height="224"
        rx="44"
        className={isLight ? 'fill-[#fffdf8]' : 'fill-[#0f2119] dark:fill-[#fffdf8]'}
      />
      <path
        className={isLight ? 'fill-[#0f2119]' : 'fill-[#fffdf8] dark:fill-[#0f2119]'}
        d="M54 60 H84 V168 H114 V196 H54 Z"
      />
      <path
        className={isLight ? 'fill-[#0f2119]' : 'fill-[#fffdf8] dark:fill-[#0f2119]'}
        fillRule="evenodd"
        d="M126 60 H168 A40 40 0 0 1 168 140 H156 V196 H126 Z M156 88 H164 A12 12 0 0 1 164 112 H156 Z"
      />
      <circle
        cx="190"
        cy="180"
        r="18"
        className={isLight ? 'fill-[#2d5634]' : 'fill-[#dce84b] dark:fill-[#2d5634]'}
      />
    </svg>
  );
}

/** Real-object yellow pickleball orb with unique gradient ID per instance. */
export function PickleballOrb({ size = 40 }: { size?: number }) {
  const gradId = `lpi-ball-${useId().replace(/:/g, '')}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0 select-none"
    >
      <defs>
        <radialGradient id={gradId} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#eff879" />
          <stop offset="58%" stopColor="#d1de36" />
          <stop offset="100%" stopColor="#8f9c1b" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill={`url(#${gradId})`} />
      <circle cx="17" cy="17" r="2.1" fill="#6b7415" fillOpacity="0.82" />
      <circle cx="28" cy="15.5" r="2.2" fill="#6b7415" fillOpacity="0.82" />
      <circle cx="22.5" cy="25" r="2.35" fill="#6b7415" fillOpacity="0.82" />
      <circle cx="14" cy="28" r="2.0" fill="#6b7415" fillOpacity="0.78" />
      <circle cx="33" cy="26" r="2.1" fill="#6b7415" fillOpacity="0.78" />
      <circle cx="25" cy="35" r="2.0" fill="#6b7415" fillOpacity="0.75" />
    </svg>
  );
}
