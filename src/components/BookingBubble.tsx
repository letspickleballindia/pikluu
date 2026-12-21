'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp, faXmark } from '@/lib/icons';
import { useBooking } from './BookingContext';
import { LPI_EASE } from './MotionPrimitives';
import { WhatsAppBookingForm } from './WhatsAppBookingForm';

export function BookingBubble() {
  const { isOpen, prefill, openBooking, closeBooking } = useBooking();
  const lenis = useLenis();
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeBooking();
        bubbleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [isOpen, closeBooking, lenis]);

  return (
    <>
      <motion.button
        ref={bubbleRef}
        type="button"
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.16, ease: LPI_EASE }}
        className="lpi-bubble transition-[background-color,border-color,color]"
        aria-label="Book & Inquire — court, coaching session, or WhatsApp"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => openBooking()}
      >
        <span className="lpi-bubble__pulse" aria-hidden="true">
          <FontAwesomeIcon icon={faWhatsapp} className="text-[18px]" />
        </span>
        <span className="hidden min-[380px]:inline">Book &amp; Inquire</span>
        <span className="min-[380px]:hidden">Book</span>
      </motion.button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="booking-backdrop"
            ref={backdropRef}
            data-lenis-prevent
            className="lpi-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: LPI_EASE }}
            onClick={(e) => {
              if (e.target === backdropRef.current) {
                closeBooking();
                bubbleRef.current?.focus();
              }
            }}
          >
            <motion.div
              key="booking-dialog"
              data-lenis-prevent
              className="lpi-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="lpi-booking-title"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.26, ease: LPI_EASE }}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#111b16]/10 pb-4">
                <div>
                  <p className="text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#2d5634]">
                    Lets Pickleball India &middot; WhatsApp Only
                  </p>
                  <h2
                    id="lpi-booking-title"
                    className="font-editorial mt-1 text-[30px] font-medium leading-[1.1] text-[#111b16]"
                  >
                    Court &amp; coaching inquiry
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close booking popup"
                  className="inline-flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-full border border-[#111b16]/15 bg-[#f3f8f3] text-[#111b16] transition-colors hover:bg-[#e3eee0]"
                  onClick={() => {
                    closeBooking();
                    bubbleRef.current?.focus();
                  }}
                >
                  <FontAwesomeIcon icon={faXmark} aria-hidden="true" className="text-[16px]" />
                </button>
              </div>

              <div className="mt-5">
                <WhatsAppBookingForm
                  initialInquiryType={prefill.inquiryType}
                  initialCourtId={prefill.courtId}
                  initialNote={prefill.note}
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
