'use client';

import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'motion/react';
import { useBooking, type BookingPrefill } from './BookingContext';
import { LPI_EASE } from './MotionPrimitives';

interface BookActionButtonProps {
  className?: string;
  style?: CSSProperties;
  prefill?: BookingPrefill;
  children: ReactNode;
}

export function BookActionButton({
  className = 'lpi-pill-forest',
  style,
  prefill,
  children,
}: BookActionButtonProps) {
  const { openBooking } = useBooking();

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, ease: LPI_EASE }}
      className={`${className} transition-[background-color,border-color,color]`}
      style={style}
      onClick={() => openBooking(prefill)}
    >
      {children}
    </motion.button>
  );
}
