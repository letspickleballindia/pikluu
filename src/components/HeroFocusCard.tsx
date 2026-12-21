'use client';

import { motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faClock } from '@/lib/icons';
import { INQUIRY_TYPES, PHOTOS } from '@/data/academy';
import { useBooking } from './BookingContext';
import { LPI_EASE } from './MotionPrimitives';

/* Compact frosted focus card inspired directly by Rally's "THIS WEEK'S FOCUS" hero card */
export function HeroFocusCard() {
  const { openBooking } = useBooking();

  return (
    <motion.button
      type="button"
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18, ease: LPI_EASE }}
      onClick={() =>
        openBooking({
          inquiryType: INQUIRY_TYPES[0],
          note: 'Quick check for evening floodlit or covered monsoon court availability.',
        })
      }
      className="group flex w-full max-w-[460px] cursor-pointer items-center gap-4 rounded-[18px] border border-white/25 bg-[#122019]/52 p-3 pr-5 text-left text-white transition-colors hover:bg-[#122019]/68"
      style={{ backdropFilter: 'blur(14px)' }}
    >
      <div className="h-[72px] w-[78px] shrink-0 overflow-hidden rounded-[12px] bg-[#1e3127]">
        <img
          src={PHOTOS.coveredCanopy.thumbWebp ?? PHOTOS.coveredCanopy.src}
          width={78}
          height={72}
          loading="eager"
          decoding="async"
          alt={PHOTOS.coveredCanopy.alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium uppercase tracking-[0.12em] text-white/90">
          <FontAwesomeIcon icon={faClock} aria-hidden="true" className="text-[11.5px]" />
          <span>Daily &middot; 06:00–23:00</span>
        </p>
        <p className="mt-1 text-[19.5px] font-medium leading-[1.25] text-white">
          Book R&amp;K or Pick-A-Net on WhatsApp
        </p>
      </div>
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0f2119] transition-transform duration-200 group-hover:translate-x-0.5"
      >
        <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
      </span>
    </motion.button>
  );
}
