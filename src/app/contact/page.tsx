import type { Metadata } from 'next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  BRAND,
  COACHES,
  COURTS,
  INQUIRY_TYPES,
  PHOTOS,
} from '@/data/academy';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faClock,
  faEnvelope,
  faInstagram,
  faLocationDot,
  faMapLocationDot,
  faShieldHalved,
} from '@/lib/icons';
import { SubpageHero } from '@/components/SubpageHero';
import { WhatsAppBookingForm } from '@/components/WhatsAppBookingForm';
import { CoachWhatsAppButton } from '@/components/CoachWhatsAppButton';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { PhotoImg } from '@/components/PhotoImg';
import { BookActionButton } from '@/components/BookActionButton';
import {
  CONTACT_FAQS,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '@/data/seo';
import {
  HoverCard,
  RevealBlock,
  RevealItem,
  RevealStagger,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Contact & Court Locations — R&K Thakur Complex & Pick-A-Net, Kandivali East',
  description:
    'Book floodlit outdoor pickleball courts at R&K Thakur Complex or covered monsoon courts at Pick-A-Net in Thakur Village, Kandivali East, Mumbai directly via WhatsApp.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Contact Us', path: '/contact' },
            ]),
            buildFaqSchema(CONTACT_FAQS),
          ],
        }}
      />
      <SubpageHero
        eyebrow="Contact & Court Locations"
        titleTop="Book straight on"
        titleAccent="WhatsApp"
        lead="Every court booking, coaching batch check, corporate league request, and paddle demo goes straight to Coach Sameer Shinde on WhatsApp. No email queue."
        photo={PHOTOS.panoramicCourt}
        surface="sage"
        ctaLabel="Open quick popup"
        ctaPrefill={{ inquiryType: INQUIRY_TYPES[0] }}
        secondaryHref="#inquiry-form"
        secondaryLabel="Jump to full form"
        facts={[`Courts ${BRAND.hoursDaily}`, `Coach Desk ${BRAND.coachDeskHours}`]}
      />

      {/* Branches + Coach Desks (White) */}
      <section className="bg-white py-20 dark:bg-[#0b1611] sm:py-24">
        <div className="lpi-container">
          <RevealStagger className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {COURTS.map((court, idx) => (
              <RevealItem key={court.id} className="h-full">
                <HoverCard className="h-full">
                  <article
                    className={`flex h-full flex-col justify-between rounded-[22px] p-7 sm:p-8 ${
                      idx === 0
                        ? 'bg-[#faf3e6] dark:bg-[#231b15]'
                        : 'bg-[#f3f8f3] dark:bg-[#13261d]'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[15.5px] font-semibold uppercase tracking-[0.1em] ${
                          idx === 0
                            ? 'bg-[#5a2520] text-[#fff2df]'
                            : 'bg-[#d0f2bb] text-[#0f2119]'
                        }`}
                      >
                        <FontAwesomeIcon icon={faLocationDot} className="text-[12px]" />
                        <span>{court.badge}</span>
                      </span>
                      <h2 className="font-poster mt-4 text-[39px] font-bold leading-[1.0] text-[#111b16] dark:text-[#eef4ee]">
                        {court.name}
                      </h2>
                      <p className="mt-3 flex items-start gap-2 text-[20px] leading-[1.6] text-[#4e5b54] dark:text-[#c8d5cd]">
                        <FontAwesomeIcon
                          icon={faLocationDot}
                          className="mt-1 shrink-0 text-[18px] text-[#2d5634] dark:text-[#a8e28c]"
                        />
                        <span>{court.address}</span>
                      </p>
                      <p className="mt-2 inline-flex items-center gap-2 text-[18px] font-medium text-[#2d5634] dark:text-[#a8e28c]">
                        <FontAwesomeIcon icon={faClock} className="text-[14px]" />
                        <span>{court.hours}</span>
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <BookActionButton
                        className="lpi-pill-forest"
                        prefill={{ inquiryType: INQUIRY_TYPES[0], courtId: court.id }}
                      >
                        <span>Book this court</span>
                        <FontAwesomeIcon icon={faArrowRight} className="text-[14px]" />
                      </BookActionButton>
                      <a
                        href={court.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lpi-pill-outline py-2 text-center leading-tight"
                      >
                        <FontAwesomeIcon icon={faMapLocationDot} className="text-[15px]" />
                        <span>OpenStreetMap directions</span>
                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[12px]" />
                      </a>
                    </div>
                  </article>
                </HoverCard>
              </RevealItem>
            ))}
          </RevealStagger>

          <RevealStagger className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COACHES.map((coach) => (
              <RevealItem key={coach.name} className="h-full min-w-0">
                <HoverCard className="h-full">
                  <div className="flex h-full flex-col items-start justify-between rounded-[18px] bg-[#ecfbe8] p-6 dark:bg-[#152d22]">
                    <div>
                      <p className="text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                        Coach WhatsApp Desk
                      </p>
                      <h3 className="font-poster mt-2 text-[30px] font-bold text-[#111b16] dark:text-[#eef4ee]">
                        {coach.name}
                      </h3>
                      <p className="mt-2 inline-flex items-center gap-2 text-[16.5px] font-medium text-[#4e5b54] dark:text-[#c2d0c7]">
                        <FontAwesomeIcon
                          icon={faShieldHalved}
                          className="shrink-0 text-[14px] text-[#2d5634] dark:text-[#a8e28c]"
                        />
                        <span>Private desk · Direct WhatsApp only</span>
                      </p>
                    </div>
                    <CoachWhatsAppButton
                      target={coach.key}
                      coachName={coach.name}
                      className="lpi-pill-forest mt-4"
                    />
                  </div>
                </HoverCard>
              </RevealItem>
            ))}

            <RevealItem className="h-full min-w-0 md:col-span-2 lg:col-span-1">
              <HoverCard className="h-full">
                <div className="flex h-full flex-col justify-between rounded-[18px] bg-[#f3f8f3] p-6 dark:bg-[#13261d]">
                  <div>
                    <p className="text-[15.5px] font-semibold uppercase tracking-[0.12em] text-[#2d5634] dark:text-[#a8e28c]">
                      Social &amp; Updates
                    </p>
                    <h3 className="font-poster mt-2 break-words text-[28px] xl:text-[30px] font-bold text-[#111b16] dark:text-[#eef4ee]">
                      {BRAND.instagramHandle}
                    </h3>
                    <p className="mt-1 text-[19px] text-[#4e5b54] dark:text-[#c2d0c7]">
                      Match reels, rain updates, and Friday mixer brackets.
                    </p>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-[19px] font-semibold text-[#173626] hover:underline underline-offset-4 dark:text-[#d0f2bb]"
                    >
                      <FontAwesomeIcon icon={faInstagram} className="text-[17.5px] text-[#1d4633] dark:text-[#a8e28c]" />
                      <span>Open Instagram</span>
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[12px]" />
                    </a>
                  </div>

                  <div className="mt-4 border-t border-[#111b16]/10 pt-3.5 text-[17.5px] text-[#4e5b54] dark:border-white/12 dark:text-[#c2d0c7]">
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="inline-flex max-w-full items-center gap-2 break-all text-[#173626] hover:underline underline-offset-4 dark:text-[#d0f2bb]"
                    >
                      <FontAwesomeIcon
                        icon={faEnvelope}
                        className="shrink-0 text-[16.5px] text-[#2d5634] dark:text-[#a8e28c]"
                      />
                      <span>{BRAND.email}</span>
                    </a>
                    <p className="mt-1 text-[16px] text-[#55615b] dark:text-[#b4c7bc]">
                      Bookings &amp; inquiries are handled directly via WhatsApp.
                    </p>
                  </div>
                </div>
              </HoverCard>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* Inline Full WhatsApp Inquiry Form (Warm Cream) */}
      <section id="inquiry-form" className="bg-[#faf3e6] py-20 dark:bg-[#181511] sm:py-24">
        <div className="lpi-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <RevealBlock className="rounded-[24px] bg-white p-7 dark:bg-[#11221a] sm:p-9 lg:col-span-7">
              <p className="text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#2d5634] dark:text-[#a8e28c]">
                Full Booking &amp; Inquiry Form
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(31.5px,3.5vw,42.5px)] font-medium leading-[1.08] text-[#111b16] dark:text-[#eef4ee]">
                Send your complete inquiry to Sameer
              </h2>
              <p className="mt-2 mb-6 text-[20px] text-[#4e5b54] dark:text-[#c2d0c7]">
                Pick your age group, court branch, and preferred time window. Submitting launches
                WhatsApp directly with your formatted message.
              </p>
              <WhatsAppBookingForm />
            </RevealBlock>

            <RevealBlock delay={0.1} className="space-y-5 lg:col-span-5">
              <div className="lpi-zoom-frame aspect-[4/3] overflow-hidden rounded-[22px] bg-[#efe3cf]">
                <PhotoImg photo={PHOTOS.spectatorLounge} className="h-full w-full object-cover" />
              </div>

              <div className="rounded-[22px] bg-[#0f2119] p-7 text-white dark:border dark:border-[#d0f2bb]/16 dark:bg-[#07100c]">
                <p className="inline-flex items-center gap-2 text-[15.5px] font-semibold uppercase tracking-[0.14em] text-[#d0f2bb]">
                  <FontAwesomeIcon icon={faClock} className="text-[12.5px]" />
                  <span>Operating Schedule</span>
                </p>
                <dl className="mt-4 space-y-3 text-[19px]">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/12 pb-2.5">
                    <dt className="text-[#c7d3cc]">Court Hours</dt>
                    <dd className="font-medium text-white">{BRAND.hoursDaily}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/12 pb-2.5">
                    <dt className="text-[#c7d3cc]">Coach Desk</dt>
                    <dd className="font-medium text-white">{BRAND.coachDeskHours}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/12 pb-2.5">
                    <dt className="text-[#c7d3cc]">Morning Batches</dt>
                    <dd className="font-medium text-white">{BRAND.morningBatches}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <dt className="text-[#c7d3cc]">Evening Batches</dt>
                    <dd className="text-right font-medium text-white">04:30 PM – 08:00 PM</dd>
                  </div>
                </dl>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      <FaqSection
        eyebrow="Directions & Booking FAQ"
        headingTop="Finding our"
        headingAccent="Kandivali East courts"
        items={CONTACT_FAQS}
        surface="white"
      />
    </>
  );
}
