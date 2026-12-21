'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@/lib/icons';
import type { PhotoSpec } from '@/data/academy';
import { BookActionButton } from './BookActionButton';
import type { BookingPrefill } from './BookingContext';
import { LPI_EASE } from './MotionPrimitives';

interface SubpageHeroProps {
  eyebrow: string;
  titleTop: string;
  titleAccent: string;
  lead: string;
  photo: PhotoSpec;
  surface?: 'cream' | 'sage' | 'white';
  ctaLabel?: string;
  ctaPrefill?: BookingPrefill;
  secondaryHref?: string;
  secondaryLabel?: string;
  facts?: readonly string[];
}

export function SubpageHero({
  eyebrow,
  titleTop,
  titleAccent,
  lead,
  photo,
  surface = 'cream',
  ctaLabel = 'Book a session',
  ctaPrefill,
  secondaryHref,
  secondaryLabel,
  facts,
}: SubpageHeroProps) {
  const bgClass =
    surface === 'sage'
      ? 'bg-[#f3f8f3]'
      : surface === 'white'
        ? 'bg-[#ffffff]'
        : 'bg-[#faf3e6]';

  return (
    <section className={`${bgClass} pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24`}>
      <div className="lpi-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: LPI_EASE }}
              className="inline-flex items-center rounded-full border border-[#111b16]/18 px-3.5 py-1 text-[15.5px] font-medium uppercase tracking-[0.14em] text-[#2d5634]"
            >
              {eyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: LPI_EASE }}
              className="font-editorial mt-5 text-[clamp(42.5px,5.7vw,71.5px)] font-medium leading-[1.03] text-[#111b16]"
            >
              {titleTop}{' '}
              <span className="block pl-0 text-[#56635c] sm:pl-8">{titleAccent}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: LPI_EASE }}
              className="mt-6 max-w-[50ch] text-[22px] leading-[1.65] text-[#4e5b54]"
            >
              {lead}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.16, ease: LPI_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <BookActionButton className="lpi-pill-forest" prefill={ctaPrefill}>
                <span>{ctaLabel}</span>
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" className="text-[14px]" />
              </BookActionButton>
              {secondaryHref && secondaryLabel ? (
                <Link href={secondaryHref} className="lpi-pill-outline">
                  {secondaryLabel}
                </Link>
              ) : null}
            </motion.div>
            {facts && facts.length > 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.44, delay: 0.2, ease: LPI_EASE }}
                className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#111b16]/12 pt-5 text-[18px] font-medium text-[#2d5634]"
              >
                {facts.map((fact) => (
                  <span key={fact}>{fact}</span>
                ))}
              </motion.div>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.52, delay: 0.08, ease: LPI_EASE }}
              className="lpi-zoom-frame aspect-[4/3] overflow-hidden rounded-[22px] bg-[#e6eee7]"
            >
              <img
                src={photo.webpSrc ?? photo.src}
                srcSet={photo.webpSrcSet ?? photo.srcSet}
                sizes="(max-width: 1023px) 100vw, 600px"
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="h-full w-full object-cover"
                style={{ objectPosition: photo.pos ?? '50% 50%' }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
