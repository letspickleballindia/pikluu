import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { INQUIRY_TYPES, PHOTOS } from '@/data/academy';
import { faArrowRight } from '@/lib/icons';
import { SubpageHero } from '@/components/SubpageHero';
import { ShopCatalogSection } from '@/components/ShopCatalogSection';
import { PhotoImg } from '@/components/PhotoImg';
import { BookActionButton } from '@/components/BookActionButton';
import { buildShopSchema } from '@/data/seo';
import { JsonLd } from '@/components/JsonLd';
import { RevealBlock, RevealItem, RevealStagger } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Yoiden Pro Shop — Pickleball Paddles & Balls in Kandivali East, Mumbai',
  description:
    'Shop official Yoiden gear via WhatsApp inquiry at Lets Pickleball India, Kandivali East: Yoiden Pro X1 16mm (₹5,300), Yoiden One 16mm (₹2,500), and 40-Hole Outdoor Pickleballs Pack of 3 (₹499). Paddles include a free Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve. On-court pickup only.',
  alternates: { canonical: '/shop' },
};

const DEMO_STEPS = [
  {
    num: '01',
    title: 'Pick your Yoiden gear on WhatsApp',
    detail:
      'Message Coach Sameer for the Yoiden Pro X1 16mm (₹5,300), Yoiden One 16mm (₹2,500), or 40-Hole Outdoor Pickleballs Pack of 3 (₹499).',
  },
  {
    num: '02',
    title: 'Test during a real rally',
    detail:
      'Try the 16mm demo paddle during your session at R&K Thakur Complex or Pick-A-Net to feel the weight, core, and grip first.',
  },
  {
    num: '03',
    title: 'Collect your full kit on court',
    detail:
      'No online checkout or shipping wait. Pick up your paddle with the complimentary Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve right after play.',
  },
];

export default function ShopPage() {
  return (
    <>
      <JsonLd data={buildShopSchema()} />
      <SubpageHero
        eyebrow="Official Yoiden Pro Shop"
        titleTop="Feel the paddle"
        titleAccent="before you buy"
        lead="Official Yoiden Pro X1 16mm, Yoiden One 16mm, and 40-hole outdoor pickleballs stocked at our Kandivali East branches. WhatsApp inquiry and on-court pickup only."
        photo={PHOTOS.hardcourtLines}
        surface="cream"
        ctaLabel="Inquire on WhatsApp"
        ctaPrefill={{
          inquiryType: INQUIRY_TYPES[3],
          note: 'Pro Shop Inquiry: Looking for Yoiden paddle recommendations and an on-court demo slot.',
        }}
        secondaryHref="/academy"
        secondaryLabel="Book a coaching slot"
        facts={[
          'Official Yoiden Partner',
          'Free Sling Pack & Sleeve with Paddles',
          'No Online Checkout',
        ]}
      />

      {/* Interactive Yoiden pro shop catalog */}
      <ShopCatalogSection />

      {/* 3-step Demo & Pickup band (White) */}
      <section className="bg-white py-20 dark:bg-[#0b1611] sm:py-24">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <RevealBlock>
                <p className="text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#2d5634] dark:text-[#a8e28c]">
                  How Demo &amp; Pickup Works
                </p>
                <h2 className="font-editorial mt-3 text-[clamp(36px,4.4vw,54px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
                  Zero guesswork on
                  <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-8">
                    weight or core
                  </span>
                </h2>
              </RevealBlock>

              <RevealStagger className="mt-8 space-y-3.5">
                {DEMO_STEPS.map((item, idx) => (
                  <RevealItem key={item.num}>
                    <div
                      className={`rounded-[16px] p-5 ${
                        idx === 1
                          ? 'bg-[#ecfbe8] dark:bg-[#152d22]'
                          : 'bg-[#faf3e6] dark:bg-[#231b15]'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span className="font-poster text-[30px] font-bold leading-none text-[#2d5634] dark:text-[#a8e28c]">
                          {item.num}
                        </span>
                        <div>
                          <h3 className="font-editorial text-[21.5px] font-semibold text-[#111b16] dark:text-[#eef4ee]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-[19.5px] leading-[1.58] text-[#4e5b54] dark:text-[#c2d0c7]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealStagger>

              <RevealBlock delay={0.12} className="mt-8">
                <BookActionButton
                  className="lpi-pill-forest"
                  prefill={{
                    inquiryType: INQUIRY_TYPES[3],
                    note: 'Pro Shop Inquiry: I want to demo a Yoiden paddle at my next session.',
                  }}
                >
                  <span>Reserve a demo paddle</span>
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    aria-hidden="true"
                    className="text-[14px]"
                  />
                </BookActionButton>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="lpi-zoom-frame aspect-[4/3] overflow-hidden rounded-[22px] bg-[#edf3eb] dark:bg-[#172c22]">
                <PhotoImg photo={PHOTOS.spectatorLounge} className="h-full w-full object-cover" />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
