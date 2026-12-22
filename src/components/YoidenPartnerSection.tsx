import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { INQUIRY_TYPES } from '@/data/academy';
import { PARTNER_YOIDEN, YOIDEN_PRODUCTS, formatInr } from '@/data/products';
import { faArrowRight, faCircleCheck, faHandshake } from '@/lib/icons';
import { BookActionButton } from './BookActionButton';
import {
  HoverCard,
  RevealBlock,
  RevealItem,
  RevealStagger,
} from './MotionPrimitives';

export function YoidenPartnerSection() {
  return (
    <section
      id="official-partner"
      aria-labelledby="yoiden-partner-heading"
      className="bg-[#faf3e6] py-20 dark:bg-[#181511] sm:py-24"
    >
      <div className="lpi-container">
        {/* Top editorial split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <RevealBlock className="min-w-0 lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#713a2a] dark:text-[#e8b896]">
              <FontAwesomeIcon icon={faHandshake} className="text-[14px]" />
              <span>{PARTNER_YOIDEN.role}</span>
            </p>

            <h2
              id="yoiden-partner-heading"
              className="font-editorial mt-4 text-[clamp(36px,4.6vw,56px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#f5ebe0]"
            >
              Built for rallies with
              <span className="block pl-0 text-[#5c4c44] dark:text-[#d6c8bc] sm:pl-10">
                Yoiden gear.
              </span>
            </h2>

            <p className="mt-5 max-w-[58ch] text-[19.5px] leading-[1.64] text-[#5c4c44] dark:text-[#d6c8bc]">
              {PARTNER_YOIDEN.summary}
            </p>

            <ul className="mt-6 space-y-2.5">
              {PARTNER_YOIDEN.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-2.5 text-[18px] font-medium leading-[1.45] text-[#111b16] dark:text-[#f5ebe0]"
                >
                  <span className="mt-[3px] shrink-0 text-[#2d5634] dark:text-[#a8e28c]">
                    <FontAwesomeIcon icon={faCircleCheck} className="text-[16px]" />
                  </span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="lpi-pill-forest">
                <span>Explore Yoiden Pro Shop</span>
                <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
              </Link>
              <BookActionButton
                className="lpi-pill-outline"
                prefill={{
                  inquiryType: INQUIRY_TYPES[3],
                  note: 'Interested in Yoiden paddles or outdoor pickleballs for on-court demo.',
                }}
              >
                <span>Request paddle demo</span>
              </BookActionButton>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08} className="min-w-0 lg:col-span-5">
            <div className="rounded-[22px] bg-[#efe3cf] p-8 dark:bg-[#231b15] sm:p-10">
              <div className="rounded-[16px] border border-[#111b16]/6 bg-white px-6 py-5 shadow-none">
                <img
                  src={PARTNER_YOIDEN.logoSrc}
                  width={PARTNER_YOIDEN.logoWidth}
                  height={PARTNER_YOIDEN.logoHeight}
                  alt={PARTNER_YOIDEN.logoAlt}
                  className="mx-auto h-auto w-full max-w-[300px] object-contain"
                  loading="lazy"
                />
              </div>
              <p className="mt-5 text-center text-[16.5px] font-medium leading-[1.5] text-[#5c4c44] dark:text-[#d6c8bc]">
                {PARTNER_YOIDEN.tagline} · Paddles &amp; 40-Hole Match Balls · Available via
                WhatsApp Inquiry &amp; On-Court Pickup
              </p>
            </div>
          </RevealBlock>
        </div>

        {/* Compact 3-product preview strip */}
        <RevealStagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
          {YOIDEN_PRODUCTS.map((product) => {
            const backdropClass =
              product.heroImage.backdrop === 'court-dark'
                ? 'bg-[#0e1e2e]'
                : 'bg-[#f2f5f2]';

            return (
              <RevealItem key={product.id} className="h-full min-w-0">
                <HoverCard className="h-full">
                  <Link
                    href={`/shop/${product.slug}`}
                    className="group flex h-full flex-col rounded-[18px] bg-white p-4 transition-colors duration-200 hover:bg-[#fffdf9] dark:border dark:border-[#d6c8bc]/10 dark:bg-[#231b15] dark:hover:bg-[#2b211a]"
                  >
                    <div
                      className={`lpi-zoom-frame relative aspect-square w-full overflow-hidden rounded-[14px] ${backdropClass}`}
                    >
                      <img
                        src={product.heroImage.src600}
                        srcSet={`${product.heroImage.src600} 600w, ${product.heroImage.src1000} 1000w`}
                        sizes="(max-width: 639px) calc(100vw - 64px), (max-width: 1023px) 30vw, 380px"
                        width={600}
                        height={600}
                        alt={product.heroImage.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="font-num absolute left-3 top-3 rounded-full bg-[#0f2119] px-3 py-1.5 text-[13px] font-semibold leading-none tracking-[0.04em] text-[#d0f2bb]">
                        {product.discountPercent}% OFF
                      </span>
                    </div>

                    <div className="mt-4 flex flex-1 flex-col justify-between gap-3 px-1 pb-1">
                      <div>
                        <p className="text-[13.5px] font-semibold uppercase tracking-[0.1em] text-[#713a2a] dark:text-[#e8b896]">
                          {product.badge}
                        </p>
                        <h3 className="font-editorial mt-1 text-[21px] font-semibold leading-[1.24] text-[#111b16] dark:text-[#f5ebe0]">
                          {product.shortName}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2 border-t border-[#111b16]/8 pt-3 dark:border-[#f5ebe0]/10">
                        <p className="font-num flex flex-wrap items-baseline gap-x-2 gap-y-1 leading-none">
                          <span className="text-[21px] font-bold text-[#111b16] dark:text-[#eef4ee]">
                            {formatInr(product.priceInr)}
                          </span>
                          <span className="text-[15.5px] font-medium text-[#5c4c44] line-through dark:text-[#b6a69a]">
                            {formatInr(product.mrpInr)}
                          </span>
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-[15.5px] font-semibold text-[#2d5634] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#d0f2bb]">
                          <span>View details</span>
                          <FontAwesomeIcon icon={faArrowRight} className="text-[12.5px]" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </HoverCard>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
