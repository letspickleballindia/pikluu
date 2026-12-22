export type ProductCategory = 'Paddles' | 'Balls';

export interface ProductGalleryImage {
  src600: string;
  src1000: string;
  alt: string;
  label: string;
  /** 'studio-light' matches #f2f5f2 seamless cyclorama; 'court-dark' matches dark studio backdrop */
  backdrop: 'studio-light' | 'court-dark';
}

export interface ProductFreebie {
  name: string;
  detail: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface YoidenProduct {
  id: string;
  slug: string;
  brand: 'Yoiden';
  name: string;
  shortName: string;
  category: ProductCategory;
  badge: string;
  tierLabel: string;
  tagline: string;
  description: string;
  mrpInr: number;
  priceInr: number;
  discountPercent: number;
  savingsInr: number;
  availability: 'In Stock' | 'On-Court Pickup';
  isDemoAvailable: boolean;
  heroImage: ProductGalleryImage;
  hoverImage: ProductGalleryImage;
  gallery: readonly ProductGalleryImage[];
  includedFreebies: readonly ProductFreebie[];
  highlights: readonly string[];
  specs: readonly ProductSpec[];
  idealFor: readonly string[];
  pickupNote: string;
  whatsappInquiryNote: string;
  ogImageJpg: string;
  shareUrl: string;
  seoTitle: string;
  seoDescription: string;
}

const PRODUCT_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://pikluu.com').replace(/\/+$/, '');

export const PARTNER_YOIDEN = {
  name: 'Yoiden',
  tagline: 'Equip. Engage',
  role: 'Official Equipment Partner',
  logoSrc: '/assets/partners/yoiden-logo.webp',
  logoWidth: 720,
  logoHeight: 240,
  logoAlt: 'Yoiden — Equip. Engage official equipment partner logo',
  summary:
    'Yoiden supplies the tournament-grade paddles and outdoor 40-hole pickleballs played across Lets Pickleball India batches, mixers, and demo sessions in Kandivali East. Every Yoiden paddle includes a complimentary Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve.',
  pillars: [
    '16mm Pro & Starter Paddle Lineup',
    'Free Sling Pack & Neoprene Sleeve with Paddles',
    '40-Hole Outdoor Match Pickleballs',
  ],
} as const;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const YOIDEN_PRODUCTS: readonly YoidenProduct[] = [
  {
    id: 'yoiden-pro-x1-16mm',
    slug: 'yoiden-pro-x1-16mm',
    brand: 'Yoiden',
    name: 'Yoiden Pro X1 16mm Raw Carbon Pickleball Paddle',
    shortName: 'Yoiden Pro X1 16mm',
    category: 'Paddles',
    badge: 'Pro Series',
    tierLabel: 'Intermediate to Pro',
    tagline: 'Textured raw carbon control face with a thick 16mm core.',
    description:
      'Engineered for disciplined dinking, soft third-shot drops, and crisp drives under floodlights. The Yoiden Pro X1 16mm pairs a textured matte raw carbon hitting surface with a clean white protective edge guard and factory-wrapped perforated Yoiden grip. Every paddle includes a complimentary Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve for pickup at our Kandivali East branches.',
    mrpInr: 6599,
    priceInr: 5300,
    discountPercent: 20,
    savingsInr: 1299,
    availability: 'In Stock',
    isDemoAvailable: true,
    heroImage: {
      src600: '/assets/products/yoiden-pro-x1-angle-600.webp',
      src1000: '/assets/products/yoiden-pro-x1-angle-1000.webp',
      alt: 'Yoiden Pro X1 16mm raw carbon pickleball paddle angled studio shot',
      label: 'Hero Angle',
      backdrop: 'studio-light',
    },
    hoverImage: {
      src600: '/assets/products/yoiden-pro-x1-kit-600.webp',
      src1000: '/assets/products/yoiden-pro-x1-kit-1000.webp',
      alt: 'Yoiden Pro X1 16mm paddle with complimentary Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve',
      label: 'Full Freebie Kit',
      backdrop: 'studio-light',
    },
    gallery: [
      {
        src600: '/assets/products/yoiden-pro-x1-angle-600.webp',
        src1000: '/assets/products/yoiden-pro-x1-angle-1000.webp',
        alt: 'Yoiden Pro X1 16mm raw carbon pickleball paddle angled studio shot',
        label: '3/4 Studio',
        backdrop: 'studio-light',
      },
      {
        src600: '/assets/products/yoiden-pro-x1-kit-600.webp',
        src1000: '/assets/products/yoiden-pro-x1-kit-1000.webp',
        alt: 'Yoiden Pro X1 16mm paddle alongside free Zippered Court Sling Pack and white Protective Neoprene Paddle Sleeve',
        label: 'Complete Kit',
        backdrop: 'studio-light',
      },
      {
        src600: '/assets/products/yoiden-pro-x1-detail-600.webp',
        src1000: '/assets/products/yoiden-pro-x1-detail-1000.webp',
        alt: 'Close-up macro of Yoiden Pro X1 16mm textured raw carbon weave face and PRO graphic',
        label: 'Carbon Weave',
        backdrop: 'studio-light',
      },
    ],
    includedFreebies: [
      {
        name: 'Zippered Court Sling Pack',
        detail: 'Black structured Yoiden sling pack with front mesh pocket and dual zippers.',
      },
      {
        name: 'Protective Neoprene Paddle Sleeve',
        detail: 'White padded zippered sleeve protecting the carbon face between sessions.',
      },
    ],
    highlights: [
      '16mm thick core profile built for soft resets and kitchen-line control',
      'Matte raw carbon weave hitting surface for bite and spin on topspin rolls',
      'Factory-fresh perforated black grip with white Yoiden collar band',
      'Includes free Zippered Court Sling Pack + Protective Neoprene Paddle Sleeve',
      'In-person demo available during coaching batches in Kandivali East',
    ],
    specs: [
      { label: 'Brand', value: 'Yoiden (Official LPI Equipment Partner)' },
      { label: 'Model', value: 'Pro X1' },
      { label: 'Core Thickness', value: '16 mm' },
      { label: 'Face Finish', value: 'Textured Matte Raw Carbon' },
      { label: 'Edge Guard', value: 'Two-Tone White & Black Protective Trim' },
      { label: 'Grip', value: 'Perforated Cushioned Wrap (Black / White Collar)' },
      { label: 'Included Freebies', value: 'Zippered Court Sling Pack + Protective Neoprene Paddle Sleeve' },
      { label: 'Player Level', value: 'Intermediate, Advanced & Competitive (3.0–4.5+)' },
    ],
    idealFor: [
      'Club players upgrading from starter composite paddles to 16mm raw carbon',
      'Doubles competitors who rely on third-shot drops, dinks, and counter-resets',
      'Players wanting a ready-to-travel kit with sling pack and neoprene sleeve included',
    ],
    pickupNote:
      'Demo or collect at R&K Thakur Complex (Main Branch) or Pick-A-Net, Thakur Village. Direct WhatsApp inquiry — no online checkout required.',
    whatsappInquiryNote:
      `Pro Shop Inquiry: Yoiden Pro X1 16mm (₹5,300 · MRP ₹6,599 · 20% OFF)\nIncludes FREE Zippered Court Sling Pack & Protective Neoprene Paddle Sleeve.\nPlease share availability & demo slot.\n${PRODUCT_SITE_URL}/shop/yoiden-pro-x1-16mm`,
    ogImageJpg: '/assets/og/yoiden-pro-x1-16mm.jpg',
    shareUrl: `${PRODUCT_SITE_URL}/shop/yoiden-pro-x1-16mm`,
    seoTitle: 'Yoiden Pro X1 16mm Raw Carbon Pickleball Paddle (₹5,300) — Kandivali East, Mumbai',
    seoDescription:
      'Buy via WhatsApp inquiry at Lets Pickleball India, Kandivali East: Yoiden Pro X1 16mm raw carbon paddle at ₹5,300 (MRP ₹6,599, 20% off) with free Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve.',
  },
  {
    id: 'yoiden-one-16mm',
    slug: 'yoiden-one-16mm',
    brand: 'Yoiden',
    name: 'Yoiden One 16mm Beginner Pickleball Paddle',
    shortName: 'Yoiden One 16mm',
    category: 'Paddles',
    badge: 'Starter Favorite',
    tierLabel: 'Beginner to Improver',
    tagline: 'Forgiving 16mm starter paddle with a crisp white grip and blue livery.',
    description:
      'Built for first-time players, juniors stepping up to their own paddle, and social doubles groups. The Yoiden One 16mm combines an easy-swinging matte black hitting face, bright electric-blue diagonal graphics, full white edge guard protection, and a clean white perforated Yoiden grip. Ships with the complimentary Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve.',
    mrpInr: 3099,
    priceInr: 2500,
    discountPercent: 19,
    savingsInr: 599,
    availability: 'In Stock',
    isDemoAvailable: true,
    heroImage: {
      src600: '/assets/products/yoiden-one-angle-600.webp',
      src1000: '/assets/products/yoiden-one-angle-1000.webp',
      alt: 'Yoiden One 16mm beginner pickleball paddle angled studio shot',
      label: 'Hero Angle',
      backdrop: 'studio-light',
    },
    hoverImage: {
      src600: '/assets/products/yoiden-one-kit-600.webp',
      src1000: '/assets/products/yoiden-one-kit-1000.webp',
      alt: 'Yoiden One 16mm paddle with free Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve',
      label: 'Full Freebie Kit',
      backdrop: 'studio-light',
    },
    gallery: [
      {
        src600: '/assets/products/yoiden-one-angle-600.webp',
        src1000: '/assets/products/yoiden-one-angle-1000.webp',
        alt: 'Yoiden One 16mm beginner pickleball paddle angled studio shot',
        label: '3/4 Studio',
        backdrop: 'studio-light',
      },
      {
        src600: '/assets/products/yoiden-one-kit-600.webp',
        src1000: '/assets/products/yoiden-one-kit-1000.webp',
        alt: 'Yoiden One 16mm paddle alongside free Zippered Court Sling Pack and white Protective Neoprene Paddle Sleeve',
        label: 'Complete Kit',
        backdrop: 'studio-light',
      },
      {
        src600: '/assets/products/yoiden-one-detail-600.webp',
        src1000: '/assets/products/yoiden-one-detail-1000.webp',
        alt: 'Close-up of Yoiden One 16mm blue diagonal face stripes and vertical YOIDEN branding',
        label: 'Face Detail',
        backdrop: 'studio-light',
      },
    ],
    includedFreebies: [
      {
        name: 'Zippered Court Sling Pack',
        detail: 'Black structured Yoiden sling pack with front mesh pocket and dual zippers.',
      },
      {
        name: 'Protective Neoprene Paddle Sleeve',
        detail: 'White padded zippered sleeve that slips neatly inside the sling mesh pocket.',
      },
    ],
    highlights: [
      'Generous 16mm core thickness adds forgiveness on off-center beginner shots',
      'Clean matte black hitting face accented with bold electric-blue ONE livery',
      'Full white wrap-around edge guard shields court scrapes during rallies',
      'Includes free Zippered Court Sling Pack + Protective Neoprene Paddle Sleeve',
      'Ideal upgrade from shared loaner paddles for new LPI batch players',
    ],
    specs: [
      { label: 'Brand', value: 'Yoiden (Official LPI Equipment Partner)' },
      { label: 'Model', value: 'One' },
      { label: 'Core Thickness', value: '16 mm' },
      { label: 'Face Graphic', value: 'Matte Black with Blue ONE Diagonal Stripes' },
      { label: 'Edge Guard', value: 'Full White Protective Edge Guard' },
      { label: 'Grip', value: 'Perforated Cushioned Wrap (White / Dark Collar)' },
      { label: 'Included Freebies', value: 'Zippered Court Sling Pack + Protective Neoprene Paddle Sleeve' },
      { label: 'Player Level', value: 'Beginner & Social Players (2.0–3.0)' },
    ],
    idealFor: [
      'First-time adults and students enrolling in Beginner Batches',
      'Friday mixer regulars ready to own their first reliable 16mm paddle',
      'Players looking for maximum value with sling pack and sleeve included free',
    ],
    pickupNote:
      'Try on court or pick up at R&K Thakur Complex (Main Branch) or Pick-A-Net, Thakur Village. Direct WhatsApp inquiry — no online checkout.',
    whatsappInquiryNote:
      `Pro Shop Inquiry: Yoiden One 16mm (₹2,500 · MRP ₹3,099 · 19% OFF)\nIncludes FREE Zippered Court Sling Pack & Protective Neoprene Paddle Sleeve.\nPlease share availability & pickup details.\n${PRODUCT_SITE_URL}/shop/yoiden-one-16mm`,
    ogImageJpg: '/assets/og/yoiden-one-16mm.jpg',
    shareUrl: `${PRODUCT_SITE_URL}/shop/yoiden-one-16mm`,
    seoTitle: 'Yoiden One 16mm Beginner Pickleball Paddle (₹2,500) — Kandivali East, Mumbai',
    seoDescription:
      'Enquire on WhatsApp at Lets Pickleball India, Kandivali East: Yoiden One 16mm starter pickleball paddle at ₹2,500 (MRP ₹3,099, 19% off) with free Zippered Court Sling Pack and Protective Neoprene Paddle Sleeve.',
  },
  {
    id: 'yoiden-outdoor-pickleballs-pack-of-3',
    slug: 'yoiden-outdoor-pickleballs-pack-of-3',
    brand: 'Yoiden',
    name: 'Yoiden 40-Hole Outdoor Pickleballs (Pack of 3)',
    shortName: 'Yoiden Pickleballs (3-Pack)',
    category: 'Balls',
    badge: '40-Hole Outdoor',
    tierLabel: 'All Skill Levels',
    tagline: 'High-visibility neon-yellow match balls engineered for outdoor flight.',
    description:
      'Packed in a clear retail tube for easy court storage, Yoiden 40-hole outdoor pickleballs deliver consistent bounce and wind-stable flight on acrylic and hard outdoor courts. High-visibility optic yellow stays easy to track under midday sun and evening LED floodlights across R&K Thakur Complex and Pick-A-Net.',
    mrpInr: 599,
    priceInr: 499,
    discountPercent: 17,
    savingsInr: 100,
    availability: 'In Stock',
    isDemoAvailable: false,
    heroImage: {
      src600: '/assets/products/yoiden-balls-court-600.webp',
      src1000: '/assets/products/yoiden-balls-court-1000.webp',
      alt: 'Yoiden 40-hole outdoor neon-yellow pickleballs Pack of 3 in clear retail box on court',
      label: 'Pack Studio',
      backdrop: 'court-dark',
    },
    hoverImage: {
      src600: '/assets/products/yoiden-balls-badges-600.webp',
      src1000: '/assets/products/yoiden-balls-badges-1000.webp',
      alt: 'Close-up of Yoiden Pickleballs Pack of 3 lightweight, durable, 40 holes design badges',
      label: '40-Hole Spec',
      backdrop: 'court-dark',
    },
    gallery: [
      {
        src600: '/assets/products/yoiden-balls-court-600.webp',
        src1000: '/assets/products/yoiden-balls-court-1000.webp',
        alt: 'Yoiden 40-hole outdoor neon-yellow pickleballs Pack of 3 in clear retail box on court',
        label: 'Retail Pack',
        backdrop: 'court-dark',
      },
      {
        src600: '/assets/products/yoiden-balls-detail-600.webp',
        src1000: '/assets/products/yoiden-balls-detail-1000.webp',
        alt: 'Macro view of neon-yellow Yoiden 40-hole pickleballs and Equip. Engage header',
        label: 'Ball Close-Up',
        backdrop: 'court-dark',
      },
      {
        src600: '/assets/products/yoiden-balls-badges-600.webp',
        src1000: '/assets/products/yoiden-balls-badges-1000.webp',
        alt: 'Close-up of Yoiden Pickleballs Pack of 3 lightweight, durable, and 40 holes design specs',
        label: 'Feature Panel',
        backdrop: 'court-dark',
      },
    ],
    includedFreebies: [],
    highlights: [
      'Precision 40-hole outdoor perforation layout for predictable trajectory',
      'Lightweight, durable construction built for daily acrylic-court drills',
      'High-visibility neon-yellow finish for bright daylight and floodlit nights',
      'Clear reusable 3-ball retail storage sleeve fits any court sling pocket',
    ],
    specs: [
      { label: 'Brand', value: 'Yoiden (Official LPI Equipment Partner)' },
      { label: 'Pack Contents', value: '3 Outdoor Pickleballs' },
      { label: 'Hole Pattern', value: '40 Holes Design (Outdoor)' },
      { label: 'Color', value: 'High-Visibility Optic Yellow' },
      { label: 'Build Focus', value: 'Lightweight & Durable' },
      { label: 'Packaging', value: 'Clear Rectangular Protective Sleeve' },
      { label: 'Recommended Courts', value: 'Outdoor Hard Courts & Covered Acrylic Wings' },
    ],
    idealFor: [
      'Coaching batch players keeping spare match balls in their sling pack',
      'Weekend doubles groups playing outdoor or covered sessions',
      'Corporate mixers and tournament practice warm-ups',
    ],
    pickupNote:
      'Stocked directly at R&K Thakur Complex (Main Branch) and Pick-A-Net, Thakur Village. Reserve on WhatsApp for quick courtside pickup.',
    whatsappInquiryNote:
      `Pro Shop Inquiry: Yoiden 40-Hole Outdoor Pickleballs — Pack of 3 (₹499 · MRP ₹599 · 17% OFF)\nPlease share pack availability for pickup.\n${PRODUCT_SITE_URL}/shop/yoiden-outdoor-pickleballs-pack-of-3`,
    ogImageJpg: '/assets/og/yoiden-outdoor-pickleballs-pack-of-3.jpg',
    shareUrl: `${PRODUCT_SITE_URL}/shop/yoiden-outdoor-pickleballs-pack-of-3`,
    seoTitle: 'Yoiden 40-Hole Outdoor Pickleballs Pack of 3 (₹499) — Kandivali East, Mumbai',
    seoDescription:
      'Reserve Yoiden 40-hole outdoor neon-yellow pickleballs (Pack of 3) at ₹499 (MRP ₹599) via WhatsApp at Lets Pickleball India, Kandivali East, Mumbai.',
  },
];

export function getProductBySlug(slug: string): YoidenProduct | undefined {
  return YOIDEN_PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string): readonly YoidenProduct[] {
  return YOIDEN_PRODUCTS.filter((product) => product.slug !== slug);
}
