import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  CLUB_VALUES,
  COACHES,
  INQUIRY_TYPES,
  PHOTOS,
  STATS,
} from '@/data/academy';
import { faArrowRight, faCertificate, faStar, faUserTie } from '@/lib/icons';
import { SubpageHero } from '@/components/SubpageHero';
import { PhotoImg } from '@/components/PhotoImg';
import { BookActionButton } from '@/components/BookActionButton';
import { buildBreadcrumbSchema } from '@/data/seo';
import { JsonLd } from '@/components/JsonLd';
import {
  HoverCard,
  RevealBlock,
  RevealItem,
  RevealStagger,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'About Us — AIPA Pickleball Coaches in Kandivali East',
  description:
    'Meet Sameer Shinde, Onkar Gurav, and the 100% AIPA-certified coaching squad behind Lets Pickleball India in Kandivali East, Mumbai. 500+ players trained, 50+ events hosted.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />
      <SubpageHero
        eyebrow="About Lets Pickleball India"
        titleTop="Coaching rooted in"
        titleAccent="community play"
        lead="Led by AIPA-certified coaches in Kandivali East, we train juniors, working professionals, and competitive tour players from ages 8 to 80 on regulation Mumbai courts."
        photo={PHOTOS.sidelineBenches}
        surface="cream"
        ctaLabel="Meet coaches on court"
        ctaPrefill={{
          inquiryType: INQUIRY_TYPES[1],
          note: 'Intro coaching session inquiry from About page.',
        }}
        secondaryHref="/academy"
        secondaryLabel="Explore batches"
        facts={['AIPA Certified Team', '5+ Years Coaching', 'Kandivali East, Mumbai']}
      />

      {/* Coaches Section (White) */}
      <section className="bg-white py-20 dark:bg-[#0b1611] sm:py-24">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <RevealBlock className="lg:col-span-5">
              <h2 className="font-editorial text-[clamp(36px,4.2vw,51.5px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
                Direct on-court
                <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-8">guidance weekly</span>
              </h2>
              <p className="mt-4 text-[20.5px] leading-[1.68] text-[#4e5b54] dark:text-[#c2d0c7]">
                Every batch, clinic, and weekend mixer is overseen by our certified coordinators,
                keeping footwork, stroke consistency, and doubles tactics structured.
              </p>
              <div className="lpi-zoom-frame mt-7 aspect-[4/3] overflow-hidden rounded-[20px] bg-[#edf3eb]">
                <PhotoImg photo={PHOTOS.doublesMatch} className="h-full w-full object-cover" />
              </div>
            </RevealBlock>

            <RevealStagger className="grid grid-cols-1 gap-5 lg:col-span-7">
              {COACHES.map((coach, idx) => (
                <RevealItem key={coach.name}>
                  <HoverCard>
                    <article
                      className={`rounded-[20px] p-7 sm:p-8 ${
                        idx === 0
                          ? 'bg-[#f3f8f3] dark:bg-[#13261d]'
                          : 'bg-[#faf3e6] dark:bg-[#231b15]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="inline-flex flex-wrap items-center gap-2 text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                            <FontAwesomeIcon icon={faUserTie} className="text-[12.5px]" />
                            <span>{coach.role}</span>
                            <FontAwesomeIcon icon={faCertificate} className="text-[12.5px]" />
                          </p>
                          <h3 className="font-poster mt-2 text-[39px] font-bold leading-[1.0] text-[#111b16] dark:text-[#eef4ee]">
                            {coach.name}
                          </h3>
                        </div>
                        <BookActionButton
                          className="lpi-pill-forest min-h-[42px] px-5 text-[18.5px]"
                          prefill={{
                            inquiryType: INQUIRY_TYPES[1],
                            note: `Requesting coaching session with ${coach.name}`,
                          }}
                        >
                          <span>Book with {coach.name.split(' ')[0]}</span>
                          <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                        </BookActionButton>
                      </div>

                      <p className="mt-4 text-[20px] leading-[1.65] text-[#4e5b54] dark:text-[#c2d0c7]">{coach.bio}</p>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-[#111b16]/10 pt-4 dark:border-white/12">
                        {coach.specialties.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-full bg-white px-3.5 py-1 text-[16.5px] font-medium text-[#111b16] dark:bg-[#1c382a] dark:text-[#e8f0ea]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </article>
                  </HoverCard>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>

      {/* Deep Court Forest Stats Strip */}
      <section className="bg-[#0f2119] py-16 text-white dark:bg-[#07100c] sm:py-20">
        <div className="lpi-container">
          <RevealStagger className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {STATS.map((stat) => {
              const hasStar = stat.value.includes('★');
              const displayValue = hasStar ? stat.value.replace(/\s*★\s*/g, '') : stat.value;
              return (
                <RevealItem key={stat.label} className="border-l border-[#d0f2bb]/40 pl-4">
                  <p className="font-num font-poster inline-flex items-center gap-2 text-[43.5px] font-bold leading-[1.0] text-[#d0f2bb]">
                    <span>{displayValue}</span>
                    {hasStar ? (
                      <FontAwesomeIcon icon={faStar} className="text-[18px] text-[#d0f2bb]" />
                    ) : null}
                  </p>
                  <p className="mt-2 text-[18.5px] leading-[1.45] text-[#c7d3cc]">{stat.label}</p>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* Values Grid + Canopy Photo (Sage Chalk) */}
      <section className="bg-[#f3f8f3] py-20 dark:bg-[#102019] sm:py-24">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <RevealBlock>
                <h2 className="font-editorial text-[clamp(36px,4.2vw,51.5px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
                  Four standards
                  <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-8">we play by daily</span>
                </h2>
              </RevealBlock>

              <RevealStagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CLUB_VALUES.map((val, idx) => (
                  <RevealItem key={val.title} className="h-full">
                    <div
                      className={`h-full rounded-[16px] p-6 ${
                        idx % 2 === 0
                          ? 'bg-white dark:bg-[#13261d]'
                          : 'bg-[#ecfbe8] dark:bg-[#183326]'
                      }`}
                    >
                      <p className="text-[16.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                        0{idx + 1}
                      </p>
                      <h3 className="font-poster mt-2.5 text-[30px] font-bold text-[#111b16] dark:text-[#eef4ee]">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-[19.5px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">{val.rule}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>

            <RevealBlock delay={0.1} className="lg:col-span-5">
              <div className="lpi-zoom-frame aspect-[4/3] overflow-hidden rounded-[22px] bg-[#dfe9dc]">
                <PhotoImg photo={PHOTOS.coveredCanopy} className="h-full w-full object-cover" />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
