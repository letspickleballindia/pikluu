import { BATCHES, BRAND, COACHES, COURTS, EVENTS_LIST } from './academy';
import { YOIDEN_PRODUCTS, type YoidenProduct } from './products';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://pikluu.com').replace(
  /\/+$/,
  '',
);

export const OG_IMAGE_PATH = '/assets/img/og-lpi-kandivali.jpg';

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: 'Where can I get AIPA-certified pickleball coaching in Kandivali East, Mumbai?',
    answer:
      'Lets Pickleball India runs structured, 100% AIPA-certified pickleball coaching at two Kandivali East branches: R&K Thakur Complex (Main Branch, opposite Nishi Home Delites near Joggers Park, Gayatri Nagar) and Pick-A-Net in Thakur Village (Unit No. 6, Road No. 2, Singh Agri Estate, Phase 1). Both venues operate daily from 06:00 AM to 11:00 PM.',
  },
  {
    question: 'Do you have covered pickleball courts in Kandivali for Mumbai monsoons?',
    answer:
      'Yes. Our Pick-A-Net wing in Thakur Village, Kandivali East features a covered monsoon-proof roof and a cushioned, high-grip acrylic surface so coaching batches, drop-in sessions, and matches run year-round through heavy Mumbai rain.',
  },
  {
    question: 'What ages and skill levels can join Lets Pickleball India?',
    answer:
      'We welcome players from ages 8 to 80 across five structured tiers: Junior Batch (U12 / Ages 6–12), Beginner (2.0–2.5), Intermediate (3.0–3.5), Advanced (4.0–4.5), and Pro / Tournament (4.5+). First-timers can start with a short on-court skill evaluation.',
  },
  {
    question: 'Do beginners need to bring their own pickleball paddle?',
    answer:
      'No. Loaner paddles and outdoor match balls are provided for beginners and trial sessions at both R&K Thakur Complex and Pick-A-Net. Players only need non-marking athletic court shoes and sportswear.',
  },
  {
    question: 'How do I book a pickleball court or coaching batch without calling a phone number?',
    answer:
      'Tap the Book & Inquire button at the bottom right of any page or visit the Contact page. Fill in your name, age group, preferred branch, and session window, and the form opens WhatsApp directly with Coach Sameer Shinde with every detail pre-filled. Coach phone numbers are kept off public web pages for privacy.',
  },
  {
    question: 'Do you serve nearby areas like Kandivali West, Borivali, and Malad?',
    answer:
      'Yes. Most players and juniors travel 10–20 minutes from Kandivali West, Thakur Village, Thakur Complex, Borivali, Malad, and Goregaon to train at our Kandivali East courts, and we host corporate leagues and tournaments across Western Mumbai partner venues.',
  },
];

export const ACADEMY_FAQS: readonly FaqItem[] = [
  {
    question: 'What are the morning and evening pickleball batch timings in Kandivali East?',
    answer:
      'Group coaching cohorts run Monday to Saturday during the morning window (07:00 AM – 10:00 AM) and evening window (04:30 PM – 08:00 PM), with anti-glare LED floodlit play and court bookings running until 11:00 PM.',
  },
  {
    question: 'How long is each pickleball coaching batch?',
    answer:
      'Junior (U12) and Beginner (2.0–2.5) sessions are 60 minutes, Intermediate (3.0–3.5) runs 75 minutes, Advanced (4.0–4.5) runs 90 minutes, and Pro / Tournament (4.5+) runs 120 minutes with video stroke breakdown.',
  },
  {
    question: 'Are 1-on-1 private coaching and multi-session packages available?',
    answer:
      'Yes. In addition to small-group cohorts, coaches Sameer Shinde and Onkar Gurav offer private (1-on-1), semi-private (duo), and 10 to 12 session packages with flexible scheduling across both Kandivali East branches.',
  },
];

export const CONTACT_FAQS: readonly FaqItem[] = [
  {
    question: 'How do I reach R&K Thakur Complex pickleball courts?',
    answer:
      'R&K Thakur Complex is located at R&K Sports Federation, Opposite Nishi Home Delites, Joggers Park, Gayatri Nagar, Thakur Complex, Kandivali East, Mumbai 400101. It features floodlit outdoor PCI-dimension courts, parking, water, changing rooms, and parent seating.',
  },
  {
    question: 'How do I reach Pick-A-Net in Thakur Village?',
    answer:
      'Pick-A-Net is at Unit No. 6, Road No. 2, Singh Agri Estate, Phase 1, Thakur Village, Kandivali East, Mumbai 400101, on Samta Nagar Road opposite Basara Studio and Thakur Engineering College.',
  },
];

export function buildBreadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqSchema(items: readonly FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Primary SportsActivityLocation / Organization / Person graph.
 * Intentionally omits any `telephone` field to prevent leaking coach phone numbers.
 */
export function buildHomeGraphSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: BRAND.name,
        alternateName: ['Lets Pickleball Academy', "Let's Pickleball India", 'LPI Pickleball'],
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'SportsActivityLocation',
        '@id': `${SITE_URL}/#organization`,
        name: BRAND.name,
        alternateName: ['Lets Pickleball Academy', 'LPI'],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/logo/icon-512.png`,
        image: `${SITE_URL}${OG_IMAGE_PATH}`,
        description:
          'AIPA-certified pickleball coaching academy in Kandivali East, Mumbai with floodlit outdoor courts at R&K Thakur Complex and covered monsoon courts at Pick-A-Net, Thakur Village.',
        email: BRAND.email,
        sameAs: [BRAND.instagramUrl],
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'R&K Sports Federation, Opposite Nishi Home Delites, Joggers Park, Gayatri Nagar, Thakur Complex, Kandivali East',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: '400101',
          addressCountry: 'IN',
        },
        areaServed: [
          'Kandivali East',
          'Kandivali West',
          'Thakur Complex',
          'Thakur Village',
          'Borivali',
          'Malad',
          'Goregaon',
          'Western Suburbs Mumbai',
          'Mumbai',
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '06:00',
            closes: '23:00',
          },
        ],
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'Regulation 20x44 ft PCI Outdoor Courts', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Anti-Glare LED Floodlights', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Covered All-Weather Monsoon Courts', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Loaner Paddles & Match Balls', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Parking & Changing Rooms', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Spectator & Parent Seating', value: true },
        ],
        department: COURTS.map((court) => ({
          '@type': 'SportsActivityLocation',
          '@id': `${SITE_URL}/#${court.id}`,
          name: `${BRAND.name} — ${court.name}`,
          description: `${court.badge}. ${court.surface}.`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: court.address,
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            postalCode: '400101',
            addressCountry: 'IN',
          },
          openingHours: 'Mo-Su 06:00-23:00',
        })),
        employee: COACHES.map((coach) => ({
          '@type': 'Person',
          name: coach.name,
          jobTitle: coach.role,
          knowsAbout: coach.specialties,
          worksFor: { '@id': `${SITE_URL}/#organization` },
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Pickleball Coaching, Courts & Events',
          itemListElement: [
            ...BATCHES.map((b) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: `${b.name} (${b.tier})`,
                description: b.focus,
                serviceType: 'Pickleball Coaching',
                areaServed: 'Kandivali East, Mumbai',
              },
            })),
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Hourly Pickleball Court Booking (Outdoor & Covered)',
                description: 'Floodlit outdoor and covered monsoon-proof court rentals in Kandivali East.',
              },
            },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}

export function buildAcademySchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Academy', path: '/academy' },
      ]),
      {
        '@type': 'ItemList',
        name: 'Pickleball Coaching Batches in Kandivali East, Mumbai',
        itemListElement: BATCHES.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Course',
            name: `${b.name} — ${b.tier}`,
            description: `${b.focus} Duration: ${b.duration}. ${b.notes}.`,
            provider: {
              '@type': 'SportsActivityLocation',
              name: BRAND.name,
              url: `${SITE_URL}/`,
            },
          },
        })),
      },
      buildFaqSchema(ACADEMY_FAQS),
    ],
  };
}

export function buildEventsSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Events', path: '/events' },
      ]),
      {
        '@type': 'ItemList',
        name: 'Pickleball Events & Tournaments in Mumbai',
        itemListElement: EVENTS_LIST.map((ev, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'EventSeries',
            name: ev.title,
            description: `${ev.detail} (${ev.cadence})`,
            location: {
              '@type': 'Place',
              name: 'Lets Pickleball India — Kandivali East, Mumbai',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                postalCode: '400101',
                addressCountry: 'IN',
              },
            },
            organizer: {
              '@type': 'Organization',
              name: BRAND.name,
              url: `${SITE_URL}/`,
            },
          },
        })),
      },
    ],
  };
}

export function buildShopSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
      ]),
      {
        '@type': 'ItemList',
        name: 'Official Yoiden Pickleball Paddles & Balls in Kandivali East, Mumbai',
        itemListElement: YOIDEN_PRODUCTS.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Product',
            name: item.name,
            sku: item.id,
            category: item.category,
            image: `${SITE_URL}${item.heroImage.src1000}`,
            description: item.description,
            url: `${SITE_URL}/shop/${item.slug}`,
            brand: { '@type': 'Brand', name: item.brand },
            offers: {
              '@type': 'Offer',
              url: `${SITE_URL}/shop/${item.slug}`,
              priceCurrency: 'INR',
              price: item.priceInr,
              availability: 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/NewCondition',
              seller: { '@type': 'Organization', name: BRAND.name },
            },
          },
        })),
      },
    ],
  };
}

export function buildProductDetailSchema(product: YoidenProduct) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: product.shortName, path: `/shop/${product.slug}` },
      ]),
      {
        '@type': 'Product',
        name: product.name,
        sku: product.id,
        category: product.category,
        image: product.gallery.map((img) => `${SITE_URL}${img.src1000}`),
        description: product.description,
        brand: { '@type': 'Brand', name: product.brand },
        offers: {
          '@type': 'Offer',
          url: `${SITE_URL}/shop/${product.slug}`,
          priceCurrency: 'INR',
          price: product.priceInr,
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@type': 'Organization', name: BRAND.name },
        },
      },
    ],
  };
}
