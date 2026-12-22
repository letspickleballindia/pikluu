export interface PhotoSpec {
  id: string;
  src: string;
  srcSet: string;
  webpSrc?: string;
  webpSrcSet?: string;
  thumbWebp?: string;
  width: number;
  height: number;
  sizes: string;
  alt: string;
  pos?: string;
  isRealPhoto?: boolean;
  creditBy: string;
  licence: string;
  licenceUrl: string;
  commonsPage: string;
  replaceNote: string;
}

export const PHOTOS = {
  heroOutdoor: {
    id: 'hero-aerial',
    src: '/assets/img/hero-aerial-1280.jpg',
    srcSet: '/assets/img/hero-aerial-1280.jpg 1280w',
    webpSrc: '/assets/img/hero-aerial-1280.webp',
    webpSrcSet:
      '/assets/img/hero-aerial-480.webp 480w, /assets/img/hero-aerial-768.webp 768w, /assets/img/hero-aerial-960.webp 960w, /assets/img/hero-aerial-1280.webp 1280w, /assets/img/hero-aerial-1600.webp 1600w',
    width: 1280,
    height: 820,
    sizes: '100vw',
    alt: 'Aerial view of two outdoor blue pickleball courts framed by lush green trees and players contesting doubles points',
    pos: '50% 52%',
    isRealPhoto: true,
    creditBy: 'Lets Pickleball India',
    licence: 'Academy Asset',
    licenceUrl: '',
    commonsPage: '',
    replaceNote: 'Academy aerial hero visual',
  },
  coveredCanopy: {
    id: 'pick-a-net-wide',
    src: '/assets/img/pick-a-net-wide-960.jpg',
    srcSet: '/assets/img/pick-a-net-wide-960.jpg 960w',
    webpSrc: '/assets/img/pick-a-net-wide-960.webp',
    webpSrcSet:
      '/assets/img/pick-a-net-wide-480.webp 480w, /assets/img/pick-a-net-wide-768.webp 768w, /assets/img/pick-a-net-wide-960.webp 960w',
    thumbWebp: '/assets/img/pick-a-net-wide-200.webp',
    width: 960,
    height: 720,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Covered all-weather pickleball courts at Pick-A-Net, Thakur Village, Kandivali East with overhead floodlights and dual nets',
    pos: '50% 58%',
    isRealPhoto: true,
    creditBy: 'Lets Pickleball India',
    licence: 'Original Venue Photo',
    licenceUrl: '',
    commonsPage: '',
    replaceNote: 'Pick-A-Net covered monsoon court wing at Thakur Village, Kandivali East',
  },
  coveredTraining: {
    id: 'pick-a-net-court',
    src: '/assets/img/pick-a-net-court-960.jpg',
    srcSet: '/assets/img/pick-a-net-court-960.jpg 960w',
    webpSrc: '/assets/img/pick-a-net-court-960.webp',
    webpSrcSet:
      '/assets/img/pick-a-net-court-480.webp 480w, /assets/img/pick-a-net-court-768.webp 768w, /assets/img/pick-a-net-court-960.webp 960w',
    thumbWebp: '/assets/img/pick-a-net-court-200.webp',
    width: 960,
    height: 720,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Angled view of Pick-A-Net covered pickleball court in Thakur Village showing blue kitchen zone, cushioned acrylic surface, net, and floodlights',
    pos: '50% 58%',
    isRealPhoto: true,
    creditBy: 'Lets Pickleball India',
    licence: 'Original Venue Photo',
    licenceUrl: '',
    commonsPage: '',
    replaceNote: 'Pick-A-Net covered court angle at Thakur Village, Kandivali East',
  },
  panoramicCourt: {
    id: 'f178004984',
    src: '/assets/img/photo-f178004984.jpg',
    srcSet: '/assets/img/photo-f178004984-960.jpg 960w, /assets/img/photo-f178004984.jpg 1280w',
    webpSrc: '/assets/img/photo-f178004984-1280.webp',
    webpSrcSet:
      '/assets/img/photo-f178004984-480.webp 480w, /assets/img/photo-f178004984-768.webp 768w, /assets/img/photo-f178004984-960.webp 960w, /assets/img/photo-f178004984-1280.webp 1280w',
    width: 1280,
    height: 928,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Outdoor blue court with anti-glare LED floodlight masts bordered by green turf and trees',
    pos: '50% 54%',
    creditBy: 'OCHAPPS',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsPage:
      'https://commons.wikimedia.org/wiki/File:Mejorset_Full_Panoramic_Padel_Court_Delivered_by_SG_Padel.jpg',
    replaceNote: 'R&K Thakur Complex outdoor floodlit court view before evening play',
  },
  indoorPickleballHall: {
    id: 'f162574219',
    src: '/assets/img/photo-f162574219-500.jpg',
    srcSet: '/assets/img/photo-f162574219-500.jpg 500w',
    webpSrc: '/assets/img/photo-f162574219-480.webp',
    webpSrcSet: '/assets/img/photo-f162574219-480.webp 480w',
    width: 500,
    height: 667,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Multiple indoor blue and green acrylic pickleball courts fitted with regulation portable nets',
    pos: '50% 48%',
    creditBy: 'Lee Vilenski',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsPage:
      'https://commons.wikimedia.org/wiki/File:Pickleball_hall_with_Short_mat_bowls_rink.jpg',
    replaceNote: 'Close-up of LPI regulation 20x44 ft pickleball court lines and non-volley zone',
  },
  hardcourtLines: {
    id: 'f11905706',
    src: '/assets/img/photo-f11905706-960.jpg',
    srcSet: '/assets/img/photo-f11905706-960.jpg 960w',
    webpSrc: '/assets/img/photo-f11905706-960.webp',
    webpSrcSet:
      '/assets/img/photo-f11905706-480.webp 480w, /assets/img/photo-f11905706-768.webp 768w, /assets/img/photo-f11905706-960.webp 960w',
    thumbWebp: '/assets/img/photo-f11905706-200.webp',
    width: 960,
    height: 640,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Twin outdoor blue-and-green cushioned acrylic courts with white boundary lines and centre nets',
    pos: '50% 62%',
    creditBy: 'Dwight Burdette',
    licence: 'CC BY 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/3.0',
    commonsPage:
      'https://commons.wikimedia.org/wiki/File:Hardcourt_tennis_court_curtiss_park_saline_michigan.JPG',
    replaceNote: 'Fresh acrylic court surface and net setup at R&K Thakur Complex',
  },
  doublesMatch: {
    id: 'f17442321',
    src: '/assets/img/photo-f17442321-960.jpg',
    srcSet: '/assets/img/photo-f17442321-500.jpg 500w, /assets/img/photo-f17442321-960.jpg 960w',
    webpSrc: '/assets/img/photo-f17442321-960.webp',
    webpSrcSet:
      '/assets/img/photo-f17442321-480.webp 480w, /assets/img/photo-f17442321-768.webp 768w, /assets/img/photo-f17442321-960.webp 960w',
    width: 960,
    height: 722,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Players rallying across an outdoor court under bright daytime light and tall trees',
    pos: '50% 55%',
    creditBy: 'Jacky Cheong',
    licence: 'CC BY-SA 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Sanchez-Casal_Paddle_Tennis_Game.jpg',
    replaceNote: 'Friday mixer or Weekend Warrior clinic rally in Kandivali East',
  },
  communityTournament: {
    id: 'f203450500',
    src: '/assets/img/photo-f203450500.jpg',
    srcSet: '/assets/img/photo-f203450500-960.jpg 960w, /assets/img/photo-f203450500.jpg 1280w',
    webpSrc: '/assets/img/photo-f203450500-1280.webp',
    webpSrcSet:
      '/assets/img/photo-f203450500-480.webp 480w, /assets/img/photo-f203450500-768.webp 768w, /assets/img/photo-f203450500-960.webp 960w, /assets/img/photo-f203450500-1280.webp 1280w',
    width: 1280,
    height: 960,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Doubles pickleball match underway on an outdoor blue and yellow court with spectators watching from the baseline',
    pos: '52% 55%',
    creditBy: 'Rochmadhidayanto',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Pickleball.jpg',
    replaceNote: 'Mumbai Open or corporate tournament bracket play run by LPI referees',
  },
  sidelineBenches: {
    id: 'f156072859',
    src: '/assets/img/photo-f156072859-960.jpg',
    srcSet: '/assets/img/photo-f156072859-960.jpg 960w',
    webpSrc: '/assets/img/photo-f156072859-960.webp',
    webpSrcSet:
      '/assets/img/photo-f156072859-480.webp 480w, /assets/img/photo-f156072859-768.webp 768w, /assets/img/photo-f156072859-960.webp 960w',
    thumbWebp: '/assets/img/photo-f156072859-200.webp',
    width: 960,
    height: 722,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Covered indoor training hall with timber sideline benches and players practising net rallies',
    pos: '55% 58%',
    creditBy: 'Seyhan668',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:AEC_Indoor_Tennis_Courts.jpg',
    replaceNote: 'Player seating and covered coaching drill space in Kandivali East',
  },
  spectatorLounge: {
    id: 'f171993033',
    src: '/assets/img/photo-f171993033-960.jpg',
    srcSet: '/assets/img/photo-f171993033-500.jpg 500w, /assets/img/photo-f171993033-960.jpg 960w',
    webpSrc: '/assets/img/photo-f171993033-960.webp',
    webpSrcSet:
      '/assets/img/photo-f171993033-480.webp 480w, /assets/img/photo-f171993033-768.webp 768w, /assets/img/photo-f171993033-960.webp 960w',
    thumbWebp: '/assets/img/photo-f171993033-200.webp',
    width: 960,
    height: 636,
    sizes: '(max-width: 1023px) 100vw, 50vw',
    alt: 'Covered courtside seating area overlooking active blue courts under a shaded roof',
    pos: '78% 55%',
    creditBy: 'Samson Ssemakadde',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Padel_court_Nsambya.jpg',
    replaceNote: 'Parent and spectator lounge beside the courts',
  },
} satisfies Record<string, PhotoSpec>;

export const BRAND = {
  name: 'Lets Pickleball India',
  shortName: 'LPI',
  tagline: "Mumbai's AIPA-Certified Pickleball Academy",
  email: 'letspickleballindia@gmail.com',
  instagramHandle: '@letspickleball_india',
  instagramUrl: 'https://instagram.com/letspickleball_india',
  hoursDaily: '06:00 AM – 11:00 PM',
  coachDeskHours: '07:00 AM – 10:00 PM',
  morningBatches: '07:00 AM – 10:00 AM',
  eveningBatches: '04:30 PM – 08:00 PM (floodlit later)',
};

export interface CourtVenue {
  id: string;
  name: string;
  badge: string;
  shortLabel: string;
  address: string;
  landmark: string;
  surface: string;
  hours: string;
  mapUrl: string;
  highlights: string[];
}

export const COURTS: CourtVenue[] = [
  {
    id: 'rk-thakur-complex',
    name: 'R&K Thakur Complex',
    badge: 'Main Branch',
    shortLabel: 'R&K Thakur Complex (Main Branch)',
    address:
      'R&K Sports Federation, Opposite Nishi Home Delites, Joggers Park, Gayatri Nagar, Thakur Complex, Kandivali East, Mumbai 400101',
    landmark: 'Opposite Nishi Home Delites, near Joggers Park, Thakur Complex',
    surface: 'Regulation 20x44 ft PCI outdoor courts with anti-glare LED floodlights',
    hours: 'Daily, 06:00 AM – 11:00 PM',
    mapUrl:
      'https://www.openstreetmap.org/search?query=Gayatri+Nagar+Thakur+Complex+Kandivali+East+Mumbai',
    highlights: [
      'Flagship outdoor floodlit academy courts',
      '100% AIPA-certified morning and evening coaching batches',
      'Drinking water, changing rooms, parking, first-aid, parent seating',
    ],
  },
  {
    id: 'pick-a-net',
    name: 'Pick-A-Net, Thakur Village',
    badge: 'Covered All-Weather Wing',
    shortLabel: 'Pick-A-Net (Thakur Village, Kandivali)',
    address:
      'Unit No. 6, Road No. 2, Singh Agri Estate, Phase 1, Thakur Village, Kandivali East, Mumbai 400101',
    landmark: 'Samta Nagar Road, opposite Basara Studio and Thakur Engineering College',
    surface: 'Covered monsoon-proof wing with cushioned high-grip acrylic surface',
    hours: 'Daily, 06:00 AM – 11:00 PM',
    mapUrl:
      'https://www.openstreetmap.org/search?query=Singh+Agri+Estate+Thakur+Village+Kandivali+East+Mumbai',
    highlights: [
      'Covered play running year-round through Mumbai monsoons',
      'Joint-friendly cushioned acrylic surface for consistent bounce',
      'Paddles and outdoor match balls available on court',
    ],
  },
];

export const STATS = [
  { value: '3+', label: 'AIPA-certified Mumbai coaches' },
  { value: '5+ yrs', label: 'Competitive playing and coaching background' },
  { value: '500+', label: 'Juniors, adults, and tour players trained' },
  { value: '50+', label: 'Mumbai events and clinics hosted' },
  { value: '4.9 ★', label: 'Verified Mumbai player review rating' },
];

export interface CoachProfile {
  key: 'sameer' | 'onkar';
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  portraitSrc: string;
  portraitWidth: number;
  portraitHeight: number;
  portraitAlt: string;
}

export const COACHES: CoachProfile[] = [
  {
    key: 'sameer',
    name: 'Sameer Shinde',
    role: 'Head Coach & Coordinator (AIPA Certified)',
    bio: 'Tournament-experienced AIPA-certified coach focused on sound fundamentals, disciplined footwork, and shaping each player around their natural strengths.',
    specialties: [
      'Singles Strategy',
      'Serve & Return Technique',
      'Tournament Preparation',
      'Footwork & Court Positioning',
      'Video Stroke Analysis',
    ],
    portraitSrc: '/assets/coaches/sameer-shinde.webp',
    portraitWidth: 533,
    portraitHeight: 760,
    portraitAlt: 'Head Coach Sameer Shinde holding a yellow outdoor pickleball',
  },
  {
    key: 'onkar',
    name: 'Onkar Gurav',
    role: 'Head Coach & Coordinator (AIPA Certified)',
    bio: 'Pairs the social energy of pickleball with sharp technical execution across group rotations, corporate clinics, and kitchen-line doubles strategy.',
    specialties: [
      'Doubles Strategy',
      'Group Coaching',
      'Corporate Events & Team Clinics',
      'Dinking & Kitchen / Net Play',
    ],
    portraitSrc: '/assets/coaches/onkar-gurav.webp',
    portraitWidth: 474,
    portraitHeight: 760,
    portraitAlt: 'Head Coach Onkar Gurav in pickleball coaching jersey',
  },
];

export interface BatchProgram {
  id: string;
  name: string;
  tier: string;
  duration: string;
  audience: string;
  focus: string;
  notes: string;
}

export const BATCHES: BatchProgram[] = [
  {
    id: 'junior',
    name: 'Junior Batch',
    tier: 'U12 / Ages 6–12',
    duration: '60\u00A0min',
    audience: 'Young beginners (broader academy welcomes ages 8 to 80)',
    focus: 'Hand-eye coordination, split-step agility, continental grip, clean volleys, and fair play.',
    notes: 'Small coach-to-player groups',
  },
  {
    id: 'beginner',
    name: 'Beginner Batch',
    tier: 'Rating 2.0–2.5',
    duration: '60\u00A0min',
    audience: 'First-time adults and working professionals',
    focus: 'Scoring, non-volley zone rules, reliable deep serves and returns, and guided social doubles.',
    notes: 'Paddles and balls included',
  },
  {
    id: 'intermediate',
    name: 'Intermediate Batch',
    tier: 'Rating 3.0–3.5',
    duration: '75\u00A0min',
    audience: 'Regular social players building consistency',
    focus: 'Third-shot drop vs. drive decision-making, transition resets under pace, and doubles coverage geometry.',
    notes: 'Live match patterns',
  },
  {
    id: 'advanced',
    name: 'Advanced Batch',
    tier: 'Rating 4.0–4.5',
    duration: '90\u00A0min',
    audience: 'Competitive club and league athletes',
    focus: 'Topspin roll dinks, erne setups, speed-up counter-attacks, stacking, and DUPR match play.',
    notes: 'High-tempo block',
  },
  {
    id: 'pro',
    name: 'Pro / Tournament Batch',
    tier: 'Rating 4.5+',
    duration: '120 min',
    audience: 'AIPA and PWR national tour entrants',
    focus: 'Video stroke breakdown, rapid hands battles, opponent pattern charting, and AIPA / PWR tournament prep.',
    notes: 'Video stroke analysis',
  },
];

export const COACHING_FORMATS = [
  {
    name: 'Group Coaching Batches',
    tag: 'Morning & Evening',
    detail:
      'Morning (07:00 AM – 10:00 AM) and evening (04:30 PM – 08:00 PM) Monday to Saturday cohorts with small coach-to-player ratios and 10 to 12 session packages.',
  },
  {
    name: 'Private & Semi-Private (1-on-1 / Duo)',
    tag: 'Custom Schedule',
    detail:
      'Targeted stroke mechanics, doubles-pair positioning, and video stroke and footwork analysis scheduled around your workday.',
  },
  {
    name: 'Demo & Skill Evaluation',
    tag: 'New Players',
    detail:
      'On-court rating session with an AIPA coach to place you in the exact batch from 2.0 Beginner through 4.5+ Pro.',
  },
];

export const EVENTS_LIST = [
  {
    id: 'mumbai-open',
    title: 'Mumbai Open & DUPR / PWR Rated Series',
    cadence: 'Seasonal tour weekends',
    detail:
      'Full-bracket competitive tournaments partitioned by verified skill tiers and officiated by certified pickleball referees.',
  },
  {
    id: 'friday-mixers',
    title: 'Friday Social Mixers & Drop-In Open Play',
    cadence: 'Weekly evenings under floodlights',
    detail:
      'Matched doubles rotations for solo sign-ups and pairs across R&K Thakur Complex and Pick-A-Net.',
  },
  {
    id: 'weekend-clinics',
    title: 'Weekend Warrior Skills & Strategy Clinics',
    cadence: 'Saturday & Sunday blocks',
    detail:
      'Focused 90-minute tactical labs on third-shot drops, transition zone resets, and doubles stacking.',
  },
  {
    id: 'corporate-offsites',
    title: 'Turnkey Corporate Leagues & Offsites',
    cadence: 'Custom group dates (16 to 100+ players)',
    detail:
      'End-to-end execution across Kandivali and Western Mumbai partner courts: crash clinics, paddles, balls, brackets, and certified referees.',
  },
  {
    id: 'junior-cups',
    title: 'Junior Development Cups',
    cadence: 'School term breaks',
    detail:
      'Age-grouped U12 and youth match days focused on scoring confidence, etiquette, and sportsmanship.',
  },
];

export interface ShopItem {
  id: string;
  name: string;
  category: 'Paddles' | 'Balls' | 'Accessories';
  spec: string;
  trialNote: string;
  priceLabel: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'carbon-pro-paddle',
    name: 'Raw Carbon Control Paddle',
    category: 'Paddles',
    spec: '16mm honeycomb core · Raw carbon face for soft dinks and third-shot drops',
    trialNote: 'Demo available with coaches at R&K Thakur Complex',
    priceLabel: 'Price on court',
  },
  {
    id: 'all-court-paddle',
    name: 'All-Court Hybrid Paddle',
    category: 'Paddles',
    spec: '14mm balanced swing weight · Built for fast kitchen counters and drives',
    trialNote: 'Demo available during evening batches',
    priceLabel: 'Price on court',
  },
  {
    id: 'beginner-kit',
    name: 'Academy Starter Paddle Pair',
    category: 'Paddles',
    spec: '2 composite paddles + 4 outdoor balls + carry sleeve',
    trialNote: 'Ready for Pick-A-Net and R&K weekend play',
    priceLabel: 'Price on court',
  },
  {
    id: 'match-balls',
    name: 'Outdoor 40-Hole Match Balls (6-Pack)',
    category: 'Balls',
    spec: 'Rotationally moulded tournament-weight outdoor pickleballs',
    trialNote: 'Same spec used in LPI Friday Mixers and DUPR opens',
    priceLabel: 'Price on court',
  },
  {
    id: 'grip-pack',
    name: 'High-Tack Overgrip & Edge Guard Pack',
    category: 'Accessories',
    spec: '3 perforated moisture-wicking overgrips + protective edge tape',
    trialNote: 'Fitted on court by Sameer or Onkar',
    priceLabel: 'Price on court',
  },
  {
    id: 'court-duffel',
    name: 'Two-Paddle Court Sling Bag',
    category: 'Accessories',
    spec: 'Insulated paddle sleeve, shoe compartment, and hydration pocket',
    trialNote: 'Order via WhatsApp for pickup at either court',
    priceLabel: 'Price on court',
  },
];

export const CLUB_VALUES = [
  {
    title: 'Passion for the Sport',
    rule: 'Every drill, clinic, and evening match night runs with high-energy on-court coaching.',
  },
  {
    title: 'Community First',
    rule: 'Ages 8 to 80 — juniors, working professionals, and seniors rotate on the same Kandivali East courts.',
  },
  {
    title: 'Continuous Growth',
    rule: 'Structured technical tracking takes players from first serve and continental grip to DUPR and PWR brackets.',
  },
  {
    title: 'Integrity & Fair Play',
    rule: 'Certified pickleball referees, accurate skill tiers, and clear rules keep every event fair.',
  },
];

export const AGE_GROUPS = [
  'Junior (6–12 yrs)',
  'Teen (13–17 yrs)',
  'Adult (18–45 yrs)',
  'Senior (46+ yrs)',
];

export const INQUIRY_TYPES = [
  'Book a Court',
  'Book a Coaching Session',
  'Event / Corporate Inquiry',
  'Pro Shop Gear / Paddle Demo',
  'General Academy Inquiry',
];

export const PREFERRED_SLOTS = [
  'Morning Batch (07:00 AM – 10:00 AM)',
  'Daytime Court Slot (10:00 AM – 04:30 PM)',
  'Evening / Floodlit (04:30 PM – 11:00 PM)',
  'Flexible / Need Coach Guidance',
];
