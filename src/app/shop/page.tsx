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
  title: 'Pro Shop & On-Court Pickleball Paddle Demos — Kandivali East, Mumbai',
  description:
    'Demo 16mm raw carbon control paddles, 14mm hybrid paddles, starter pairs, outdoor 40-hole match balls, and grips right at R&K Thakur Complex and Pick-A-Net in Kandivali East.',
  alternates: { canonical: '/shop' },
};

const DEMO_STEPS = [
  {
    num: '01',
    title: 'Pick your paddle on WhatsApp',
    detail: 'Tell Sameer whether you want 16mm control, 14mm all-court power, or a starter pair.',
  },
  {
    num: '02',
    title: 'Test during a real rally',
    detail: 'Try the demo paddle on court during your R&K Thakur Complex or Pick-A-Net session.',
  },
  {
    num: '03',
    title: 'Confirm & pick up on court',
    detail:
      'No online checkout or shipping wait. Collect your fitted paddle and overgrip right after play.',
  },
];

export default function ShopPage() {
  return (
    <>
      <JsonLd data={buildShopSchema()} />
      <SubpageHero
        eyebrow="Pro Shop & Paddle Demo"
        titleTop="Feel the paddle"
        titleAccent="before you buy"
        lead="Raw carbon control paddles, balanced hybrids, outdoor 40-hole tournament balls, and fresh overgrips stocked right at our Kandivali East branches."
        photo={PHOTOS.hardcourtLines}
        surface="cream"
        ctaLabel="Book a paddle demo"
        ctaPrefill={{
          inquiryType: INQUIRY_TYPES[3],
          note: 'Interested in an on-court paddle demo session.',
        }}
        secondaryHref="/academy"
        secondaryLabel="Book a coaching slot"
        facts={['On-Court Demo First', 'Direct Coach Guidance', 'Pickup at Either Branch']}
      />

      {/* Interactive segmented shop catalog */}
      <ShopCatalogSection />

      {/* 3-step Demo band (White) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <RevealBlock>
                <p className="text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#2d5634]">
                  How Demo &amp; Pickup Works
                </p>
                <h2 className="font-editorial mt-3 text-[clamp(36px,4.4vw,54px)] font-medium leading-[1.06] text-[#111b16]">
                  Zero guesswork on
                  <span className="block pl-0 text-[#56635c] sm:pl-8">weight or core</span>
                </h2>
              </RevealBlock>

              <RevealStagger className="mt-8 space-y-3.5">
                {DEMO_STEPS.map((item, idx) => (
                  <RevealItem key={item.num}>
                    <div
                      className={`rounded-[16px] p-5 ${
                        idx === 1 ? 'bg-[#ecfbe8]' : 'bg-[#faf3e6]'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span className="font-poster text-[30px] font-bold leading-none text-[#2d5634]">
                          {item.num}
                        </span>
                        <div>
                          <h3 className="font-editorial text-[21.5px] font-semibold text-[#111b16]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-[19.5px] leading-[1.58] text-[#4e5b54]">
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
                    note: 'I want to demo a paddle at my next session.',
                  }}
                >
                  <span>Reserve a demo paddle</span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                </BookActionButton>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="lpi-zoom-frame aspect-[4/3] overflow-hidden rounded-[22px] bg-[#edf3eb]">
                <PhotoImg photo={PHOTOS.spectatorLounge} className="h-full w-full object-cover" />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
