'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { useTheme } from 'next-themes';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from '@/lib/icons';

interface ThemeToggleProps {
  overHero?: boolean;
}

type DocWithVT = Document & {
  startViewTransition?: (cb: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

let activeVtId = 0;

/**
 * Editorial Light/Dark toggle switch with pixel-exact 2-slot geometry and silky transitions:
 * - Mobile (< 640px): clean 40x40 circular button mirroring the left hamburger.
 * - Tablet / Desktop (>= 640px): exact 72x40 pill track (border-box, 1px border, 3px pad => 64x32 inner)
 *   with two 32x32 slots and one 32x32 sliding thumb.
 * - NOTE: Never place `hidden`/`sm:hidden` directly on <FontAwesomeIcon> because Font Awesome's
 *   unlayered `.svg-inline--fa { display: var(--fa-display, inline-block) }` overrides Tailwind v4 utilities.
 *   Always wrap icons in a <span> with the responsive display class.
 */
export function ThemeToggle({ overHero = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === 'dark';
  const nextTheme = isDark ? 'light' : 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as DocWithVT;

    if (prefersReduced) {
      setTheme(nextTheme);
      return;
    }

    if (typeof doc.startViewTransition === 'function') {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const root = document.documentElement;
      const vtId = ++activeVtId;
      root.classList.add('lpi-vt-active');
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
      });

      transition.ready
        .then(() => {
          if (vtId !== activeVtId) return;
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          );
        })
        .catch(() => {
          // Graceful fallback if browser aborts transition on rapid double-click
        });

      transition.finished
        .catch(() => {})
        .finally(() => {
          if (vtId === activeVtId) {
            root.classList.remove('lpi-vt-active');
          }
        });
      return;
    }

    // Fallback: smooth CSS cross-fade
    const root = document.documentElement;
    root.classList.add('lpi-theme-fade');
    setTheme(nextTheme);
    window.setTimeout(() => {
      root.classList.remove('lpi-theme-fade');
    }, 440);
  };

  const trackClass = overHero
    ? 'border-white/35 bg-black/30 text-[#fff6e9] hover:bg-black/42'
    : 'border-[#111b16]/16 bg-[#eef3ec] text-[#0f2119] hover:border-[#2d5634]/45 dark:border-[#d0f2bb]/25 dark:bg-[#162a20] dark:text-[#d0f2bb] dark:hover:border-[#d0f2bb]/50';

  const thumbClass = overHero
    ? 'bg-[#fff6e9] shadow-[0_2px_8px_rgba(0,0,0,0.28)]'
    : 'bg-[#0f2119] shadow-[0_2px_8px_rgba(15,33,25,0.22)] dark:bg-[#d0f2bb] dark:shadow-[0_2px_10px_rgba(0,0,0,0.35)]';

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex h-10 w-10 shrink-0 rounded-full border sm:w-[72px] ${trackClass}`}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`relative box-border inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border backdrop-blur-sm transition-[background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:block sm:w-[72px] sm:p-[3px] ${trackClass}`}
    >
      {/* Mobile single crisp icon — display class MUST live on wrapper span, never on FontAwesomeIcon */}
      <span aria-hidden="true" className="inline-flex items-center justify-center sm:hidden">
        <FontAwesomeIcon icon={isDark ? faSun : faMoon} className="text-[16px]" />
      </span>

      {/* Desktop / Tablet exact 2-slot grid (inner 64x32 => two exact 32x32 slots) */}
      <span
        aria-hidden="true"
        className="relative hidden h-8 w-16 grid-cols-2 items-center justify-items-center sm:grid"
      >
        <span
          className={`pointer-events-none absolute top-0 left-0 h-8 w-8 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${thumbClass} ${
            isDark ? 'translate-x-8' : 'translate-x-0'
          }`}
        />

        <span
          className={`relative z-10 flex h-8 w-8 items-center justify-center transition-[opacity,transform,color] duration-300 ${
            isDark
              ? 'scale-90 opacity-50'
              : overHero
                ? 'scale-100 text-[#0f2119] opacity-100'
                : 'scale-100 text-[#dce84b] opacity-100'
          }`}
        >
          <FontAwesomeIcon icon={faSun} className="text-[14px]" />
        </span>

        <span
          className={`relative z-10 flex h-8 w-8 items-center justify-center transition-[opacity,transform,color] duration-300 ${
            isDark ? 'scale-100 text-[#0f2119] opacity-100' : 'scale-90 opacity-55'
          }`}
        >
          <FontAwesomeIcon icon={faMoon} className="text-[13.5px]" />
        </span>
      </span>
    </button>
  );
}
