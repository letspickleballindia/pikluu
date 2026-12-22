'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { AnimatePresence, motion } from 'motion/react';
import { EVENTS_LIST, INQUIRY_TYPES } from '@/data/academy';
import { faArrowUpRightFromSquare, faCalendarDays } from '@/lib/icons';
import { LPI_EASE, RevealBlock } from './MotionPrimitives';
import { SegmentedFilter } from './SegmentedFilter';
import { BookActionButton } from './BookActionButton';

const EVENT_TABS = ['All', 'Tournaments & Mixers', 'Corporate & Clinics'] as const;
type EventTab = (typeof EVENT_TABS)[number];

const TILE_BG = [
  'bg-[#efe3cf] dark:bg-[#231b15]',
  'bg-[#ecfbe8] dark:bg-[#152d22]',
  'bg-[#ffffff] dark:bg-[#12261d]',
  'bg-[#5a2520] text-white',
  'bg-[#e3ece1] dark:bg-[#1a3326]',
];

export function EventsShowcaseSection() {
  const [tab, setTab] = useState<EventTab>('All');

  const visible = EVENTS_LIST.filter((ev) => {
    if (tab === 'All') return true;
    if (tab === 'Tournaments & Mixers') {
      return ev.id === 'mumbai-open' || ev.id === 'friday-mixers' || ev.id === 'junior-cups';
    }
    return ev.id === 'weekend-clinics' || ev.id === 'corporate-offsites';
  });

  return (
    <section id="calendar" className="bg-[#ffffff] py-20 sm:py-24 dark:bg-[#0b1611]">
      <div className="lpi-container">
        <RevealBlock className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-editorial text-[clamp(38px,4.8vw,58px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
              Calendar &amp;
              <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-10">event formats</span>
            </h2>
            <p className="mt-4 max-w-[50ch] text-[20.5px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">
              Competitive DUPR brackets, weekly social open play, or turnkey corporate offsites
              hosted across Kandivali and Western Mumbai.
            </p>
          </div>
          <SegmentedFilter
            options={EVENT_TABS}
            value={tab}
            onChange={setTab}
            ariaLabel="Filter academy events"
            layoutId="events-filter"
          />
        </RevealBlock>

        <div className="relative mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((ev, idx) => {
              const bg = TILE_BG[idx % TILE_BG.length];
              const isDark = bg.includes('#5a2520');
              return (
                <motion.article
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.28, ease: LPI_EASE }}
                  className={`flex h-full flex-col justify-between rounded-[6px] p-7 ${bg} ${
                    isDark
                      ? 'text-white'
                      : 'border border-[#111b16]/8 text-[#111b16] dark:border-white/10 dark:text-[#eef4ee]'
                  }`}
                >
                  <div>
                    <p
                      className={`inline-flex items-center gap-2 text-[15.5px] font-semibold uppercase tracking-[0.14em] ${
                        isDark ? 'text-[#f3dfc4]' : 'text-[#2d5634] dark:text-[#a8e28c]'
                      }`}
                    >
                      <FontAwesomeIcon icon={faCalendarDays} className="shrink-0 text-[12.5px]" />
                      <span>{ev.cadence}</span>
                    </p>
                    <h3 className="font-poster mt-4 text-[34.5px] font-bold leading-[1.02]">
                      {ev.title}
                    </h3>
                    <p
                      className={`mt-3 text-[20px] leading-[1.6] ${
                        isDark ? 'text-[#f3e6e2]' : 'text-[#4e5b54] dark:text-[#c8d5cd]'
                      }`}
                    >
                      {ev.detail}
                    </p>
                  </div>

                  <div className="mt-8 pt-2">
                    <BookActionButton
                      className={isDark ? 'lpi-pill-cream' : 'lpi-pill-outline'}
                      prefill={{
                        inquiryType: INQUIRY_TYPES[2],
                        note: `Inquiry regarding: ${ev.title} (${ev.cadence})`,
                      }}
                    >
                      <span>Inquire on WhatsApp</span>
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[12.5px]" />
                    </BookActionButton>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
