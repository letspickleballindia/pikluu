import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { INQUIRY_TYPES, PHOTOS } from '@/data/academy';
import { faArrowRight, faCircleCheck, faUsers } from '@/lib/icons';
import { SubpageHero } from '@/components/SubpageHero';
import { EventsShowcaseSection } from '@/components/EventsShowcaseSection';
import { PhotoImg } from '@/components/PhotoImg';
import { BookActionButton } from '@/components/BookActionButton';
import { buildEventsSchema } from '@/data/seo';
import { JsonLd } from '@/components/JsonLd';
import { RevealBlock } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Pickleball Tournaments, Friday Mixers & Corporate Events — Mumbai',
  description:
    'DUPR and PWR rated pickleball tournaments, Friday floodlit social mixers, weekend strategy clinics, and turnkey corporate leagues (16 to 100+ players) across Kandivali & Western Mumbai.',
  alternates: { canonical: '/events' },
};

const CORPORATE_INCLUDED = [
  'Certified pickleball referees & digital brackets',
  'Loaner paddles and tournament outdoor balls for every guest',
  'Crash clinic warm-up before competitive group play',
  'Custom formats scaled cleanly from 16 to 100+ players',
];

export default function EventsPage() {
  return (
    <>
      <JsonLd data={buildEventsSchema()} />
      <SubpageHero
        eyebrow="Events & Tournaments"
        titleTop="Competitive brackets"
        titleAccent="& social match nights"
        lead="From weekly floodlit Friday mixers and weekend strategy clinics to full DUPR tournaments and corporate team leagues across Western Mumbai."
        photo={PHOTOS.communityTournament}
        surface="sage"
        ctaLabel="Inquire for an event"
        ctaPrefill={{ inquiryType: INQUIRY_TYPES[2] }}
        secondaryHref="/contact"
        secondaryLabel="Contact organizers"
        facts={['50+ Mumbai Events Hosted', 'Certified Referees', '16 to 100+ Corporate Scale']}
      />

      {/* Rally flat tonal calendar tiles */}
      <EventsShowcaseSection />

      {/* Corporate Leagues Band (Deep Forest #0F2119) */}
      <section className="bg-[#0f2119] py-20 text-white dark:bg-[#07100c] sm:py-24">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <RevealBlock className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#d0f2bb]">
                <FontAwesomeIcon icon={faUsers} className="text-[12.5px]" />
                <span>Turnkey Corporate Leagues</span>
              </p>
              <h2 className="font-editorial mt-3 text-[clamp(36px,4.4vw,54px)] font-medium leading-[1.06] text-white">
                Hosted end-to-end
                <span className="block pl-0 text-[#96a49d] sm:pl-8">for 16 to 100+ players</span>
              </h2>
              <p className="mt-4 max-w-[52ch] text-[20.5px] leading-[1.65] text-[#c7d3cc]">
                Bring your office team to R&amp;K Thakur Complex, Pick-A-Net, or a Western Mumbai
                partner court. Our coordinators handle paddles, scoring sheets, beginner clinics,
                and certified match officiating.
              </p>

              <ul className="mt-6 space-y-2.5">
                {CORPORATE_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[19.5px] text-[#e6eee7]">
                    <FontAwesomeIcon
                      icon={faCircleCheck}
                      className="mt-1 shrink-0 text-[18px] text-[#d0f2bb]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <BookActionButton
                  className="lpi-pill-white"
                  prefill={{
                    inquiryType: INQUIRY_TYPES[2],
                    note: 'Corporate offsite / private tournament inquiry (expected headcount: )',
                  }}
                >
                  <span>Request corporate proposal</span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                </BookActionButton>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="lpi-zoom-frame aspect-[4/3] overflow-hidden rounded-[22px] bg-[#1a3428]">
                <PhotoImg photo={PHOTOS.doublesMatch} className="h-full w-full object-cover" />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
