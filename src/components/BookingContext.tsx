'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { COURTS, INQUIRY_TYPES } from '@/data/academy';

export interface BookingPrefill {
  inquiryType?: string;
  courtId?: string;
  note?: string;
}

interface BookingContextValue {
  isOpen: boolean;
  prefill: BookingPrefill;
  openBooking: (opts?: BookingPrefill) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({
    inquiryType: INQUIRY_TYPES[0],
    courtId: COURTS[0].id,
    note: '',
  });

  const openBooking = useCallback((opts?: BookingPrefill) => {
    setPrefill({
      inquiryType: opts?.inquiryType ?? INQUIRY_TYPES[0],
      courtId: opts?.courtId ?? COURTS[0].id,
      note: opts?.note ?? '',
    });
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingContext.Provider value={{ isOpen, prefill, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used inside BookingProvider');
  }
  return ctx;
}
