import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  BRAND,
  COACHING_FORMATS,
  COURTS,
  INQUIRY_TYPES,
  PHOTOS,
} from '@/data/academy';
import { faArrowRight, faCircleCheck, faLocationDot } from '@/lib/icons';
import { SubpageHero } from '@/components/SubpageHero';
import { AcademyBatchesSection } from '@/components/AcademyBatchesSection';
import { PhotoImg } from '@/components/PhotoImg';
import { BookActionButton } from '@/components/BookActionButton';
import { ACADEMY_FAQS, buildAcademySchema } from '@/data/seo';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import {
  HoverCard,
  RevealBlock,
  RevealItem,
  RevealStagger,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Pickleball Coaching Batches & Academy — Kandivali East, Mumbai',
  description:
    'Junior U12 to Pro 4.5+ pickleball coaching batches, private 1-on-1 training, 10–12 session packages, and skill evaluations at R&K Thakur Complex and Pick-A-Net, Kandivali East.',
  alternates: { canonical: '/academy' },
};

const STEPS = [
  {
    num: '01',
    title: 'Baseline Assessment',
    detail: 'Quick rally check to place you with players at the right pace, grip, and consistency.',
  },
  {
    num: '02',
    title: 'Focused Drill Blocks',
    detail: 'Repetitive serve, return, third-shot drop, and transition-zone reset progressions.',
  },
  {
    num: '03',
    title: 'Match Pressure & Review',
    detail: 'Guided doubles points and video stroke notes for competitive brackets.',
  },
];

export default function AcademyPage() {
  return (
    <>
      <JsonLd data={buildAcademySchema()} />
      <SubpageHero
        eyebrow="Coaching Academy"
        titleTop="Structured batches"
        titleAccent="for every skill tier"
        lead="Monday to Saturday morning and evening cohorts led by AIPA-certified coaches. Small groups, loaner paddles included, and clear progression from 2.0 to 4.5+."
        photo={PHOTOS.coveredTraining}
        surface="white"
        ctaLabel="Book a coaching batch"
        ctaPrefill={{ inquiryType: INQUIRY_TYPES[1] }}
        secondaryHref="/contact"
        secondaryLabel="Check branch map"
        facts={[`Morning ${BRAND.morningBatches}`, `Evening ${BRAND.eveningBatches}`]}
      />

      {/* Interactive segmented filter batches */}
      <AcademyBatchesSection />

      {/* Coaching Formats + 3-step Method (Warm Cream Rally band) */}
      <section className="bg-[#faf3e6] py-20 dark:bg-[#181511] sm:py-24">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <RevealBlock>
                <h2 className="font-editorial text-[clamp(36px,4.2vw,51.5px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
                  Group cohorts, private
                  <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-8">duos &amp; evaluations</span>
                </h2>
              </RevealBlock>

              <RevealStagger className="mt-8 space-y-4">
                {COACHING_FORMATS.map((fmt, idx) => (
                  <RevealItem key={fmt.name}>
                    <div
                      className={`rounded-[16px] p-6 ${
                        idx === 1
                          ? 'bg-[#0f2119] text-white dark:border dark:border-[#d0f2bb]/18 dark:bg-[#07100c]'
                          : 'bg-white text-[#111b16] dark:bg-[#231b15] dark:text-[#f5ebe0]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-poster text-[30px] font-bold leading-[1.02]">
                          {fmt.name}
                        </h3>
                        <span
                          className={`rounded-full px-3 py-1 text-[15.5px] font-semibold uppercase tracking-[0.1em] ${
                            idx === 1
                              ? 'bg-[#d0f2bb] text-[#0f2119]'
                              : 'bg-[#ecfbe8] text-[#2d5634] dark:bg-[#1e3a2b] dark:text-[#d0f2bb]'
                          }`}
                        >
                          {fmt.tag}
                        </span>
                      </div>
                      <p
                        className={`mt-2.5 text-[20px] leading-[1.6] ${
                          idx === 1 ? 'text-[#c7d3cc]' : 'text-[#4e5b54] dark:text-[#d6c8bc]'
                        }`}
                      >
                        {fmt.detail}
                      </p>
                    </div>
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>

            <RevealBlock delay={0.1} className="space-y-4 lg:col-span-5">
              <div className="lpi-zoom-frame aspect-[4/3] overflow-hidden rounded-[20px] bg-[#efe3cf]">
                <PhotoImg photo={PHOTOS.hardcourtLines} className="h-full w-full object-cover" />
              </div>
              <div className="rounded-[18px] bg-[#efe3cf] p-6 dark:bg-[#231b15]">
                <p className="text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#713a2a] dark:text-[#e8b896]">
                  3-Step Method
                </p>
                <div className="mt-4 space-y-4">
                  {STEPS.map((s) => (
                    <div key={s.num} className="flex items-start gap-3.5">
                      <span className="font-poster pt-0.5 text-[23px] font-bold leading-none text-[#713a2a] dark:text-[#e8b896]">
                        {s.num}
                      </span>
                      <div>
                        <p className="text-[20px] font-semibold text-[#111b16] dark:text-[#f5ebe0]">{s.title}</p>
                        <p className="mt-0.5 text-[18.5px] leading-[1.55] text-[#5c4c44] dark:text-[#d6c8bc]">
                          {s.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Two Training Venues (White) */}
      <section className="bg-white py-20 dark:bg-[#0b1611] sm:py-24">
        <div className="lpi-container">
          <RevealBlock>
            <h2 className="font-editorial text-[clamp(36px,4.2vw,51.5px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
              Pick your
              <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-8">Kandivali East branch</span>
            </h2>
          </RevealBlock>

          <RevealStagger className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {COURTS.map((court, idx) => (
              <RevealItem key={court.id} className="h-full">
                <HoverCard className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-[22px] bg-[#f3f8f3] dark:bg-[#13261d]">
                    <div className="lpi-zoom-frame aspect-[16/10] w-full bg-[#dfe9dc]">
                      <PhotoImg
                        photo={idx === 0 ? PHOTOS.panoramicCourt : PHOTOS.coveredCanopy}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <span className="inline-flex items-center rounded-full bg-[#d0f2bb] px-3 py-1 text-[15.5px] font-semibold uppercase tracking-[0.1em] text-[#0f2119]">
                          {court.badge}
                        </span>
                        <h3 className="font-poster mt-4 text-[34.5px] font-bold text-[#111b16] dark:text-[#eef4ee]">
                          {court.name}
                        </h3>
                        <p className="mt-2 flex items-start gap-2 text-[19.5px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">
                          <FontAwesomeIcon
                            icon={faLocationDot}
                            className="mt-1 shrink-0 text-[18px] text-[#2d5634] dark:text-[#a8e28c]"
                          />
                          <span>{court.address}</span>
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-[#111b16]/10 pt-4 text-[18.5px] text-[#3f4d46] dark:border-white/12 dark:text-[#c2d0c7]">
                          {court.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <FontAwesomeIcon
                                icon={faCircleCheck}
                                className="mt-0.5 shrink-0 text-[17.5px] text-[#2d5634] dark:text-[#a8e28c]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6">
                        <BookActionButton
                          className="lpi-pill-forest"
                          prefill={{
                            inquiryType: INQUIRY_TYPES[1],
                            courtId: court.id,
                          }}
                        >
                          <span>Book coaching here</span>
                          <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                        </BookActionButton>
                      </div>
                    </div>
                  </article>
                </HoverCard>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <FaqSection
        eyebrow="Coaching & Batch FAQ"
        headingTop="Training schedule"
        headingAccent="& batch details"
        items={ACADEMY_FAQS}
        surface="cream"
      />
    </>
  );
}
