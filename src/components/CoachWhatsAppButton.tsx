'use client';

import { motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faWhatsapp } from '@/lib/icons';
import { openCoachWhatsApp } from '@/lib/whatsapp';
import { LPI_EASE } from './MotionPrimitives';

interface CoachWhatsAppButtonProps {
  target: 'sameer' | 'onkar';
  coachName: string;
  label?: string;
  className?: string;
}

export function CoachWhatsAppButton({
  target,
  coachName,
  label = 'Chat on WhatsApp',
  className = 'lpi-pill-forest',
}: CoachWhatsAppButtonProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, ease: LPI_EASE }}
      aria-label={`Open WhatsApp chat with Coach ${coachName}`}
      className={`${className} transition-[background-color,border-color,color]`}
      onClick={() =>
        openCoachWhatsApp(
          target,
          `Hello ${coachName.split(' ')[0]}, I would like to inquire about pickleball coaching / courts at Lets Pickleball India.`,
        )
      }
    >
      <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-[18px]" />
      <span>{label}</span>
      <FontAwesomeIcon
        icon={faArrowUpRightFromSquare}
        aria-hidden="true"
        className="text-[12.5px]"
      />
    </motion.button>
  );
}
