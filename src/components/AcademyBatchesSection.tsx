'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { AnimatePresence, motion } from 'motion/react';
import { BATCHES, INQUIRY_TYPES } from '@/data/academy';
import { faArrowRight, faClock, faSliders, faUsers } from '@/lib/icons';
import { LPI_EASE, RevealBlock } from './MotionPrimitives';
import { SegmentedFilter } from './SegmentedFilter';
import { BookActionButton } from './BookActionButton';

const BATCH_TABS = ['All', 'Youth & Beginner', 'Competitive'] as const;
type BatchTab = (typeof BATCH_TABS)[number];

export function AcademyBatchesSection() {
  const [tab, setTab] = useState<BatchTab>('All');

  const visible = BATCHES.filter((batch) => {
    if (tab === 'All') return true;
    if (tab === 'Youth & Beginner') return batch.id === 'junior' || batch.id === 'beginner';
    return batch.id === 'intermediate' || batch.id === 'advanced' || batch.id === 'pro';
  });

  return (
    <section id="batches" className="bg-[#f3f8f3] py-20 sm:py-24 dark:bg-[#102019]">
      <div className="lpi-container">
        <RevealBlock className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-[16px] font-semibold uppercase tracking-[0.14em] text-[#2d5634] dark:text-[#a8e28c]">
              <FontAwesomeIcon icon={faSliders} className="text-[12.5px]" />
              <span>Coaching Cohorts</span>
            </p>
            <h2 className="font-editorial text-[clamp(38px,4.8vw,58px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
              Five skill-matched
              <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-10">coaching batches</span>
            </h2>
            <p className="mt-4 max-w-[50ch] text-[20.5px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">
              Small coach-to-player groups from first serve to national tour preparation across
              both Kandivali East branches.
            </p>
          </div>
          <SegmentedFilter
            options={BATCH_TABS}
            value={tab}
            onChange={setTab}
            ariaLabel="Filter coaching batches"
            layoutId="academy-batch-filter"
          />
        </RevealBlock>

        <div className="relative mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((batch, idx) => (
              <motion.article
                key={batch.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.28, ease: LPI_EASE }}
                className={`flex h-full flex-col justify-between rounded-[20px] p-7 ${
                  idx % 2 === 0
                    ? 'bg-[#ffffff] dark:bg-[#13261d]'
                    : 'bg-[#ecfbe8] dark:bg-[#183326]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[16px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                      {batch.tier}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[17.5px] font-medium text-[#55615b] dark:text-[#b8c7be]">
                      <FontAwesomeIcon icon={faClock} className="text-[12.5px] text-[#2d5634] dark:text-[#a8e28c]" />
                      <span>{batch.duration}</span>
                    </span>
                  </div>
                  <h3 className="font-poster mt-4 text-[34.5px] font-bold leading-[1.0] text-[#111b16] dark:text-[#eef4ee]">
                    {batch.name}
                  </h3>
                  <p className="mt-3 text-[20px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">{batch.focus}</p>
                  <div className="mt-5 space-y-1.5 border-t border-[#111b16]/10 pt-4 text-[18.5px] text-[#4e5b54] dark:border-white/12 dark:text-[#c2d0c7]">
                    <p className="flex items-start gap-2">
                      <FontAwesomeIcon
                        icon={faUsers}
                        className="mt-1 shrink-0 text-[16px] text-[#2d5634] dark:text-[#a8e28c]"
                      />
                      <span>
                        <strong className="font-semibold text-[#111b16] dark:text-[#eef4ee]">Who joins:</strong>{' '}
                        {batch.audience}
                      </span>
                    </p>
                    <p>
                      <strong className="font-semibold text-[#111b16] dark:text-[#eef4ee]">Setup:</strong> {batch.notes}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <BookActionButton
                    className={idx % 2 === 0 ? 'lpi-pill-mint w-full' : 'lpi-pill-forest w-full'}
                    prefill={{
                      inquiryType: INQUIRY_TYPES[1],
                      note: `Interested in ${batch.name} (${batch.tier}, ${batch.duration})`,
                    }}
                  >
                    <span>Book batch</span>
                    <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                  </BookActionButton>
                </div>
              </motion.article>
            ))}

            {tab === 'All' || tab === 'Youth & Beginner' ? (
              <motion.div
                key="placement-check"
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.28, ease: LPI_EASE }}
                className="flex h-full flex-col justify-between rounded-[20px] bg-[#0f2119] p-7 text-white dark:border dark:border-[#d0f2bb]/18 dark:bg-[#07100c]"
              >
                <div>
                  <p className="text-[16px] font-semibold uppercase tracking-[0.14em] text-[#d0f2bb]">
                    Placement Check
                  </p>
                  <h3 className="font-poster mt-4 text-[34.5px] font-bold leading-[1.02] text-white">
                    Not sure of your current level?
                  </h3>
                  <p className="mt-3 text-[20px] leading-[1.6] text-[#c7d3cc]">
                    Book a short on-court evaluation with an AIPA-certified coach. We place you in
                    the exact cohort from 2.0 Beginner through 4.5+ Pro.
                  </p>
                </div>
                <div className="mt-6">
                  <BookActionButton
                    className="lpi-pill-white w-full"
                    prefill={{
                      inquiryType: INQUIRY_TYPES[1],
                      note: 'I would like a skill evaluation to find the right coaching batch.',
                    }}
                  >
                    <span>Book skill evaluation</span>
                    <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                  </BookActionButton>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
