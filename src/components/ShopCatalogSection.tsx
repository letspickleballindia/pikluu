'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { AnimatePresence, motion } from 'motion/react';
import { INQUIRY_TYPES, SHOP_ITEMS } from '@/data/academy';
import { faArrowRight, faBagShopping, faTableTennisPaddleBall } from '@/lib/icons';
import { LPI_EASE, RevealBlock } from './MotionPrimitives';
import { SegmentedFilter } from './SegmentedFilter';
import { BookActionButton } from './BookActionButton';

const SHOP_TABS = ['All', 'Paddles', 'Balls', 'Accessories'] as const;
type ShopTab = (typeof SHOP_TABS)[number];

export function ShopCatalogSection() {
  const [tab, setTab] = useState<ShopTab>('All');

  const visible = SHOP_ITEMS.filter((item) => tab === 'All' || item.category === tab);

  return (
    <section id="catalog" className="bg-[#f3f8f3] py-20 sm:py-24">
      <div className="lpi-container">
        <RevealBlock className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-editorial text-[clamp(38px,4.8vw,58px)] font-medium leading-[1.06] text-[#111b16]">
              Test on court
              <span className="block pl-0 text-[#56635c] sm:pl-10">before you buy</span>
            </h2>
            <p className="mt-4 max-w-[50ch] text-[20.5px] leading-[1.6] text-[#4e5b54]">
              Reserve a demo paddle or restock outdoor match balls straight through Coach Sameer on
              WhatsApp.
            </p>
          </div>
          <SegmentedFilter
            options={SHOP_TABS}
            value={tab}
            onChange={setTab}
            ariaLabel="Filter pro shop equipment"
            layoutId="shop-filter"
          />
        </RevealBlock>

        <div className="relative mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.28, ease: LPI_EASE }}
                className={`flex h-full flex-col justify-between rounded-[18px] p-7 ${
                  idx % 2 === 0 ? 'bg-[#ffffff]' : 'bg-[#faf3e6]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111b16]/14 px-3 py-1 text-[15.5px] font-semibold uppercase tracking-[0.1em] text-[#2d5634]">
                      <FontAwesomeIcon
                        icon={
                          item.category === 'Accessories'
                            ? faBagShopping
                            : faTableTennisPaddleBall
                        }
                        className="text-[15px]"
                      />
                      <span>{item.category}</span>
                    </span>
                    <span className="text-[17.5px] font-medium text-[#55615b]">
                      {item.priceLabel}
                    </span>
                  </div>
                  <h3 className="font-poster mt-5 text-[32px] font-bold leading-[1.04] text-[#111b16]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-[20px] leading-[1.6] text-[#4e5b54]">{item.spec}</p>
                  <p className="mt-4 border-t border-[#111b16]/10 pt-3.5 text-[18.5px] font-medium text-[#111b16]">
                    {item.trialNote}
                  </p>
                </div>
                <div className="mt-6">
                  <BookActionButton
                    className={idx % 2 === 0 ? 'lpi-pill-forest w-full' : 'lpi-pill-mint w-full'}
                    prefill={{
                      inquiryType: INQUIRY_TYPES[3],
                      note: `Reserve / demo request: ${item.name} (${item.category})`,
                    }}
                  >
                    <span>Reserve on WhatsApp</span>
                    <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                  </BookActionButton>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
