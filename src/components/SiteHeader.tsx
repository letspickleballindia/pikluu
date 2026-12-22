'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faBars,
  faWhatsapp,
  faXmark,
} from '@/lib/icons';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';
import { useBooking } from './BookingContext';
import { LPI_EASE } from './MotionPrimitives';

const LEFT_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/academy', label: 'Academy' },
  { href: '/events', label: 'Events' },
];

const RIGHT_LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/contact', label: 'Contact' },
];

const ALL_LINKS = [
  { href: '/', label: 'Home' },
  ...LEFT_LINKS,
  ...RIGHT_LINKS,
];

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const cleaned = pathname.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '');
  const normalized = cleaned === '' || cleaned === '/' ? '/' : cleaned.replace(/\/+$/, '');
  const isHome = normalized === '/';
  const { openBooking } = useBooking();
  const lenis = useLenis();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-locked', menuOpen);
    if (!menuOpen) return;

    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('nav-locked');
      window.removeEventListener('keydown', onKey);
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  // Transparent light text over Home hero photo before scroll; crisp white frosted bar otherwise
  const overHero = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-200 ${
        overHero
          ? 'bg-transparent text-white'
          : 'border-b border-[#111b16]/10 bg-white/92 text-[#111b16] dark:border-white/10 dark:bg-[#0b1611]/92 dark:text-[#eef4ee]'
      }`}
      style={{
        backdropFilter: overHero ? 'none' : 'blur(12px)',
      }}
    >
      <a className="lpi-skip-link" href="#top">
        Skip to content
      </a>

      <div
        className={`flex h-[76px] w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 ${
          overHero ? 'lg:mt-2' : ''
        }`}
      >
        {/* Left: minimal text links on desktop / hamburger on mobile */}
        <div className="flex items-center gap-1 lg:flex-1">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden cursor-pointer ${
              overHero
                ? 'border-white/35 bg-black/15 text-white'
                : 'border-[#111b16]/18 bg-[#f3f8f3] text-[#111b16] dark:border-[#d0f2bb]/25 dark:bg-[#162a20] dark:text-[#eef4ee]'
            }`}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <FontAwesomeIcon
              icon={menuOpen ? faXmark : faBars}
              aria-hidden="true"
              className="text-[20px]"
            />
          </button>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {LEFT_LINKS.map((item) => {
              const active = normalized === item.href || normalized.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1.5 text-[19px] font-medium transition-colors ${
                    overHero
                      ? active
                        ? 'text-white'
                        : 'text-white/88 hover:text-white'
                      : active
                        ? 'text-[#0f2119] dark:text-[#d0f2bb]'
                        : 'text-[#55615b] hover:text-[#111b16] dark:text-[#b8c7be] dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="header-active-link"
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] rounded-full ${
                        overHero ? 'bg-[#fff2df]' : 'bg-[#2d5634] dark:bg-[#d0f2bb]'
                      }`}
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center: clean editorial wordmark */}
        <Link
          href="/"
          className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-editorial text-[20.5px] font-semibold tracking-[-0.03em] sm:text-[22px] ${
            overHero ? 'text-[#fff2df]' : 'text-[#0f2119] dark:text-[#eef4ee]'
          }`}
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark size={24} tone={overHero ? 'light' : 'dark'} />
          <span>Lets Pickleball</span>
        </Link>

        {/* Right: 2 concise links + pill CTA + ThemeToggle at far top-right */}
        <div className="flex items-center justify-end gap-2.5 sm:gap-3 lg:flex-1 lg:gap-4">
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Secondary">
            {RIGHT_LINKS.map((item) => {
              const active = normalized === item.href || normalized.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1.5 text-[19px] font-medium transition-colors ${
                    overHero
                      ? active
                        ? 'text-white'
                        : 'text-white/88 hover:text-white'
                      : active
                        ? 'text-[#0f2119] dark:text-[#d0f2bb]'
                        : 'text-[#55615b] hover:text-[#111b16] dark:text-[#b8c7be] dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="header-active-link"
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] rounded-full ${
                        overHero ? 'bg-[#fff2df]' : 'bg-[#2d5634] dark:bg-[#d0f2bb]'
                      }`}
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: LPI_EASE }}
            className={`${
              overHero ? 'lpi-pill-outline-light' : 'lpi-pill-forest min-h-[40px] px-4 text-[18.5px]'
            } hidden whitespace-nowrap transition-[background-color,border-color,color] sm:inline-flex`}
            onClick={() => openBooking({ inquiryType: 'Book a Court' })}
          >
            <span>Book session</span>
            <FontAwesomeIcon
              icon={faArrowUpRightFromSquare}
              aria-hidden="true"
              className="text-[15.5px]"
            />
          </motion.button>

          {/* Top-right Dark/Light Mode Switch */}
          <ThemeToggle overHero={overHero} />
        </div>
      </div>

      {/* Full-height clean light mobile drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobile-drawer"
            data-lenis-prevent
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: LPI_EASE }}
            className="fixed inset-x-0 top-[76px] z-[55] h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#111b16]/10 bg-[#faf3e6] dark:border-white/10 dark:bg-[#102019] lg:hidden"
          >
            <div className="lpi-container flex min-h-full flex-col justify-between py-6">
              <div>
                {ALL_LINKS.map((item) => {
                  const active =
                    item.href === '/'
                      ? normalized === '/'
                      : normalized === item.href || normalized.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-[58px] items-center justify-between border-b border-[#111b16]/12 font-poster text-[32px] font-semibold tracking-tight dark:border-white/12 ${
                        active
                          ? 'text-[#2d5634] dark:text-[#d0f2bb]'
                          : 'text-[#111b16] dark:text-[#eef4ee]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        aria-hidden="true"
                        className="text-[18px] opacity-60"
                      />
                    </Link>
                  );
                })}
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  className="lpi-pill-forest w-full"
                  onClick={() => {
                    setMenuOpen(false);
                    openBooking({ inquiryType: 'Book a Court' });
                  }}
                >
                  <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-[18px]" />
                  <span>Book a session on WhatsApp</span>
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    aria-hidden="true"
                    className="text-[15.5px]"
                  />
                </button>
                <p className="mt-3 text-center text-[16.5px] text-[#55615b] dark:text-[#b8c7be]">
                  R&amp;K Thakur Complex &amp; Pick-A-Net · Open Daily 06:00–23:00
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
