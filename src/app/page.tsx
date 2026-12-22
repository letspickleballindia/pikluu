import type { Metadata } from 'next';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  BRAND,
  COACHES,
  COURTS,
  INQUIRY_TYPES,
  PHOTOS,
} from '@/data/academy';
import { HOME_FAQS, buildHomeGraphSchema } from '@/data/seo';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faBagShopping,
  faCertificate,
  faClock,
  faLocationDot,
  faShieldHalved,
  faStar,
  faStore,
  faTrophy,
  faUsers,
} from '@/lib/icons';
import { PhotoImg } from '@/components/PhotoImg';
import { BookActionButton } from '@/components/BookActionButton';
import { HeroFocusCard } from '@/components/HeroFocusCard';
import { PickleballOrb } from '@/components/BrandMark';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { YoidenPartnerSection } from '@/components/YoidenPartnerSection';
import {
  HoverCard,
  RevealBlock,
  RevealItem,
  RevealStagger,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Lets Pickleball India — Best Pickleball Coaching & Courts in Kandivali East, Mumbai',
  description:
    'Train with 100% AIPA-certified coaches at Lets Pickleball India in Kandivali East, Mumbai. Floodlit outdoor courts at R&K Thakur Complex & covered monsoon courts at Pick-A-Net, Thakur Village.',
  alternates: { canonical: '/' },
};

const ZIGZAG_PROGRAMS = [
  {
    id: 'junior',
    title: 'JUNIOR STARS',
    ballSide: 'right' as const,
    photoSide: 'right' as const,
    photo: PHOTOS.doublesMatch,
    copy: 'A focused first step into pickleball for U12 players (ages 6–12). Built around hand-eye coordination, split-step footwork, clean volleys, and joyful fair play.',
    cta: 'Join Junior Batch',
    note: 'Interested in Junior Batch (U12 / Ages 6–12, 60 min)',
  },
  {
    id: 'beginner',
    title: 'BEGINNER & SOCIAL',
    ballSide: 'left' as const,
    photoSide: 'left' as const,
    photo: PHOTOS.coveredCanopy,
    copy: 'Welcoming first-time adults and working professionals (2.0–2.5). Learn non-volley zone rules, reliable deep serves, and guided doubles rotations. Paddles included.',
    cta: 'Join Beginner Batch',
    note: 'Interested in Beginner Batch (Rating 2.0–2.5, 60 min)',
  },
  {
    id: 'competitive',
    title: 'INTERMEDIATE & ADVANCED',
    ballSide: 'right' as const,
    photoSide: 'right' as const,
    photo: PHOTOS.panoramicCourt,
    copy: 'Structured 75 to 90 minute cohorts for club players (3.0–4.5). Master third-shot drops vs. drives, transition resets under pace, stacking, and DUPR match geometry.',
    cta: 'Explore Club Batches',
    note: 'Interested in Intermediate / Advanced Batch (Rating 3.0–4.5)',
  },
  {
    id: 'pro',
    title: 'PRO TOURNAMENT',
    ballSide: 'left' as const,
    photoSide: 'left' as const,
    photo: PHOTOS.communityTournament,
    copy: 'Intensive 120-minute prep blocks for AIPA and PWR national tour entrants (4.5+). Video stroke breakdown, rapid hands battles, and opponent pattern charting.',
    cta: 'Apply for Pro Batch',
    note: 'Interested in Pro / Tournament Batch (Rating 4.5+, 120 min)',
  },
];

const PROOF_CARDS = [
  {
    stat: '500+',
    hasStar: false,
    icon: faUsers,
    label: 'Players Trained',
    quote:
      'Juniors, working professionals, and seniors from ages 8 to 80 rotating daily across R&K Thakur Complex and Pick-A-Net.',
    photo: PHOTOS.coveredTraining,
  },
  {
    stat: '4.9',
    hasStar: true,
    icon: faStar,
    label: 'Verified Rating',
    quote:
      'Consistent praise across Mumbai for small coach-to-player groups, structured drills, and friendly evening match nights.',
    photo: PHOTOS.spectatorLounge,
  },
  {
    stat: '50+',
    hasStar: false,
    icon: faTrophy,
    label: 'Events Hosted',
    quote:
      'Friday floodlit mixers, DUPR opens, junior cups, and turnkey corporate offsites scaled cleanly from 16 to 100+ players.',
    photo: PHOTOS.sidelineBenches,
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeGraphSchema()} />
      {/* 1. HERO — Rally & Coura sunlit outdoor court cover, NO dark neon box */}
      <section className="bg-white p-0 dark:bg-[#0b1611] sm:p-2.5 lg:p-3">
        <div className="relative flex min-h-[min(90svh,780px)] flex-col justify-between overflow-hidden rounded-none bg-[#173326] text-white sm:rounded-[22px]">
          <PhotoImg
            photo={PHOTOS.heroOutdoor}
            hero
            eager
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,26,20,0.62) 0%, rgba(16,26,20,0.14) 36%, rgba(12,22,17,0.28) 62%, rgba(9,19,14,0.82) 100%)',
            }}
          />

          {/* Giant upper poster headline inspired by Rally "MOVE WITH PURPOSE" */}
          <div className="lpi-container relative z-10 pt-20 sm:pt-28 lg:pt-32" data-hero-animate>
            <h1 className="font-poster text-[clamp(52px,11.8vw,148px)] font-bold leading-[0.86] tracking-[-0.015em] text-[#fff6e9] text-center lg:text-left">
              PLAY WITH PURPOSE
            </h1>
          </div>

          {/* Bottom row: Left condensed subhead + cream pill CTA | Right frosted focus card */}
          <div className="lpi-container relative z-10 pb-16 pt-10 sm:pb-10 sm:pt-16 lg:pb-12 lg:pt-24">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[460px]">
                <p className="font-poster text-[clamp(29px,4vw,45px)] font-bold leading-[0.96] text-[#fff6e9]">
                  Train with intent.
                  <br />
                  Play in Kandivali East.
                </p>
                <p className="mt-3 text-[20px] leading-[1.55] text-white/90">
                  Mumbai&apos;s AIPA-certified pickleball academy across R&amp;K Thakur Complex and
                  Pick-A-Net covered monsoon courts.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <BookActionButton
                    className="lpi-pill-cream"
                    prefill={{ inquiryType: INQUIRY_TYPES[1] }}
                  >
                    <span>Find your program</span>
                    <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                  </BookActionButton>
                  <Link href="/academy" className="lpi-pill-outline-light min-h-[46px] px-5">
                    Explore batches
                  </Link>
                </div>
              </div>

              <HeroFocusCard />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACADEMY STORY — Coura pure white two-tone staggered editorial section */}
      <section className="bg-white py-20 dark:bg-[#0b1611] sm:py-24 lg:py-28">
        <div className="lpi-container">
          <RevealBlock className="flex justify-center">
            <h2 className="font-editorial text-[clamp(38px,5vw,62.5px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
              Where Every Match
              <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-20">Begins With Purpose</span>
            </h2>
          </RevealBlock>

          <RevealStagger className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <RevealItem className="lg:col-span-4">
              <div className="lpi-zoom-frame aspect-[4/3] overflow-hidden rounded-[20px] bg-[#edf3eb] dark:bg-[#172c22]">
                <PhotoImg
                  photo={PHOTOS.coveredTraining}
                  sizes="(max-width: 1023px) 100vw, 33vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </RevealItem>

            <RevealItem className="lg:col-span-5 lg:pt-2">
              <p className="text-[21.5px] leading-[1.7] text-[#4e5b54] dark:text-[#c2d0c7]">
                At <strong className="font-semibold text-[#111b16] dark:text-[#eef4ee]">{BRAND.name}</strong>, great
                players are built through disciplined rallies, not rushed drills. Led by{' '}
                <strong className="font-semibold text-[#111b16] dark:text-[#eef4ee]">3+ AIPA-certified coaches</strong>{' '}
                with over five years of competitive experience, we have trained{' '}
                <strong className="font-semibold text-[#111b16] dark:text-[#eef4ee]">500+ players</strong> across ages
                8 to 80 and hosted{' '}
                <strong className="font-semibold text-[#111b16] dark:text-[#eef4ee]">50+ Mumbai events</strong>.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/about" className="lpi-pill-outline">
                  <span>Meet the coaches</span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                </Link>
              </div>
            </RevealItem>

            <RevealItem className="hidden lg:col-span-3 lg:flex lg:justify-end lg:pt-24">
              <div className="lpi-zoom-frame aspect-[4/3] w-[200px] overflow-hidden rounded-[16px] bg-[#edf3eb] dark:bg-[#172c22]">
                <PhotoImg
                  photo={PHOTOS.hardcourtLines}
                  thumb
                  className="h-full w-full object-cover"
                />
              </div>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* 3. RALLY-INSPIRED WARM CREAM FLAT BENTO (#FAF3E6, sharp 4px corners, court-line SVG watermarks!) */}
      <section className="bg-[#faf3e6] py-20 dark:bg-[#181511] sm:py-24">
        <div className="lpi-container">
          <RevealBlock className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-[#efe3cf] dark:bg-[#231b15]">
                <PhotoImg
                  photo={PHOTOS.panoramicCourt}
                  sizes="(max-width: 1023px) 100vw, 28vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:px-4">
              <h2 className="font-poster text-[clamp(40.5px,5.3vw,62.5px)] font-bold leading-[0.94] text-[#3a261f] dark:text-[#f5ebe0]">
                Build your game,
                <br />
                one session at a time.
              </h2>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <p className="text-[19.5px] leading-[1.55] text-[#5c4c44] dark:text-[#d6c8bc]">
                Two Kandivali East branches built for consistent rallies in sun or monsoon.
              </p>
              <Link
                href="/contact"
                className="lpi-pill-outline mt-4 border-[#3a261f]/40 text-[#3a261f] dark:border-[#f5ebe0]/35 dark:text-[#f5ebe0]"
              >
                <span>Directions &amp; hours</span>
                <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
              </Link>
            </div>
          </RevealBlock>

          {/* 3-Column Sharp Flat Bento Grid (5 tiles) */}
          <RevealStagger className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-2">
            {/* Top-left: Sand tile + delicate court-line watermark */}
            <RevealItem className="lg:col-span-4">
              <div className="relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[4px] bg-[#efe3cf] p-7 dark:bg-[#231b15]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute -right-10 -bottom-6 h-[210px] w-[210px] text-white/55 dark:text-white/10"
                  fill="none"
                >
                  <rect x="20" y="20" width="160" height="160" stroke="currentColor" strokeWidth="3.5" />
                  <line x1="20" y1="74" x2="180" y2="74" stroke="currentColor" strokeWidth="3" />
                  <line x1="20" y1="126" x2="180" y2="126" stroke="currentColor" strokeWidth="3" />
                  <line x1="100" y1="20" x2="100" y2="74" stroke="currentColor" strokeWidth="3" />
                  <line x1="100" y1="126" x2="100" y2="180" stroke="currentColor" strokeWidth="3" />
                </svg>
                <div className="relative z-10">
                  <p className="inline-flex items-center gap-1.5 text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#713a2a] dark:text-[#e8b896]">
                    <FontAwesomeIcon icon={faLocationDot} className="text-[12.5px]" />
                    <span>Main Branch</span>
                  </p>
                  <h3 className="font-editorial mt-3 text-[30px] font-semibold leading-[1.12] text-[#3a261f] dark:text-[#f5ebe0]">
                    {COURTS[0].name}
                  </h3>
                  <p className="mt-2.5 max-w-[26ch] text-[19.5px] leading-[1.55] text-[#5c4c44] dark:text-[#d6c8bc]">
                    Regulation 20x44 ft PCI outdoor courts with anti-glare LED floodlights.
                  </p>
                </div>
                <BookActionButton
                  className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 text-[19px] font-medium text-[#3a261f] hover:underline underline-offset-4 cursor-pointer dark:text-[#f5ebe0]"
                  prefill={{ inquiryType: INQUIRY_TYPES[0], courtId: COURTS[0].id }}
                >
                  <FontAwesomeIcon icon={faLocationDot} className="text-[14px] text-[#713a2a] dark:text-[#e8b896]" />
                  <span>Thakur Complex &middot; Book court</span>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[12.5px]" />
                </BookActionButton>
              </div>
            </RevealItem>

            {/* Center tall portrait card spanning 2 rows */}
            <RevealItem className="lg:col-span-4 lg:row-span-2">
              <div className="relative h-full min-h-[380px] overflow-hidden rounded-[4px] bg-[#1e3528] lg:min-h-[520px]">
                <PhotoImg
                  photo={PHOTOS.doublesMatch}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,33,25,0.02) 45%, rgba(15,33,25,0.78) 100%)',
                  }}
                />
                <div className="relative z-10 flex h-full flex-col justify-end p-7">
                  <p className="font-editorial text-[30px] font-medium leading-[1.18] text-white">
                    A little practice.
                    <br />A stronger game.
                  </p>
                </div>
              </div>
            </RevealItem>

            {/* Top-right: Soft sage sand + delicate perforated pickleball watermark */}
            <RevealItem className="lg:col-span-4">
              <div className="relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[4px] bg-[#e3ede0] p-7 dark:bg-[#173023]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 180"
                  className="pointer-events-none absolute -right-10 bottom-0 h-[190px] w-[190px] text-white/65 dark:text-white/10"
                  fill="none"
                >
                  <circle cx="90" cy="90" r="72" stroke="currentColor" strokeWidth="4" />
                  <circle cx="64" cy="68" r="7" stroke="currentColor" strokeWidth="3" />
                  <circle cx="106" cy="62" r="7" stroke="currentColor" strokeWidth="3" />
                  <circle cx="88" cy="100" r="8" stroke="currentColor" strokeWidth="3" />
                  <circle cx="60" cy="116" r="7" stroke="currentColor" strokeWidth="3" />
                  <circle cx="122" cy="104" r="7" stroke="currentColor" strokeWidth="3" />
                </svg>
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2d5634]/40 px-3 py-1 text-[15px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:border-[#d0f2bb]/35 dark:text-[#d0f2bb]">
                    <FontAwesomeIcon icon={faShieldHalved} className="text-[12px]" />
                    <span>Monsoon Proof</span>
                  </span>
                  <h3 className="font-poster mt-4 text-[39px] font-bold leading-[0.96] text-[#173626] dark:text-[#eef4ee]">
                    All-weather play
                    <br />
                    at Pick-A-Net.
                  </h3>
                </div>
                <BookActionButton
                  className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 text-[19px] font-medium text-[#173626] hover:underline underline-offset-4 cursor-pointer dark:text-[#d0f2bb]"
                  prefill={{ inquiryType: INQUIRY_TYPES[0], courtId: COURTS[1].id }}
                >
                  <FontAwesomeIcon icon={faLocationDot} className="text-[14px] text-[#2d5634] dark:text-[#a8e28c]" />
                  <span>Thakur Village &middot; Book slot</span>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[12.5px]" />
                </BookActionButton>
              </div>
            </RevealItem>

            {/* Bottom-left: Deep court forest card */}
            <RevealItem className="lg:col-span-4">
              <div className="flex h-full min-h-[240px] flex-col justify-between rounded-[4px] bg-[#132e22] p-7 text-white">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#d0f2bb]">
                    <FontAwesomeIcon icon={faClock} className="text-[12.5px]" />
                    <span>Daily Schedule</span>
                  </p>
                  <h3 className="font-editorial mt-3 text-[27.5px] font-medium leading-[1.2]">
                    Morning &amp; floodlit evening cohorts.
                  </h3>
                </div>
                <Link
                  href="/academy"
                  className="mt-6 inline-flex w-fit items-center gap-2 text-[19px] font-medium text-white/90 hover:text-white hover:underline underline-offset-4"
                >
                  <span>06:00–23:00 &middot; View batches</span>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[12.5px]" />
                </Link>
              </div>
            </RevealItem>

            {/* Bottom-right: Deep Rally terracotta-burgundy card */}
            <RevealItem className="lg:col-span-4">
              <div className="flex h-full min-h-[240px] flex-col justify-between rounded-[4px] bg-[#5a2520] p-7 text-white">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#f3d9b8]">
                    <FontAwesomeIcon icon={faStore} className="text-[12.5px]" />
                    <span>Pro Shop &amp; Events</span>
                  </p>
                  <h3 className="font-editorial mt-3 text-[27.5px] font-medium leading-[1.2]">
                    Try carbon paddles before you buy.
                  </h3>
                </div>
                <Link
                  href="/shop"
                  className="mt-6 inline-flex w-fit items-center gap-2 text-[19px] font-medium text-[#fff2df] hover:text-white hover:underline underline-offset-4"
                >
                  <FontAwesomeIcon icon={faBagShopping} className="text-[14px]" />
                  <span>Demo on court</span>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[12.5px]" />
                </Link>
              </div>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* 4. COURA ZIG-ZAG PROGRAM ROWS (#F3F8F3 sage chalk with overlapping titles + yellow pickleball orb + mint pill CTA) */}
      <section className="bg-[#f3f8f3] py-20 dark:bg-[#102019] sm:py-24 lg:py-28">
        <div className="lpi-container">
          <RevealBlock>
            <h2 className="font-editorial text-[clamp(38px,5vw,62.5px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
              Find The Right Path
              <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-14">For Your Game</span>
            </h2>
          </RevealBlock>

          <div className="mt-16 space-y-20 lg:space-y-28">
            {ZIGZAG_PROGRAMS.map((prog) => {
              const photoOnRight = prog.photoSide === 'right';
              return (
                <RevealBlock key={prog.id}>
                  <article className="relative">
                    {/* Giant olive-forest condensed title flanked by real yellow pickleball orb */}
                    <div
                      className={`flex items-center gap-3 sm:gap-5 ${
                        photoOnRight ? 'lg:justify-end' : 'lg:justify-start'
                      }`}
                    >
                      {prog.ballSide === 'left' ? <PickleballOrb size={44} /> : null}
                      <h3 className="font-poster text-[clamp(42px,6.8vw,88px)] font-bold leading-[0.88] text-[#2d5634] dark:text-[#d0f2bb]">
                        {prog.title}
                      </h3>
                      {prog.ballSide === 'right' ? <PickleballOrb size={44} /> : null}
                    </div>

                    {/* Overlapping photo + alternating side editorial paragraph */}
                    <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:mt-1 lg:grid-cols-12 lg:gap-10">
                      {photoOnRight ? (
                        <>
                          <div className="lg:col-span-5 lg:text-right">
                            <p className="mx-auto max-w-[38ch] text-[20.5px] leading-[1.68] text-[#4e5b54] dark:text-[#c2d0c7] lg:ml-auto lg:mr-0">
                              {prog.copy}
                            </p>
                          </div>
                          <div className="relative lg:col-span-6 lg:col-start-7">
                            <div className="lpi-zoom-frame aspect-[16/10] overflow-hidden rounded-[20px] bg-[#dfe9dc]">
                              <PhotoImg photo={prog.photo} className="h-full w-full object-cover" />
                            </div>
                            <div className="absolute inset-x-0 bottom-5 flex justify-center">
                              <BookActionButton
                                className="lpi-pill-mint shadow-[0_6px_18px_rgba(15,33,25,0.16)]"
                                prefill={{ inquiryType: INQUIRY_TYPES[1], note: prog.note }}
                              >
                                <span>{prog.cta}</span>
                                <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                              </BookActionButton>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="relative lg:col-span-6">
                            <div className="lpi-zoom-frame aspect-[16/10] overflow-hidden rounded-[20px] bg-[#dfe9dc]">
                              <PhotoImg photo={prog.photo} className="h-full w-full object-cover" />
                            </div>
                            <div className="absolute inset-x-0 bottom-5 flex justify-center">
                              <BookActionButton
                                className="lpi-pill-mint shadow-[0_6px_18px_rgba(15,33,25,0.16)]"
                                prefill={{ inquiryType: INQUIRY_TYPES[1], note: prog.note }}
                              >
                                <span>{prog.cta}</span>
                                <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                              </BookActionButton>
                            </div>
                          </div>
                          <div className="lg:col-span-5 lg:col-start-8">
                            <p className="max-w-[38ch] text-[20.5px] leading-[1.68] text-[#4e5b54] dark:text-[#c2d0c7]">
                              {prog.copy}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. COURA COACHES SHOWCASE WITH GIANT WATERMARK (#FFFFFF) */}
      <section className="relative overflow-hidden bg-white py-20 dark:bg-[#0b1611] sm:py-24 lg:py-28">
        <div className="lpi-container">
          <RevealBlock>
            <h2 className="font-editorial text-[clamp(38px,4.8vw,60.5px)] font-medium leading-[1.06] text-[#111b16] dark:text-[#eef4ee]">
              Learn From AIPA Coaches
              <span className="block pl-0 text-[#56635c] dark:text-[#9cb1a5] sm:pl-12">Dedicated To Helping</span>
              <span className="block text-[#56635c] dark:text-[#9cb1a5]">Players Grow.</span>
            </h2>
          </RevealBlock>
        </div>

        <div className="relative mt-14">
          {/* Monumental faint decorative watermark spanning edge-to-edge behind cards (SVG so axe does not flag text contrast) */}
          <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden px-4">
            <svg
              viewBox="0 0 1400 180"
              className="mx-auto block h-auto w-full max-w-[1440px]"
              preserveAspectRatio="xMidYMid meet"
            >
              <text
                x="50%"
                y="148"
                textAnchor="middle"
                className="fill-[#e6ece6] dark:fill-[#162a20]"
                style={{
                  fontFamily: 'var(--font-barlow-condensed), "Barlow Condensed", sans-serif',
                  fontSize: '182px',
                  fontWeight: 700,
                  letterSpacing: '0.025em',
                }}
              >
                EXPERT GUIDANCE
              </text>
            </svg>
          </div>

          <div className="lpi-container relative z-10 -mt-3 sm:-mt-6 lg:-mt-8">
            <RevealStagger className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
              {/* Coach 1: Sameer Shinde */}
              <RevealItem className="h-full">
                <HoverCard className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-[22px] bg-[#f3f8f3] px-7 pt-5 pb-7 dark:bg-[#13261d]">
                    <div>
                      <div className="flex h-[240px] items-end justify-center overflow-hidden border-b border-[#111b16]/10 sm:h-[260px] dark:border-white/12">
                        <img
                          src={COACHES[0].portraitSrc}
                          width={COACHES[0].portraitWidth}
                          height={COACHES[0].portraitHeight}
                          alt={COACHES[0].portraitAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-auto object-contain object-bottom drop-shadow-[0_10px_22px_rgba(15,33,25,0.14)]"
                        />
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                          <FontAwesomeIcon icon={faCertificate} className="text-[12.5px]" />
                          <span>AIPA Certified</span>
                        </span>
                        <span className="text-[17.5px] font-medium text-[#55615b] dark:text-[#b8c7be]">Head Coach</span>
                      </div>
                      <h3 className="font-poster mt-3 text-[39px] font-bold leading-[1.0] text-[#111b16] dark:text-[#eef4ee]">
                        {COACHES[0].name}
                      </h3>
                      <p className="mt-3 text-[19.5px] leading-[1.6] text-[#4e5b54] dark:text-[#c2d0c7]">
                        {COACHES[0].bio}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {COACHES[0].specialties.slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="rounded-full bg-white px-3 py-1 text-[16.5px] font-medium text-[#111b16] dark:bg-[#1d3a2c] dark:text-[#e8f0ea]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-7">
                      <BookActionButton
                        className="lpi-pill-forest w-full"
                        prefill={{
                          inquiryType: INQUIRY_TYPES[1],
                          note: `Requesting coaching with ${COACHES[0].name}`,
                        }}
                      >
                        <span>Book with Sameer</span>
                        <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                      </BookActionButton>
                    </div>
                  </article>
                </HoverCard>
              </RevealItem>

              {/* Center elevated card (Coura raised center coach card!) */}
              <RevealItem className="h-full lg:-mt-6 lg:mb-6">
                <HoverCard className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-[22px] bg-[#0f2119] p-7 text-white dark:border dark:border-[#d0f2bb]/18 dark:bg-[#07100c]">
                    <div>
                      <p className="text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#d0f2bb]">
                        Start Here
                      </p>
                      <h3 className="font-poster mt-4 text-[39px] font-bold leading-[1.0] text-white">
                        Skill Evaluation Session
                      </h3>
                      <p className="mt-3 text-[19.5px] leading-[1.6] text-[#c7d3cc]">
                        Unsure whether you belong in 2.5 Beginner or 3.5 Intermediate? Join a short
                        on-court assessment with our coaching desk before locking in a batch.
                      </p>
                      <div className="mt-5 overflow-hidden rounded-[14px] aspect-[16/9]">
                        <PhotoImg
                          photo={PHOTOS.hardcourtLines}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="mt-7">
                      <BookActionButton
                        className="lpi-pill-mint w-full"
                        prefill={{
                          inquiryType: INQUIRY_TYPES[1],
                          note: 'I would like to book an on-court skill evaluation.',
                        }}
                      >
                        <span>Book skill evaluation</span>
                        <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                      </BookActionButton>
                    </div>
                  </article>
                </HoverCard>
              </RevealItem>

              {/* Coach 2: Onkar Gurav */}
              <RevealItem className="h-full">
                <HoverCard className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-[22px] bg-[#faf3e6] px-7 pt-5 pb-7 dark:bg-[#231b15]">
                    <div>
                      <div className="flex h-[240px] items-end justify-center overflow-hidden border-b border-[#111b16]/10 sm:h-[260px] dark:border-white/12">
                        <img
                          src={COACHES[1].portraitSrc}
                          width={COACHES[1].portraitWidth}
                          height={COACHES[1].portraitHeight}
                          alt={COACHES[1].portraitAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-auto object-contain object-bottom drop-shadow-[0_10px_22px_rgba(15,33,25,0.14)]"
                        />
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#713a2a] dark:text-[#e8b896]">
                          <FontAwesomeIcon icon={faCertificate} className="text-[12.5px]" />
                          <span>AIPA Certified</span>
                        </span>
                        <span className="text-[17.5px] font-medium text-[#5c4c44] dark:text-[#d6c8bc]">Head Coach</span>
                      </div>
                      <h3 className="font-poster mt-3 text-[39px] font-bold leading-[1.0] text-[#111b16] dark:text-[#f5ebe0]">
                        {COACHES[1].name}
                      </h3>
                      <p className="mt-3 text-[19.5px] leading-[1.6] text-[#5c4c44] dark:text-[#d6c8bc]">
                        {COACHES[1].bio}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {COACHES[1].specialties.slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="rounded-full bg-white px-3 py-1 text-[16.5px] font-medium text-[#111b16] dark:bg-[#332720] dark:text-[#f5ebe0]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-7">
                      <BookActionButton
                        className="lpi-pill-forest w-full"
                        prefill={{
                          inquiryType: INQUIRY_TYPES[1],
                          note: `Requesting coaching with ${COACHES[1].name}`,
                        }}
                      >
                        <span>Book with Onkar</span>
                        <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                      </BookActionButton>
                    </div>
                  </article>
                </HoverCard>
              </RevealItem>
            </RevealStagger>
          </div>
        </div>
      </section>

      {/* 6. OFFICIAL EQUIPMENT PARTNER — YOIDEN */}
      <YoidenPartnerSection />

      {/* 7. COURA DEEP FOREST TRUST BAND (#0F2119) with soft mint milestone cards */}
      <section className="relative overflow-hidden bg-[#0f2119] py-20 text-white dark:bg-[#07100c] sm:py-24">
        <div className="lpi-container">
          <RevealBlock className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-editorial text-[clamp(38px,5.1vw,62.5px)] font-medium leading-[1.05] text-white">
              Built On Trust.
              <span className="block pl-0 text-[#96a49d] sm:pl-14">Proven On Court.</span>
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/events" className="lpi-pill-mint">
                <span>View events</span>
                <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
              </Link>
              <Link href="/shop" className="lpi-pill-outline-light">
                Browse pro shop
              </Link>
            </div>
          </RevealBlock>

          <RevealStagger className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROOF_CARDS.map((card) => (
              <RevealItem key={card.label} className="h-full">
                <HoverCard className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-[16px] bg-[#ecfbe8] p-6 text-[#111b16] dark:border dark:border-[#d0f2bb]/14 dark:bg-[#13291f] dark:text-[#eef4ee]">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-num font-poster inline-flex items-center gap-2 text-[53px] font-bold leading-[0.9] text-[#173626] dark:text-[#d0f2bb]">
                          <span>{card.stat}</span>
                          {card.hasStar ? (
                            <FontAwesomeIcon
                              icon={faStar}
                              className="text-[32px] text-[#2d5634] dark:text-[#dce84b]"
                            />
                          ) : null}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1.5 text-[16.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                          <FontAwesomeIcon icon={card.icon} className="text-[12.5px]" />
                          <span>{card.label}</span>
                        </p>
                      </div>
                      <div className="h-[78px] w-[78px] shrink-0 overflow-hidden rounded-[12px] bg-[#d9e9d6] dark:bg-[#1d3b2d]">
                        <PhotoImg
                          photo={card.photo}
                          thumb
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <p className="mt-6 text-[19.5px] leading-[1.6] text-[#3f4d46] dark:text-[#c2d0c7]">{card.quote}</p>
                  </article>
                </HoverCard>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* 8. AEO/SEO Answer-First FAQ Section (100% raw HTML <details>/<summary> matching JSON-LD) */}
      <FaqSection
        eyebrow="Kandivali East & Mumbai FAQ"
        headingTop="Answers before"
        headingAccent="you hit the court"
        items={HOME_FAQS}
        surface="sage"
      />
    </>
  );
}
