# Lets Pickleball India (`pikluu.com`)

Website for **Lets Pickleball India (LPI)** — an AIPA-certified pickleball coaching academy and club operating in **Kandivali East, Mumbai**.

Built as a fast, light-first editorial static site with Next.js 15 (App Router, `output: 'export'`), React 19, Tailwind CSS v4, Lenis smooth scrolling, Motion animations, Font Awesome Free icons, Vercel Web Analytics, and Vercel Speed Insights.

---

## Live & Branches

- **Production Domain:** `https://pikluu.com`
- **Main Branch:** **R&K Thakur Complex** — Regulation 20×44 ft PCI outdoor courts with anti-glare LED floodlights (R&K Sports Federation, Opposite Nishi Home Delites, Joggers Park, Gayatri Nagar, Thakur Complex, Kandivali East, Mumbai 400101)
- **Covered All-Weather Wing:** **Pick-A-Net, Thakur Village** — Monsoon-proof covered wing with cushioned high-grip acrylic surface (Unit No. 6, Road No. 2, Singh Agri Estate, Phase 1, Thakur Village, Kandivali East, Mumbai 400101)
- **Hours:** Courts open daily `06:00 AM – 11:00 PM` · Coach desk `07:00 AM – 10:00 PM`
- **Instagram:** [@letspickleball_india](https://instagram.com/letspickleball_india)

> **Privacy note:** Personal coach phone numbers are intentionally kept out of static HTML, `tel:` links, `<a href="https://wa.me/...">` attributes, JSON-LD, `llms.txt`, and this README. Booking and direct coach buttons open WhatsApp client-side on user interaction only.

---

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Editorial hero, academy story, Kandivali East branch bento, program pathway, coaches, trust band, and FAQ |
| `/about` | Head coaches (Sameer Shinde & Onkar Gurav), AIPA credentials, club stats, and standards |
| `/academy` | Filterable coaching batches (`Junior U12` → `Pro 4.5+`), coaching formats, 3-step method, branches, and FAQ |
| `/events` | Filterable event calendar (DUPR/PWR tournaments, Friday mixers, weekend clinics, junior cups, corporate leagues) |
| `/shop` | Filterable pro shop catalog (raw carbon & hybrid paddles, match balls, accessories) with on-court demo flow |
| `/contact` | Branch cards with OpenStreetMap links, private WhatsApp coach desk buttons, full booking form, operating schedule, and FAQ |
| `/credits` | Wikimedia Commons attribution table and replacement notes for stand-in photography (`noindex`) |
| `/sitemap.xml` | Static XML sitemap generated from `src/app/sitemap.ts` |

---

## Key Features

- **Persistent WhatsApp Booking Bubble:** Floating bottom-right `Book & Inquire` button (`Book` on narrow phones) opens an accessible modal (`role="dialog"`, Escape support, Lenis scroll lock) redirecting filled inquiries directly to WhatsApp—no email step.
- **Collision-Free Responsive Filters:** `SegmentedFilter` renders wrapping full-size (`17px`) pill chips on phones (`< 768px`) and a single-row capsule with shared-element `layoutId` transitions on tablets and desktops (`>= 768px`).
- **Branded Pure-CSS Loader:** Frame-0 compositor `@keyframes` curtain featuring the `LP.` logo mark, synchronized loading bar, rolling perforated pickleball directly over the rail, and `"Let's Pick-A-Ball"` tagline. Skipped automatically on repeat session loads and under `prefers-reduced-motion: reduce`.
- **Smooth Scrolling & 60fps Motion:** `Lenis` (`lerp: 0.1`, `data-lenis-prevent` on modals/drawers) paired with `motion/react` (`<MotionConfig reducedMotion="user">`, scroll reveals, `<AnimatePresence>` dialogs/filters, and zero-LCP-delay client route transitions).
- **Custom Brand Logo Kit:** `Frame LP` combination mark in `public/assets/logo/` with SVG, black/white/mono variants, `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, PWA icons, and `site.webmanifest`.
- **High-Visibility Theme & Scrollbar:** `×1.15` readable typography scale (`20px` base body, `1360px` container), WCAG AA contrast, and an `18px` dark-forest (`#0f2119`) scrollbar thumb on a transparent track.
- **Observability:** `@vercel/analytics` (`<Analytics />`) and `@vercel/speed-insights` (`<SpeedInsights />`) wired in `src/app/layout.tsx`.

---

## SEO, AEO & Privacy

- **`public/robots.txt`:** Welcomes `Googlebot`, `Bingbot`, and AI retrieval/search crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `meta-webindexer`, etc.) while blocking unused asset directories and linking `https://pikluu.com/sitemap.xml`.
- **`src/app/sitemap.ts`:** Static sitemap covering all 6 primary routes.
- **`public/llms.txt`:** Structured factual overview for AI agents (no phone numbers).
- **Structured Data (`src/data/seo.ts` + `src/components/JsonLd.tsx`):** Validated JSON-LD `@graph` (`WebSite`, `SportsActivityLocation` for both Kandivali East branches, `Person`, `Course`, `EventSeries`, `Product`, `BreadcrumbList`, and `FAQPage` matched 1:1 to raw-HTML `<details>/<summary>` accordions).
- **Metadata:** Per-page titles, descriptions, canonical URLs, `en_IN` Open Graph tags (`og-lpi-kandivali.jpg`), Twitter cards, and `max-snippet: -1` / `max-image-preview: large`.

> **Static-site privacy caveat:** Because the site exports statically (`output: 'export'`), opening WhatsApp via `wa.me` inevitably exposes the destination number inside the visitor's WhatsApp app. To hide a personal number even from visitors, use a dedicated **WhatsApp Business number** or route submissions through a serverless backend / WhatsApp Business Cloud API.

---

## Lighthouse Results (Production Static Export, Gzipped)

| Metric | Desktop | Mobile (Slow 4G Lab) |
| --- | :---: | :---: |
| **Performance** | `98` | `86` |
| **Accessibility** | `100` | `100` |
| **Best Practices** | `100` | `100` |
| **SEO** | `100` | `100` |
| **LCP** | `1.0 s` | `3.9 s` |
| **TBT** | `0 ms` | `150 ms` |
| **CLS** | `0` | `0.01` |
| **Speed Index** | `0.8 s` | `2.3 s` |

Images are pre-generated responsive `.webp` variants (`480w`/`768w`/`960w`/`1280w` + `200w` thumbnails) served directly on `<img>` for fast preloading, alongside `experimental.inlineCss: true` and modern `browserslist` targets.

---

## Tech Stack

- **Framework:** Next.js `15.5` (App Router, static export to `out/`)
- **UI & Styling:** React `19`, Tailwind CSS `v4` (`@theme inline`), `Barlow Condensed` + `DM Sans` (`next/font/google`)
- **Icons:** Font Awesome Free (`solid`, `regular`, `brands`) via centralized `src/lib/icons.ts` (`config.autoAddCss = false`)
- **Motion & Scroll:** `motion` (`motion/react`), `lenis` (`lenis/react`)
- **Telemetry:** `@vercel/analytics`, `@vercel/speed-insights`

---

## Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── img/             # Responsive WebP + fallback JPGs, OG image, credits.json
│   │   └── logo/            # Frame LP SVG/PNG/ICO kit & site.webmanifest
│   ├── favicon.svg
│   ├── llms.txt
│   └── robots.txt
├── src/
│   ├── app/                 # App Router pages (/, /about, /academy, /events, /shop, /contact, /credits, sitemap.ts)
│   ├── components/          # Header, Footer, PageLoader, BookingModal/Form, SegmentedFilter, FaqSection, JsonLd, Motion/Lenis
│   ├── data/                # academy.ts (branches, batches, coaches, events, shop) & seo.ts (FAQs, JSON-LD)
│   └── lib/                 # icons.ts (FA Free registry) & whatsapp.ts (client-only WhatsApp redirect helper)
├── sports_theme_skill.md    # Reusable light-first editorial sports design system & living refinements log
├── .env.production          # NEXT_PUBLIC_SITE_URL=https://pikluu.com
└── next.config.ts           # output: 'export', devIndicators: false, inlineCss: true
```

---

## Local Development & Deployment

### Prerequisites
- Node.js `20+` (or `22+` / `24+`) and `npm`

### Commands

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Build static production export into out/
npm run build
```

### Environment Variable
Set `NEXT_PUBLIC_SITE_URL` (already configured in `.env.production` for live previews and canonicals):

```env
NEXT_PUBLIC_SITE_URL=https://pikluu.com
```

### Deploying to Vercel
Push to `main` — Vercel detects Next.js automatically, builds the static export, serves `https://pikluu.com`, and collects **Web Analytics** and **Speed Insights** events once visitors navigate the deployed site.

### Replacing Stand-In Photography
All current court images in `public/assets/img/` are licensed Wikimedia Commons stand-in photos credited on `/credits` (`src/app/credits/page.tsx`). When replacing them with real photos from R&K Thakur Complex and Pick-A-Net, regenerate matching responsive `.webp` variants and update `src/data/academy.ts`.
