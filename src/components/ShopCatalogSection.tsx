'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { AnimatePresence, motion } from 'motion/react';
import { INQUIRY_TYPES } from '@/data/academy';
import {
  formatInr,
  PARTNER_YOIDEN,
  YOIDEN_PRODUCTS,
  type ProductCategory,
  type YoidenProduct,
} from '@/data/products';
import { faArrowRight, faGift, faWhatsapp } from '@/lib/icons';
import { LPI_EASE, RevealBlock } from './MotionPrimitives';
import { SegmentedFilter } from './SegmentedFilter';
import { BookActionButton } from './BookActionButton';

const SHOP_TABS = ['All', 'Paddles', 'Balls'] as const;
type ShopTab = (typeof SHOP_TABS)[number];

const SPEC_PILLS_BY_ID: Record<string, readonly string[]> = {
  'yoiden-pro-x1-16mm': ['16 mm', 'Raw Carbon'],
  'yoiden-one-16mm': ['16 mm', 'Beginner'],
  'yoiden-outdoor-pickleballs-pack-of-3': ['40-Hole', 'Outdoor'],
};

function getSpecPills(product: YoidenProduct): readonly string[] {
  const mapped = SPEC_PILLS_BY_ID[product.id];
  if (mapped) return mapped;
  return [product.category, product.tierLabel];
}

function getHoverSrcSet(product: YoidenProduct): string {
  return `${product.hoverImage.src600} 600w, ${product.hoverImage.src1000} 1000w`;
}

function matchesTab(category: ProductCategory, tab: ShopTab): boolean {
  return tab === 'All' || category === tab;
}

export function ShopCatalogSection() {
  const [tab, setTab] = useState<ShopTab>('All');
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  }, []);

  const visible = YOIDEN_PRODUCTS.filter((product) => matchesTab(product.category, tab));

  return (
    <section id="catalog" className="bg-[#f3f8f3] py-20 sm:py-24 dark:bg-[#102019]">
      <div className="lpi-container">
        <RevealBlock className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-editorial text-[clamp(38px,4.8vw,58px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
              Yoiden pro gear
              <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-10">
                ready on court
              </span>
            </h2>
            <p className="mt-4 max-w-[54ch] text-[20px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">
              Compare 16mm paddles and 40-hole outdoor balls, then inquire directly on WhatsApp for
              demo slots or pickup at either Kandivali East branch.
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

        {/* Official Yoiden partner ribbon */}
        <RevealBlock
          delay={0.06}
          className="mt-8 flex flex-col items-start gap-4 rounded-[18px] border border-[#111b16]/8 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-[#13261d]"
        >
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex shrink-0 items-center rounded-[12px] border border-[#111b16]/8 bg-white px-4 py-2">
              <img
                src={PARTNER_YOIDEN.logoSrc}
                width={480}
                height={160}
                alt={PARTNER_YOIDEN.logoAlt}
                loading="eager"
                decoding="async"
                className="h-8 w-auto object-contain sm:h-9"
              />
            </div>
            <p className="text-[17.5px] font-medium leading-[1.45] text-[#111b16] dark:text-[#eef4ee]">
              Official Equipment Partner
              <span className="mx-2 text-[#56635c] dark:text-[#9cb1a5]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#2d5634] dark:text-[#a8e28c]">
                WhatsApp Inquiry &amp; On-Court Pickup Only
              </span>
            </p>
          </div>
          <span className="font-num text-[15.5px] font-medium text-[#56635c] dark:text-[#b8c7be]">
            {visible.length} {visible.length === 1 ? 'item' : 'items'} shown
          </span>
        </RevealBlock>

        {/* Product catalog grid */}
        <div className="relative mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((product) => {
              const isStudioLight = product.heroImage.backdrop === 'studio-light';
              const specPills = getSpecPills(product);

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: LPI_EASE }}
                  className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#111b16]/8 bg-white transition-colors duration-200 dark:border-white/10 dark:bg-[#13261d]"
                >
                  {/* Clickable product showcase + pricing area */}
                  <Link
                    href={`/shop/${product.slug}`}
                    className="group flex flex-1 flex-col p-4 pb-0 focus-visible:outline-2 focus-visible:-outline-offset-2 sm:p-5 sm:pb-0"
                  >
                    {/* Studio Image Frame */}
                    <div
                      className={`relative aspect-square w-full overflow-hidden rounded-[16px] ${
                        isStudioLight
                          ? 'bg-[#f2f5f2] dark:bg-[#ecefe9] dark:ring-1 dark:ring-white/10'
                          : 'bg-[#0e1e2e]'
                      }`}
                    >
                      <img
                        src={product.heroImage.src600}
                        sizes="(max-width: 639px) calc(100vw - 64px), (max-width: 1023px) calc(50vw - 64px), 400px"
                        width={600}
                        height={600}
                        alt={product.heroImage.alt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:[@media(hover:hover)]:group-hover:scale-[1.03]"
                      />

                      {/* Desktop-only cross-fade alternate image (not downloaded on touch mobile!) */}
                      {canHover ? (
                        <img
                          src={product.hoverImage.src600}
                          srcSet={getHoverSrcSet(product)}
                          sizes="400px"
                          width={600}
                          height={600}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-[opacity,transform] duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:opacity-100 motion-safe:[@media(hover:hover)]:group-hover:scale-[1.03]"
                        />
                      ) : null}

                      {/* Clean top badges */}
                      <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
                        <span className="font-num inline-flex items-center rounded-full border border-[#d0f2bb]/25 bg-[#0f2119] px-3 py-1 text-[15.5px] font-semibold leading-tight text-[#d0f2bb]">
                          {product.discountPercent}% OFF
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 text-[15.5px] font-medium leading-tight backdrop-blur-sm ${
                            isStudioLight
                              ? 'border-[#111b16]/10 bg-white/92 text-[#111b16]'
                              : 'border-white/18 bg-[#0f2119]/85 text-[#eef4ee]'
                          }`}
                        >
                          {product.badge}
                        </span>
                      </div>
                    </div>

                    {/* Editorial Card Body */}
                    <div className="flex flex-1 flex-col pt-5">
                      <p className="text-[15.5px] font-medium tracking-[0.02em] text-[#2d5634] dark:text-[#a8e28c]">
                        {product.brand} · {product.tierLabel}
                      </p>

                      <h3 className="font-editorial mt-1.5 text-[23px] font-semibold leading-[1.2] text-[#111b16] transition-colors duration-200 group-hover:text-[#2d5634] dark:text-[#eef4ee] dark:group-hover:text-[#d0f2bb]">
                        {product.shortName}
                      </h3>

                      <p className="mt-2 text-[18px] leading-[1.48] text-[#4e5b54] dark:text-[#c2d0c7]">
                        {product.tagline}
                      </p>

                      {/* HTML spec pills */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {specPills.map((spec) => (
                          <span
                            key={spec}
                            className="inline-flex items-center rounded-full border border-[#111b16]/12 bg-[#f3f8f3] px-3 py-1 text-[15.5px] font-medium leading-tight text-[#111b16] dark:border-white/14 dark:bg-[#193326] dark:text-[#e6efe8]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>

                      {/* Complimentary freebie chip */}
                      {product.includedFreebies.length > 0 ? (
                        <div className="mt-3">
                          <span className="inline-flex items-center gap-2 rounded-full border border-[#2d5634]/18 bg-[#ecfbe8] px-3.5 py-1.5 text-[15.5px] font-semibold leading-tight text-[#1d4633] dark:border-[#d0f2bb]/24 dark:bg-[#152d22] dark:text-[#d0f2bb]">
                            <FontAwesomeIcon
                              icon={faGift}
                              aria-hidden="true"
                              className="shrink-0 text-[14px]"
                            />
                            <span>FREE Sling Pack + Neoprene Sleeve</span>
                          </span>
                        </div>
                      ) : null}

                      {/* Pricing row anchored to card baseline */}
                      <div className="mt-auto pt-5">
                        <div className="font-num flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-t border-[#111b16]/10 pt-4 tabular-nums dark:border-white/12">
                          <span className="text-[26px] font-bold leading-none text-[#111b16] dark:text-[#eef4ee]">
                            {formatInr(product.priceInr)}
                          </span>
                          <span className="text-[17.5px] leading-none text-[#56635c] line-through dark:text-[#9cb1a5]">
                            {formatInr(product.mrpInr)}
                          </span>
                          <span className="text-[16px] font-semibold leading-none text-[#2d5634] dark:text-[#a8e28c]">
                            Save {formatInr(product.savingsInr)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Dedicated sibling CTAs (never nested interactive elements) */}
                  <div className="flex flex-col gap-2.5 p-4 pt-5 sm:p-5 sm:pt-5">
                    <Link href={`/shop/${product.slug}`} className="lpi-pill-forest w-full">
                      <span>View details</span>
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        aria-hidden="true"
                        className="text-[14px]"
                      />
                    </Link>
                    <BookActionButton
                      className="lpi-pill-outline w-full"
                      prefill={{
                        inquiryType: INQUIRY_TYPES[3],
                        note: product.whatsappInquiryNote,
                      }}
                    >
                      <FontAwesomeIcon
                        icon={faWhatsapp}
                        aria-hidden="true"
                        className="text-[17px]"
                      />
                      <span>Inquire on WhatsApp</span>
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
