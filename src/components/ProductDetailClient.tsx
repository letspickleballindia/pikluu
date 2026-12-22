'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { COURTS, INQUIRY_TYPES } from '@/data/academy';
import {
  formatInr,
  PARTNER_YOIDEN,
  type ProductGalleryImage,
  type YoidenProduct,
} from '@/data/products';
import {
  faArrowLeft,
  faArrowRight,
  faCheck,
  faChevronLeft,
  faChevronRight,
  faCircleCheck,
  faGift,
  faLocationDot,
  faShieldHalved,
  faTableTennisPaddleBall,
  faWhatsapp,
} from '@/lib/icons';
import { BookActionButton } from './BookActionButton';
import { LPI_EASE, RevealBlock } from './MotionPrimitives';

interface ProductDetailClientProps {
  product: YoidenProduct;
  related: readonly YoidenProduct[];
}

function getBackdropClass(backdrop: ProductGalleryImage['backdrop']): string {
  return backdrop === 'court-dark' ? 'bg-[#0e1e2e]' : 'bg-[#f2f5f2]';
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const gallery = product.gallery;
  const totalSlides = gallery.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 0;
    }
  }, [product.slug]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(clamped);

      const container = carouselRef.current;
      if (container && container.clientWidth > 0) {
        container.scrollTo({
          left: clamped * container.clientWidth,
          behavior: 'smooth',
        });
      }
    },
    [totalSlides],
  );

  const handleCarouselScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const container = carouselRef.current;
      if (!container || container.clientWidth === 0) return;
      const idx = Math.round(container.scrollLeft / container.clientWidth);
      const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
      setActiveIndex((prev) => (prev === clamped ? prev : clamped));
    });
  }, [totalSlides]);

  const handleGalleryKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(activeIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(activeIndex + 1);
      }
    },
    [activeIndex, goToSlide],
  );

  const currentImage = gallery[activeIndex] ?? product.heroImage;
  const demoInquiryNote = `On-court demo request: ${product.shortName} (${formatInr(
    product.priceInr,
  )} · MRP ${formatInr(product.mrpInr)}). Please share an available coaching batch slot to try this paddle.`;

  return (
    <div className="bg-white pb-[calc(88px+env(safe-area-inset-bottom))] dark:bg-[#0b1611] lg:pb-0">
      {/* Breadcrumb & Back Bar */}
      <section className="pt-24 sm:pt-[96px]">
        <div className="lpi-container">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111b16]/10 pb-3.5 dark:border-white/10">
            <Link
              href="/shop"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#111b16]/12 bg-[#f3f8f3] px-4 text-[15.5px] font-medium text-[#0f2119] transition-colors hover:bg-[#e5f1e2] dark:border-[#d0f2bb]/20 dark:bg-[#152d22] dark:text-[#eef4ee] dark:hover:bg-[#1e3c2e]"
            >
              <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" className="text-[13px]" />
              <span>Back to Pro Shop</span>
            </Link>

            <nav aria-label="Breadcrumb" className="text-[14.5px] text-[#55615b] dark:text-[#9cb1a5]">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-[#0f2119] dark:hover:text-[#d0f2bb]"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="opacity-50">
                  /
                </li>
                <li>
                  <Link
                    href="/shop"
                    className="transition-colors hover:text-[#0f2119] dark:hover:text-[#d0f2bb]"
                  >
                    Shop
                  </Link>
                </li>
                <li aria-hidden="true" className="opacity-50">
                  /
                </li>
                <li
                  aria-current="page"
                  className="font-medium text-[#111b16] dark:text-[#eef4ee]"
                >
                  {product.shortName}
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* Main 2-Column Product Hero & Buy Box */}
      <section className="py-6 sm:py-8 lg:py-9">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left: Interactive Multi-Angle Gallery */}
            <div
              className="lg:sticky lg:top-[92px] lg:col-span-6 lg:mx-auto lg:w-full lg:max-w-[560px]"
              role="region"
              aria-roledescription="carousel"
              aria-label={`${product.shortName} product gallery`}
              tabIndex={0}
              onKeyDown={handleGalleryKeyDown}
            >
              {/* Mobile-first CSS scroll-snap carousel */}
              <div className="relative lg:hidden">
                <div
                  ref={carouselRef}
                  onScroll={handleCarouselScroll}
                  className="flex w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden rounded-[20px] border border-[#111b16]/10 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden dark:border-white/10"
                >
                  {gallery.map((img, idx) => (
                    <div
                      key={img.src1000}
                      className={`relative aspect-square w-full shrink-0 snap-center overflow-hidden ${getBackdropClass(
                        img.backdrop,
                      )}`}
                    >
                      <img
                        src={img.src600}
                        srcSet={`${img.src600} 600w, ${img.src1000} 1000w`}
                        sizes="100vw"
                        width={1000}
                        height={1000}
                        alt={img.alt}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                {/* Mobile Overlay Arrows */}
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex - 1)}
                  aria-label="Previous product image"
                  className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#111b16]/12 bg-white/88 text-[#0f2119] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" className="text-[14px]" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex + 1)}
                  aria-label="Next product image"
                  className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#111b16]/12 bg-white/88 text-[#0f2119] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" className="text-[14px]" />
                </button>

                {/* Mobile Counter Pill */}
                <div
                  aria-live="polite"
                  className="pointer-events-none absolute bottom-3.5 right-3.5 rounded-full bg-[#0f2119]/84 px-3 py-1 font-num text-[13.5px] font-semibold leading-none text-white backdrop-blur-sm"
                >
                  {activeIndex + 1} / {totalSlides}
                </div>
              </div>

              {/* Desktop Stage with Crossfade & Subtle Hover Zoom */}
              <div
                className={`relative hidden aspect-square w-full overflow-hidden rounded-[22px] border border-[#111b16]/10 lg:block dark:border-white/10 ${getBackdropClass(
                  currentImage.backdrop,
                )}`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentImage.src1000}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: LPI_EASE }}
                    className="h-full w-full"
                  >
                    <img
                      src={currentImage.src1000}
                      srcSet={`${currentImage.src600} 600w, ${currentImage.src1000} 1000w`}
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      width={1000}
                      height={1000}
                      alt={currentImage.alt}
                      loading={activeIndex === 0 ? 'eager' : 'lazy'}
                      fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.06]"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex - 1)}
                  aria-label="Previous product image"
                  className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#111b16]/12 bg-white/88 text-[#0f2119] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" className="text-[15px]" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex + 1)}
                  aria-label="Next product image"
                  className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#111b16]/12 bg-white/88 text-[#0f2119] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" className="text-[15px]" />
                </button>

                <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[13.5px] font-semibold leading-none text-[#0f2119] backdrop-blur-sm">
                  {currentImage.label}
                </div>
                <div
                  aria-live="polite"
                  className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-[#0f2119]/84 px-3.5 py-1.5 font-num text-[13.5px] font-semibold leading-none text-white backdrop-blur-sm"
                >
                  {activeIndex + 1} / {totalSlides}
                </div>
              </div>

              {/* 3 Crisp Labeled Square Thumbnails */}
              <div className="mt-3.5 grid grid-cols-3 gap-3">
                {gallery.map((img, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={img.src600}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`View image ${idx + 1}: ${img.label}`}
                      aria-pressed={isActive}
                      className="group flex cursor-pointer flex-col items-center rounded-[14px] text-center"
                    >
                      <span
                        className={`block aspect-square w-full overflow-hidden rounded-[14px] transition-[opacity,box-shadow] duration-200 ${getBackdropClass(
                          img.backdrop,
                        )} ${
                          isActive
                            ? 'opacity-100 ring-2 ring-[#2d5634] ring-offset-2 ring-offset-white dark:ring-[#d0f2bb] dark:ring-offset-[#0b1611]'
                            : 'border border-[#111b16]/10 opacity-75 group-hover:opacity-100 dark:border-white/10'
                        }`}
                      >
                        <img
                          src={img.src600}
                          sizes="(max-width: 1023px) 30vw, 180px"
                          width={600}
                          height={600}
                          alt={img.label}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span
                        className={`mt-2 text-[13.5px] font-medium leading-tight sm:text-[14.5px] ${
                          isActive
                            ? 'text-[#0f2119] dark:text-[#d0f2bb]'
                            : 'text-[#55615b] group-hover:text-[#111b16] dark:text-[#9cb1a5] dark:group-hover:text-[#eef4ee]'
                        }`}
                      >
                        {img.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Editorial Buy Box */}
            <div className="lg:col-span-6">
              {/* Brand Row */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-[8px] bg-white px-2.5 py-1 ring-1 ring-[#111b16]/10">
                  <img
                    src={PARTNER_YOIDEN.logoSrc}
                    alt={PARTNER_YOIDEN.logoAlt}
                    width={PARTNER_YOIDEN.logoWidth}
                    height={PARTNER_YOIDEN.logoHeight}
                    className="h-6 w-auto object-contain"
                  />
                </span>
                <span className="text-[13.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                  {PARTNER_YOIDEN.role}
                </span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#111b16]/14 bg-[#f3f8f3] px-3 py-1 text-[13.5px] font-semibold uppercase tracking-[0.08em] text-[#2d5634] dark:border-[#d0f2bb]/25 dark:bg-[#152d22] dark:text-[#d0f2bb]">
                  {product.badge}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#111b16]/12 bg-[#faf3e6] px-3 py-1 text-[13.5px] font-medium text-[#111b16] dark:border-white/12 dark:bg-[#231b15] dark:text-[#e6efe8]">
                  {product.category} &middot; {product.tierLabel}
                </span>
              </div>

              <h1 className="font-editorial mt-3 text-[clamp(30px,3.3vw,42px)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#111b16] dark:text-[#eef4ee]">
                {product.name}
              </h1>

              <p className="mt-2 text-[18.5px] leading-[1.48] text-[#4e5b54] dark:text-[#c2d0c7]">
                {product.tagline}
              </p>

              {/* Pricing Box */}
              <div className="mt-4 rounded-[18px] border border-[#111b16]/10 bg-[#fafdfb] px-5 py-4 dark:border-white/10 dark:bg-[#102019]">
                <div className="flex flex-wrap items-center gap-3 font-num tabular-nums">
                  <span className="text-[34px] font-bold leading-none text-[#0f2119] dark:text-[#eef4ee]">
                    {formatInr(product.priceInr)}
                  </span>
                  <span className="text-[19px] font-medium text-[#56635c] line-through dark:text-[#9cb1a5]">
                    {formatInr(product.mrpInr)}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#0f2119] px-3 py-1 text-[13.5px] font-bold tracking-[0.04em] text-[#d0f2bb] dark:bg-[#d0f2bb] dark:text-[#0f2119]">
                    {product.discountPercent}% OFF
                  </span>
                </div>
                <p className="mt-2 font-num text-[15px] font-medium text-[#2d5634] tabular-nums dark:text-[#a8e28c]">
                  Save {formatInr(product.savingsInr)} &middot; Inclusive of taxes
                </p>
              </div>

              {/* Above-the-Fold Freebies Highlight Box */}
              {product.includedFreebies.length > 0 ? (
                <div className="mt-4 rounded-[16px] border border-[#2d5634]/15 bg-[#ecfbe8] p-4 dark:border-[#d0f2bb]/20 dark:bg-[#152d22]">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2d5634] text-white dark:bg-[#d0f2bb] dark:text-[#0f2119]">
                      <FontAwesomeIcon icon={faGift} aria-hidden="true" className="text-[14px]" />
                    </span>
                    <h2 className="text-[16.5px] font-semibold leading-snug text-[#0f2119] dark:text-[#eef4ee]">
                      Included FREE with every paddle
                    </h2>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {product.includedFreebies.map((freebie) => (
                      <li key={freebie.name} className="flex items-start gap-2.5">
                        <span className="mt-1 shrink-0 text-[#2d5634] dark:text-[#d0f2bb]">
                          <FontAwesomeIcon
                            icon={faCheck}
                            aria-hidden="true"
                            className="text-[14px]"
                          />
                        </span>
                        <div>
                          <p className="text-[15.5px] font-semibold leading-snug text-[#0f2119] dark:text-[#eef4ee]">
                            {freebie.name}
                          </p>
                          <p className="mt-0.5 text-[14px] leading-[1.42] text-[#3a4b41] dark:text-[#c2d0c7]">
                            {freebie.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Primary CTAs */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <BookActionButton
                  className="lpi-pill-forest flex-1"
                  prefill={{
                    inquiryType: INQUIRY_TYPES[3],
                    note: product.whatsappInquiryNote,
                  }}
                >
                  <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-[19px]" />
                  <span>Inquire on WhatsApp</span>
                </BookActionButton>

                {product.isDemoAvailable ? (
                  <BookActionButton
                    className="lpi-pill-outline flex-1"
                    prefill={{
                      inquiryType: INQUIRY_TYPES[3],
                      note: demoInquiryNote,
                    }}
                  >
                    <FontAwesomeIcon
                      icon={faTableTennisPaddleBall}
                      aria-hidden="true"
                      className="text-[16px]"
                    />
                    <span>Book on-court demo</span>
                  </BookActionButton>
                ) : null}
              </div>

              {/* Pickup & Availability Trust Box */}
              <div className="mt-4 rounded-[16px] border border-[#111b16]/8 bg-[#faf3e6] p-4 dark:border-white/10 dark:bg-[#231b15]">
                <div className="flex items-center gap-2 text-[16.5px] font-semibold text-[#111b16] dark:text-[#eef4ee]">
                  <span className="shrink-0 text-[#2d5634] dark:text-[#a8e28c]">
                    <FontAwesomeIcon
                      icon={faCircleCheck}
                      aria-hidden="true"
                      className="text-[16px]"
                    />
                  </span>
                  <span>{product.availability} &middot; WhatsApp Inquiry Only</span>
                </div>

                <ul className="mt-3.5 space-y-2 border-t border-[#111b16]/10 pt-3.5 dark:border-white/10">
                  {COURTS.map((court) => (
                    <li
                      key={court.id}
                      className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-[#3a332d] dark:text-[#dfd5ca]"
                    >
                      <span className="mt-0.5 shrink-0 text-[#5a2520] dark:text-[#e8c6a6]">
                        <FontAwesomeIcon
                          icon={faLocationDot}
                          aria-hidden="true"
                          className="text-[14px]"
                        />
                      </span>
                      <span>
                        <strong className="font-semibold text-[#111b16] dark:text-[#eef4ee]">
                          {court.name}
                        </strong>{' '}
                        <span className="text-[#554b42] dark:text-[#c7bbb0]">
                          ({court.badge})
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3.5 text-[14.5px] leading-[1.52] text-[#4c4239] dark:text-[#d5cabd]">
                  No online payment or shipping wait &mdash; reserve on WhatsApp &amp; pick up at
                  court.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Below-the-Fold Band: Description, Highlights & Verified Specs */}
      <section className="bg-[#f3f8f3] py-16 dark:bg-[#102019] sm:py-20">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Description, Highlights & Ideal For */}
            <RevealBlock className="lg:col-span-6">
              <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#2d5634] dark:text-[#a8e28c]">
                Equipment Overview
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] text-[#111b16] dark:text-[#eef4ee]">
                Built for real court play
              </h2>
              <p className="mt-4 text-[18px] leading-[1.66] text-[#44514a] dark:text-[#c2d0c7]">
                {product.description}
              </p>

              <div className="mt-8">
                <h3 className="text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                  Key Highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[16.5px] leading-[1.52] text-[#1e2c24] dark:text-[#e1ebe4]"
                    >
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#ecfbe8] text-[#2d5634] ring-1 ring-[#2d5634]/20 dark:bg-[#173526] dark:text-[#d0f2bb] dark:ring-[#d0f2bb]/25">
                        <FontAwesomeIcon icon={faCheck} aria-hidden="true" className="text-[11px]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <h3 className="text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                  Ideal For
                </h3>
                <ul className="mt-3.5 flex flex-wrap gap-2.5">
                  {product.idealFor.map((persona) => (
                    <li
                      key={persona}
                      className="rounded-[14px] border border-[#111b16]/12 bg-white px-4 py-2.5 text-[15px] font-medium leading-[1.4] text-[#111b16] dark:border-[#d0f2bb]/18 dark:bg-[#152d22] dark:text-[#e6efe8]"
                    >
                      {persona}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>

            {/* Verified Specifications Table */}
            <RevealBlock delay={0.08} className="lg:col-span-6">
              <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#2d5634] dark:text-[#a8e28c]">
                Verified Details
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] text-[#111b16] dark:text-[#eef4ee]">
                Specifications
              </h2>

              <div className="mt-5 overflow-hidden rounded-[20px] border border-[#111b16]/10 bg-white dark:border-white/10 dark:bg-[#0d1c15]">
                <table className="w-full border-collapse text-left">
                  <tbody>
                    {product.specs.map((spec, idx) => (
                      <tr
                        key={spec.label}
                        className={`border-b border-[#111b16]/8 last:border-b-0 dark:border-white/8 ${
                          idx % 2 === 1
                            ? 'bg-[#f6faf6] dark:bg-[#13261d]'
                            : 'bg-white dark:bg-[#0d1c15]'
                        }`}
                      >
                        <th
                          scope="row"
                          className="w-[40%] px-5 py-4 align-top text-[14.5px] font-semibold leading-[1.4] text-[#55615b] dark:text-[#9cb1a5]"
                        >
                          {spec.label}
                        </th>
                        <td className="px-5 py-4 align-top text-[15.5px] font-medium leading-[1.45] text-[#111b16] dark:text-[#eef4ee]">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 flex items-center gap-2 text-[14.5px] text-[#55615b] dark:text-[#9cb1a5]">
                <span className="shrink-0 text-[#2d5634] dark:text-[#a8e28c]">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    aria-hidden="true"
                    className="text-[14px]"
                  />
                </span>
                <span>{product.pickupNote}</span>
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Related Equipment Strip */}
      {related.length > 0 ? (
        <section className="bg-white py-16 dark:bg-[#0b1611] sm:py-20">
          <div className="lpi-container">
            <RevealBlock className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#2d5634] dark:text-[#a8e28c]">
                  Official Yoiden Lineup
                </p>
                <h2 className="font-editorial mt-1.5 text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] text-[#111b16] dark:text-[#eef4ee]">
                  Related equipment
                </h2>
              </div>

              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#2d5634] transition-colors hover:text-[#0f2119] dark:text-[#d0f2bb] dark:hover:text-white"
              >
                <span>View full Pro Shop</span>
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" className="text-[13px]" />
              </Link>
            </RevealBlock>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/shop/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#111b16]/10 bg-[#fafdfb] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#2d5634]/35 dark:border-white/10 dark:bg-[#102019] dark:hover:border-[#d0f2bb]/35 sm:flex-row"
                >
                  <div
                    className={`relative aspect-square w-full shrink-0 overflow-hidden sm:w-[210px] lg:w-[235px] ${getBackdropClass(
                      item.heroImage.backdrop,
                    )}`}
                  >
                    <img
                      src={item.heroImage.src600}
                      sizes="(max-width: 639px) 100vw, 235px"
                      width={600}
                      height={600}
                      alt={item.heroImage.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#0f2119] px-2.5 py-1 font-num text-[12.5px] font-bold leading-none text-[#d0f2bb]">
                      {item.discountPercent}% OFF
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#2d5634] dark:text-[#a8e28c]">
                        {item.badge} &middot; {item.category}
                      </span>
                      <h3 className="font-editorial mt-2 text-[22px] font-semibold leading-[1.2] text-[#111b16] dark:text-[#eef4ee]">
                        {item.shortName}
                      </h3>
                      <p className="mt-2 text-[15.5px] leading-[1.5] text-[#4e5b54] dark:text-[#c2d0c7]">
                        {item.tagline}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#111b16]/10 pt-4 dark:border-white/10">
                      <div className="flex items-baseline gap-2 font-num tabular-nums">
                        <span className="text-[22px] font-bold leading-none text-[#0f2119] dark:text-[#eef4ee]">
                          {formatInr(item.priceInr)}
                        </span>
                        <span className="text-[14.5px] text-[#56635c] line-through dark:text-[#9cb1a5]">
                          {formatInr(item.mrpInr)}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2d5634] dark:text-[#d0f2bb]">
                        <span>View product</span>
                        <FontAwesomeIcon
                          icon={faArrowRight}
                          aria-hidden="true"
                          className="text-[13px] transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Mobile-Only Sticky Bottom WhatsApp Inquiry Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#111b16]/12 bg-white/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-md dark:border-white/12 dark:bg-[#0b1611]/95 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold leading-tight text-[#111b16] dark:text-[#eef4ee]">
              {product.shortName}
            </p>
            <div className="mt-1 flex items-baseline gap-2 font-num tabular-nums">
              <span className="text-[20px] font-bold leading-none text-[#0f2119] dark:text-[#eef4ee]">
                {formatInr(product.priceInr)}
              </span>
              <span className="text-[13.5px] text-[#56635c] line-through dark:text-[#9cb1a5]">
                {formatInr(product.mrpInr)}
              </span>
            </div>
          </div>

          <BookActionButton
            className="lpi-pill-forest min-h-[46px] shrink-0 px-5 text-[16px]"
            prefill={{
              inquiryType: INQUIRY_TYPES[3],
              note: product.whatsappInquiryNote,
            }}
          >
            <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" className="text-[17px]" />
            <span>Inquire</span>
          </BookActionButton>
        </div>
      </div>
    </div>
  );
}
