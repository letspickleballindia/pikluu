'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faInstagram, faLocationDot } from '@/lib/icons';
import { BRAND, COURTS, PHOTOS } from '@/data/academy';
import { BrandMark } from './BrandMark';
import { useBooking } from './BookingContext';
import { LPI_EASE, RevealBlock, RevealItem, RevealStagger } from './MotionPrimitives';

const FOOTER_PILLS = [
  { label: 'Junior Pathway', className: 'bg-[#d0f2bb] text-[#0f2119]', rotate: -3 },
  { label: 'DUPR Tournaments', className: 'bg-[#faf3e6] text-[#0f2119]', rotate: 2 },
  {
    label: 'Floodlit Court Slots',
    className: 'border border-white/15 bg-[#0c1b14] text-white',
    rotate: 3,
  },
  { label: 'Corporate Leagues', className: 'bg-[#ffffff] text-[#0f2119]', rotate: -2 },
  { label: 'Paddle Demos', className: 'bg-[#2d5634] text-[#f1f8ef]', rotate: -1 },
] as const;

export function SiteFooter() {
  const { openBooking } = useBooking();

  return (
    <footer className="bg-[#0f2119] text-white dark:bg-[#07100c]" id="contact">
      <div className="lpi-container pt-20 pb-24 sm:pb-10 lg:pt-24 lg:pb-12">
        {/* Top CTA split + playful angled pills card (Coura footer signature) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-6">
            <h2 className="font-editorial text-[clamp(40.5px,5.3vw,67px)] font-medium leading-[1.03] text-white">
              Your Next Rally
              <span className="block pl-0 text-[#96a49d] sm:pl-12">Starts Here</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-[20px] leading-[1.6] text-[#c7d3cc]">
              Book R&amp;K Thakur Complex or Pick-A-Net straight on WhatsApp with Coach Sameer
              Shinde. Morning batches, evening floodlit play, and weekend events daily.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                className="lpi-pill-white"
                onClick={() => openBooking({ inquiryType: 'Book a Coaching Session' })}
              >
                <span>Start training today</span>
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" className="text-[14px]" />
              </button>
              <Link href="/contact" className="lpi-pill-outline-light min-h-[46px] px-6">
                View branches
              </Link>
            </div>
          </RevealBlock>

          {/* Tumbled/rotated pill tags card inspired directly by Coura */}
          <div className="lg:col-span-6">
            <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden rounded-[22px] bg-[#1b3628] p-6 sm:min-h-[240px]">
              <RevealStagger
                stagger={0.07}
                className="flex max-w-[420px] flex-wrap items-center justify-center gap-3"
              >
                {FOOTER_PILLS.map((pill) => (
                  <RevealItem key={pill.label} y={14}>
                    <motion.span
                      style={{ rotate: pill.rotate }}
                      whileHover={{ scale: 1.04, rotate: 0 }}
                      transition={{ duration: 0.2, ease: LPI_EASE }}
                      className={`inline-flex cursor-default select-none rounded-full px-5 py-2.5 text-[19px] font-medium ${pill.className}`}
                    >
                      {pill.label}
                    </motion.span>
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>
          </div>
        </div>

        {/* Inset Rounded Photographic Footer Card with Monumental Cropped Wordmark (Coura signature) */}
        <div className="relative mt-14 overflow-hidden rounded-[26px] bg-[#163147]">
          <img
            src={PHOTOS.communityTournament.webpSrc ?? PHOTOS.communityTournament.src}
            srcSet={PHOTOS.communityTournament.webpSrcSet ?? PHOTOS.communityTournament.srcSet}
            sizes="(max-width: 1023px) 100vw, 1240px"
            width={PHOTOS.communityTournament.width}
            height={PHOTOS.communityTournament.height}
            alt={PHOTOS.communityTournament.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,29,40,0.68) 0%, rgba(12,26,20,0.78) 60%, rgba(10,20,16,0.92) 100%)',
            }}
          />

          <div className="relative z-10 flex flex-col justify-between p-7 pb-0 sm:p-10 sm:pb-0 lg:p-12 lg:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5">
                <BrandMark size={28} tone="light" />
                <p className="font-editorial text-[21.5px] font-semibold tracking-[-0.02em] text-white">
                  {BRAND.name}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5 text-[18px] text-white/90">
                <a
                  href={COURTS[0].mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    aria-hidden="true"
                    className="text-[15.5px] opacity-85"
                  />
                  <span>R&amp;K Map</span>
                </a>
                <a
                  href={COURTS[1].mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    aria-hidden="true"
                    className="text-[15.5px] opacity-85"
                  />
                  <span>Pick-A-Net Map</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <FontAwesomeIcon
                    icon={faInstagram}
                    aria-hidden="true"
                    className="text-[18px] opacity-90"
                  />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
              <div className="space-y-2 md:col-span-6">
                <p className="max-w-[46ch] text-[19.5px] leading-[1.6] text-white/92">
                  Whether you are picking up a paddle for the first time or preparing for a DUPR
                  bracket, train daily across Kandivali East from 06:00 AM to 11:00 PM.
                </p>
                <p className="text-[17.5px] text-white/88">
                  R&amp;K Thakur Complex (Main) &middot; Pick-A-Net, Thakur Village
                </p>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[19px] font-medium text-white/95 md:col-span-6 md:justify-end">
                <Link href="/about" className="hover:underline underline-offset-4">
                  About
                </Link>
                <Link href="/academy" className="hover:underline underline-offset-4">
                  Academy
                </Link>
                <Link href="/events" className="hover:underline underline-offset-4">
                  Events
                </Link>
                <Link href="/shop" className="hover:underline underline-offset-4">
                  Shop
                </Link>
                <Link href="/contact" className="hover:underline underline-offset-4">
                  Contact
                </Link>
              </div>
            </div>

            {/* Monumental cropped bottom wordmark bleeding gently into card bottom edge */}
            <p
              aria-hidden="true"
              className="font-poster mt-12 -mb-[0.13em] max-w-full select-none overflow-hidden whitespace-nowrap text-center text-[clamp(44px,14.5vw,210px)] font-extrabold leading-[0.82] tracking-[0.02em] text-white/95"
            >
              PICKLEBALL
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[16.5px] text-[#9eb0a6]">
          <span>&copy; 2026 {BRAND.name} &middot; Kandivali East, Mumbai</span>
          <Link href="/credits" className="text-[#d3dfd8] underline underline-offset-4 hover:text-white">
            Photo credits
          </Link>
        </div>
      </div>
    </footer>
  );
}
