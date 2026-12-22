---
name: sports-theme-editorial
description: >
  Reusable, anti-cookie-cutter design system and architecture guide for light-first,
  editorial sports academies, racket clubs, coaching platforms, and athletic communities.
  Use when designing or redesigning a sports/fitness/club website that should feel sunlit,
  tactile, human-crafted, and distinct from generic dark neon AI templates.
---

# Sports Theme Design Skill (Editorial Light-First Athletic Architecture)

> **Scope:** Project-local reusable reference (`d:\Projects\LPI2\sports_theme_skill.md`).
> Follow the **principles, token roles, and variation rules** — NEVER clone one fixed layout, palette hex, or copy structure across different client brands.

---

## 1. Core Philosophy (Anti-Cookie-Cutter Guardrails)

1. **Derive, don't duplicate:** Every new sports brand must pick its own **anchored hue pair**, **court surface texture**, **layout sequence**, and **photography mood** before writing CSS.
2. **Sunlit & grounded by default:** Keep **70–80%** of the canvas on bright editorial light surfaces (paper white, chalk sage, warm ivory/cream, pale ice-blue) so real action photography and athletic energy breathe naturally. Reserve dark ground bands (1–2 per page) purely for contrast pacing and footer grounding.
3. **Optic brights live in physical objects & restrained pills:** Fluorescent ball-yellow, volt lime, or neon coral belong inside **photography, small brand-dot accents, or soft muted tints** — NEVER as glowing UI shadows, neon wireframe backgrounds, or SaaS hacker badges.
4. **Zero generic AI tropes (Strictly Forbidden):**
   - No dark-obsidian hero with glowing radial blobs or wireframe WebGL nets on a traditional sports club site.
   - No identical 3-column glassmorphic cards with `border-white/10` across every section.
   - No monospace (`JetBrains Mono`) hacker pills for normal human schedules/hours.
   - No drop shadows on static flat content cards — separate surfaces through **tonal background shifts** and **generous whitespace**.
   - No fake stats, stock placeholder quotes, or cliché marketing copy ("elevate your game", "unleash your potential", "world-class").

---

## 2. Procedural Token Engine (Pick Per Brand!)

Define semantic CSS tokens in `globals.css` (`@theme inline` + `:root`). Pick **ONE** palette archetype tailored to the sport's real surface (never hardcode one club's exact hexes for every project):

| Semantic Slot | Role | Archetype A: Tournament Grass / Sage | Archetype B: Clay / Heritage | Archetype C: Hard-Court Cobalt |
| --- | --- | --- | --- | --- |
| `--surface-canvas` | Main airy ground | `#FFFFFF` | `#FFFDF9` | `#FFFFFF` |
| `--surface-alt-1` | Secondary calm band | `#F3F8F3` (sage chalk) | `#FAF3E6` (warm cream) | `#EEF3F9` (ice chalk) |
| `--surface-alt-2` | Warm/tonal tile | `#FAF3E6` / `#EFE3CF` | `#EFE0CA` (sand) | `#E2EAF4` (court mist) |
| `--surface-tint` | Highlight card tint | `#ECFBE8` (soft mint) | `#F6E9DA` (soft peach) | `#E6F0FB` (soft sky) |
| `--surface-dark` | Contrast / footer band | `#0F2119` (deep forest) | `#1F0E0C` (espresso) | `#0E223D` (deep navy) |
| `--accent-primary` | Editorial headings/eyebrows | `#2D5634` (court olive) | `#713A2A` (roasted clay) | `#225596` (court blue) |
| `--accent-secondary` | Contrast tile / badge | `#5A2520` (terracotta) | `#2E4B37` (pine) | `#A56B3B` (tan/clay) |
| `--pill-accent` | Soft accent CTA pill | `#D0F2BB` (dark ink!) | `#F5E2C8` (dark ink!) | `#CFE4FF` (dark ink!) |
| `--ink-primary` | Body headings & text | `#111B16` | `#1C1412` | `#0F1B2B` |
| `--ink-muted` | Body paragraphs | `#4E5B54` | `#5C4C44` | `#4C5B6E` |
| `--ink-soft` | Two-tone 2nd-line heading | `#56635C` (AA ≥5.7:1) | `#635550` | `#4E5D70` |
| `--sport-object` | Ball / seam / micro-dot | `#DCE84B` (optic yellow) | `#DCE84B` | `#E4B343` (amber/brass) |

**Contrast Mandate:** Body text on light surfaces must achieve **≥ 7:1** contrast where possible (minimum WCAG AA `4.5:1`). Accent pills with light fills (`--pill-accent`) must always carry `--surface-dark` ink.

---

## 3. Typography Pairing Engine

Never repeat the same exact font duo for unrelated clients blindly — choose **1 athletic display font + 1 human neo-grotesk body font** from Google Fonts (`next/font/google`, self-hosted):

- **Display Slot (Condensed Athletic Poster / Uppercase):**
  - *Option 1:* `Barlow Condensed` (500–800) — flat-sided, crisp, modern court signage feel.
  - *Option 2:* `Oswald` or `Bebas Neue` — tighter, louder club poster presence.
  - *Option 3:* `Anton` / `Syne` — extreme display impact for streetwear/boxing/streetball clubs.
  - *Usage:* Hero poster headline (`clamp(52px, 10–12vw, 148px)`, `leading: 0.86–0.94`), section callout cards, program banners, giant faint watermarks, cropped footer wordmarks.
- **UI & Editorial Body Slot (Human Geometric Neo-Grotesk):**
  - *Option 1:* `DM Sans` (400–700) — warm, approachable, clean athletic clarity.
  - *Option 2:* `Instrument Sans` or `Work Sans` — slightly wider technical club feel.
  - *Option 3:* `Manrope` — crisp friendly youth/community vibe.
  - *Usage:* Navigation, paragraphs (`15px–16.5px`, `leading: 1.6–1.7`), buttons, forms, metadata, tabular numbers (`font-variant-numeric: tabular-nums`).

**Signature Typographic Devices (rotate 2–3 per project so sites feel bespoke):**
1. **Two-tone staggered headings:** Line 1 in `--ink-primary`, line 2 indented (`sm:pl-8` to `sm:pl-20`) in `--ink-soft`.
2. **Depth-layered poster hero:** Giant condensed uppercase headline stretching full width at the top of a sunlit court photo (optionally positioned behind a subject cutout).
3. **Oversized background watermark:** Low-opacity (`#E6ECE6` on white) edge-to-edge condensed text sitting behind coach/testimonial cards.
4. **Monumental cropped footer wordmark:** Full-width uppercase sport/brand word bleeding ~12–15% past the bottom edge of a rounded inset photographic footer card.
5. **Restrained eyebrows:** `10.5–11.5px` uppercase, `0.12–0.14em` tracking, colored `--accent-primary` (never neon pill soup).

---

## 4. Layout Rhythm & Variation Matrix (Avoid Identical Sites!)

Every page must alternate **surface color** and **layout geometry** between consecutive bands so the user never scrolls past two identical grids in a row.

### Reusable Hero Variants (Pick ONE per client!)
- **Variant A — Framed Sunlit Cover:** Rounded `22px` full-bleed daylight action photo inside a thin white frame, giant top poster H1, bottom-left condensed subhead + cream pill CTA, bottom-right frosted focus card.
- **Variant B — Magazine Editorial Split:** Pure white/cream ground, left oversized two-tone heading + dual pill CTAs + clean horizontal stats, right `4/5` portrait athlete photo.
- **Variant C — Chamfered Scoreboard Cover:** Asymmetric photo band with subtle horizontal hairline index labels (`01 TRAINING · 02 COURTS · 03 OPEN PLAY`) and compact glass focus toggle.

### Reusable Middle-Section Modules (Shuffle order & corner radius!)
- **Story / Intro Band:** Staggered two-tone H2 + asymmetric `4/5/3` photo/copy/offset-detail row with generous whitespace.
- **Sharp Flat Bento (4–6px radius):** 3-column asymmetric tile mix (sand/cream + sage/mist + 1 tall `row-span-2` center action photo + 1 deep dark tile + 1 terracotta/accent tile). Embellish 1–2 flat tiles with delicate **2–4px white SVG sport-geometry line-art watermarks** (court lines, net grid, seam arc, track curve — adapted to the sport!).
- **Alternating Zig-Zag Program Showcase:** Giant colored `.font-poster` titles flanked by a small physical-object glyph (ball, shuttle, puck, crest) + `16/10` rounded photos with a centered bottom overlay pill CTA and alternating left/right editorial blurbs.
- **Watermark Coach/Staff Trio:** 3 cards overlapping an edge-to-edge faint display watermark; raise the center card (`lg:-mt-6`) in `--surface-dark` for visual hierarchy.
- **Dark Contrast Proof Band:** `--surface-dark` background housing light-tinted `--surface-tint` cards with large `tabular-nums` stat numerals, thumbnail photo squares, and concise verified proof copy.
- **Tumbled-Pills Footer Callout:** Rounded dark-tint card filled with slightly rotated (`-3deg` to `+3deg`) category pills paired with an inset rounded photographic card and cropped display wordmark.

### Deliberate Radius Contrast
Pick either **Cohesive Soft** (`16–26px` everywhere) or **Mixed Editorial** (`4–6px` sharp flat bento/calendar tiles juxtaposed with `18–26px` photo frames and `999px` pill buttons). Never mix randomly within the same row.

---

## 5. Page-by-Page Structural Blueprints

Adapt section count and order to each client's actual content (do NOT force unused sections):

- **Header (`fixed`, `76px` height):** Minimal 3-zone bar (`2–3 links left` | `centered compact mark + wordmark` | `1–2 links + 1 pill CTA right`). Transparent light ink over a dark/photo hero, transitioning smoothly to frosted `bg-white/92` (`backdrop-filter: blur(12px)`) once scrolled. Full-height warm cream/light mobile drawer with large condensed links + bottom primary pill CTA.
- **Home:** Hero → Intro/Story → Venue/Facility Bento → Program Pathway (Zig-Zag or asymmetric triad) → Coaches/Team → Proof/Community dark band → Inset Photo Footer.
- **About:** Light split `SubpageHero` → Coaches/Founders asymmetric cards → Dark 5-col tabular stats strip → 2×2 tonal checkerboard Values grid + venue photo.
- **Academy / Programs:** White split hero → Interactive filterable cohort grid (`SegmentedFilter` + animated card layout) → Formats stack (middle card dark for hierarchy) + 3-step method panel → Venue comparison pair.
- **Events / Schedule:** Sage split hero → Rotating tonal sharp-corner (`6px`) calendar tiles with `SegmentedFilter` → Dark turnkey corporate/group showcase split.
- **Shop / Gear:** Cream split hero → Filterable catalog cards (clean photo-or-spec layout with direct inquiry/demo CTAs) → 3-step demo/pickup explainer band.
- **Contact:** Sage split hero → Branch cards (address, hours, map links) → Direct coordinator / social desk cards (private WhatsApp desk button + social, no exposed `tel:` numbers) → Warm cream band holding full inline booking form card + venue photo + dark operating schedule `<dl>` → raw-HTML FAQ block.
- **Credits / Attribution:** Simple editorial header + horizontally scrollable clean table (`min-w-[680px]`, `overflow-x-auto`) disclosing stand-in photo credits.
- **Persistent Conversion Bubble:** Fixed bottom-right refined `--surface-dark` pill (`46–50px` tall) with soft `--pill-accent` icon circle — opens accessible modal dialog (`max-height: 92svh`, `overflow-y: auto`) without obscuring navigation.

---

## 6. Consistent Icon System — Font Awesome Free (`fontawesome.com/ai`)

Never mix random inline hand-drawn arrow/UI `<svg>`s with raw Unicode arrows (`→`, `↗`, `★`). Use **only free open-source Font Awesome packages**:

```bash
npm install @fortawesome/fontawesome-svg-core @fortawesome/react-fontawesome @fortawesome/free-solid-svg-icons @fortawesome/free-regular-svg-icons @fortawesome/free-brands-svg-icons
```

**Mandatory Next.js SSR Setup (prevents giant unstyled SVG flash!):**
1. In `src/app/layout.tsx`:
   ```ts
   import '@fortawesome/fontawesome-svg-core/styles.css';
   import { config } from '@fortawesome/fontawesome-svg-core';
   config.autoAddCss = false;
   ```
2. Centralize all imported icons in `src/lib/icons.ts` (tree-shaken ES imports — never load the full CDN stylesheet!).
3. **Standard Mapping Conventions:**
   - Navigation / Modals: `faBars`, `faXmark`, `faChevronDown` (custom styled `<select>` chevrons with `appearance-none pr-10`)
   - Actions & Links: `faArrowRight` (internal/primary), `faArrowLeft` (back), `faArrowUpRightFromSquare` (external/maps/new tab)
   - Brand & Channels: `faWhatsapp` (`brands`), `faInstagram` (`brands`), `faPhone`, `faEnvelope`
   - Sports & Metadata: `faClock` (hours/duration), `faLocationDot` / `faMapLocationDot` (venues/maps), `faCalendarDays` (cadence/events), `faTrophy` (tournaments), `faUsers` (groups/capacity), `faUserTie` (coaches), `faCertificate` / `faShieldHalved` (verified/weather-proof), `faCircleCheck` (feature lists), `faStar` (ratings — pair with numeric score!), `faBagShopping` / `faStore` (gear/shop), `faCircleInfo` (attribution/notes).
4. **Never** place Pro-only icons (`fa-*` from `@fortawesome/pro-*`), **never** put Tailwind display utilities (`hidden`, `sm:hidden`, `flex`) directly on `<FontAwesomeIcon>` (Font Awesome's unlayered `.svg-inline--fa { display: var(--fa-display, inline-block); }` overrides `@layer utilities` — always wrap responsive icons in a `<span>`!), and keep custom SVGs strictly for **brand logo marks** and **sport-geometry background watermarks**.

---

## 7. Smooth Scrolling — Lenis (`darkroomengineering/lenis`)

Use the official free `lenis` package (NOT the deprecated `@studio-freight/react-lenis`):

```bash
npm install lenis
```

**Integration Checklist:**
1. Create `'use client'` `LenisProvider.tsx` importing `ReactLenis` from `'lenis/react'` and `'lenis/dist/lenis.css'`.
2. **Disable `scroll-behavior: smooth;`** on `html` in `globals.css` (otherwise CSS smooth scrolling fights Lenis).
3. Respect accessibility: check `window.matchMedia('(prefers-reduced-motion: reduce)')` and bypass `<ReactLenis>` when reduced motion is enabled.
4. Recommended calm athletic tuning: `options={{ lerp: 0.1, duration: 1.1, smoothWheel: true, anchors: true }}`.
5. **Prevent scroll hijacking inside overlays:** Add `data-lenis-prevent` on **every** scrollable modal backdrop, modal body, and mobile menu drawer, AND call `lenis?.stop()` / `lenis?.start()` via `useLenis()` when modals or full-screen drawers open/close.

---

## 8. 60fps Motion Architecture — Free Tools Only (`motion/react`)

Use **`motion`** (the modern React 19 successor to `framer-motion`, imported from `'motion/react'`) — zero paid plugins, zero GSAP Club dependencies.

```bash
npm install motion
```

**Wrap Root Layout:** `<MotionConfig reducedMotion="user">` guarantees automatic compliance with OS accessibility preferences.

**4 Required Layers:**
1. **Route Transitions (`src/app/template.tsx`):** Lightweight GPU fade/slide (`initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} duration: 0.36`, zero CLS). Never leave competing CSS `@keyframes` on hero H1s that double-animate on mount.
2. **Section Scroll Reveals (`MotionPrimitives.tsx`):** Shared `RevealBlock`, `RevealStagger`, `RevealItem` helpers using `whileInView`, `viewport={{ once: true, amount: 0.15 }}`, `opacity: 0 -> 1`, `y: 16–18 -> 0`, `duration: 0.45–0.5s`, easing `[0.22, 1, 0.36, 1]`.
3. **Micro-Interactions & Stateful Transitions:**
   - Buttons & floating CTA: `whileHover={{ scale: 1.02 }}`, `whileTap={{ scale: 0.98 }}` (`160ms`).
   - Cards & bento tiles: subtle `whileHover={{ y: -3 }}` + image zoom `scale(1.035)` via CSS transform.
   - Modals, drawers, errors, and status banners: wrap conditional renders in `<AnimatePresence>` for smooth mount AND unmount.
   - Active tabs & nav underlines: use **`layoutId`** shared-element indicators (`SegmentedFilter` gets a **unique `layoutId` per instance**; desktop nav shares `layoutId="header-active-link"`).
4. **Performance Guardrails:** Animate **GPU-composited properties ONLY** (`transform`, `opacity`). Never animate `width`, `height`, `top`, `left`, or layout padding directly. Keep micro-interactions `150–250ms` and reveals `400–600ms`.

---

## 9. Brand Logo & Mark Workflow (`kaankiziltug/logo-design-skill`)

1. **Choose mark type strategically:** Multi-word sports academy names (> 10 chars) shrink poorly as bare wordmarks, and detailed emblems blur below `24px`. Prefer a **Combination Mark** (compact square geometric **Symbol/Monogram** + clean text lockup) so the mark scales cleanly from `16px` favicon and paddle-grip caps up to jerseys and court banners.
2. **Black-first geometry & craft pass:**
   - Build `viewBox="0 0 256 256"` monochrome concepts first (`#111111` on white), zero `<text>`, zero filters, exact geometric angles (0/30/45/60/90°), real `fill-rule="evenodd"` holes.
   - **Audit every draft visually & programmatically** (`svg_audit.py`, `render_png.py`, `concept_sheet.py` greyscale 64/32/16px tests). Watch for accidental reading failures (e.g., `P` reading as `D`, `T`+circle reading as a stick figure).
   - Export full kit (`export_variants.py`): full-color master, pure black, pure white, brand mono, square app-icon, `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `site.webmanifest`.
3. **Unique SVG gradient IDs:** Any decorative multi-instance inline SVG (like a ball glyph rendered multiple times on one page) MUST generate its `<linearGradient>` / `<radialGradient>` ID via React `useId()` to prevent broken renders or duplicate DOM IDs.

---

## 10. Multi-Aspect-Ratio QA Checklist

Before shipping any sports website built with this skill, test in headless Chromium across all 10 viewports:
- **Phones:** `320×568` (SE/compact), `375×812`, `390×844`, `430×932`, and `844×390` (landscape!)
- **Tablets:** `768×1024` (portrait), `1024×768` (landscape)
- **Desktops:** `1280×720` (16:9), `1440×900` (16:10), `1920×1080` (widescreen)

Verify on **every** route & viewport:
- `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal overflow).
- Header never wraps links or crowds mobile hamburger/wordmark; mobile drawer opens full-height with smooth `AnimatePresence` and locks background Lenis scroll.
- Fixed booking bubble never blocks primary hero CTAs or form submit buttons at `320px` and `844×390` landscape.
- Giant display headlines (`clamp(...)`) and cropped footer wordmarks never clip awkwardly or trigger horizontal scrollbars.
- Every image loads (`naturalWidth > 0`) with natural aspect ratio (no stretching) and crisp contrast overlays.
- Every Font Awesome SVG renders at intended size (no unstyled flash, zero missing icons).
- Modals, drawers, `SegmentedFilter` `layoutId` pills, and form validation/redirect E2E pass with `0` console errors and `0` page errors.
- `prefers-reduced-motion` disables Lenis smoothing and respects `<MotionConfig reducedMotion="user">`.

---

## 11. Living Refinements Log (Readability, Scrollbar, Loader & Deployment)

Keep this section updated whenever visual or UX refinements are applied to a project using this skill:

- **High-Visibility Readability Scale (`×1.15` Comfortable Tier):**
  - Base `body` text **`20px`**, `line-height: 1.62`.
  - Container widened from `1280px` → **`1360px`** (`--lpi-container`), modal widened from `620px` → **`680px`** (`padding: 32px`, `field-grid gap: 18px`), header height `68px` → **`76px`**, and focus hero card `max-w-[460px]`.
  - Buttons / pill CTAs scaled to **`17–18.5px`** (`min-height: 46–52px`, generous horizontal padding `22–28px`), segmented filter tabs **`17px`**, form labels **`17px`** / inputs **`18.5px`** (`min-height: 52px`), floating bubble **`18px`** (`height: 56px`, mobile `50px` / `16.5px`).
  - All prose, eyebrows, card metadata, and sub-headings scaled cleanly by **`×1.15`** (keeping giant full-width poster headlines inside viewport bounds and keeping Font Awesome icons balanced). On tablet (`768px`), switch 3-column contact/handle card rows with long handles or email addresses to `md:grid-cols-2 lg:grid-cols-3` with `min-w-0 break-words` so tablet viewports never widen past `768px`.
- **Thick Brand-Palette Scrollbar on Transparent Track:**
  - Hide gray gutter backgrounds, track pieces, corners, and arrow buttons completely (`background: transparent`, `::-webkit-scrollbar-button { display: none; }`).
  - Use a **prominent `18px` scrollbar width** (`border: 3px solid transparent; background-clip: content-box;` → thick `12px` visible rounded thumb) colored strictly from the site's dark primary palette (`var(--lpi-forest)` `#0f2119`, hover `var(--lpi-olive)` `#2d5634`).
  - Firefox fallback: `@supports not selector(::-webkit-scrollbar) { * { scrollbar-width: auto; scrollbar-color: var(--lpi-forest) transparent; } }`.
- **Branded Initial Page Loader (`PageLoader.tsx`):**
  - Warm cream full-screen overlay (`z-[100]`) with subtle sport-court SVG lines, centered animated square monogram (`116px`), **`260px` synchronized `scaleX` loading bar with the sport ball riding directly *over* the rail center** (rotating & gently hopping via one `MotionValue`, zero React re-renders per frame), bold condensed tagline directly beneath (`"Let's Pick-A-Ball"`), `lenis.stop()/start()`, and instant skip under `prefers-reduced-motion: reduce`.
  - **Performance Guardrail (Pure-CSS Frame-0 Compositor + Session Skip):** Run the loader animation purely with CSS `@keyframes` (`transform`/`opacity` only, ~`920ms` total) so it starts instantly on frame 0 without waiting for React/Motion JS hydration on Slow 4G. Mark `html[data-lpi-seen="1"]` via a synchronous inline `<head>` script reading `sessionStorage` (with `suppressHydrationWarning` on `<html>`) so repeat navigations/reloads never show the loader. Keep `Template.tsx` initial SSR/hydration render at `opacity: 1` (flip `hasCompletedInitialHydration` strictly inside `useEffect`, never during render!) so route transitions animate smoothly without hurting LCP or risking frozen `opacity: 0.001` hydration mismatches.
- **Collision-Free Responsive Filters (`SegmentedFilter.tsx`):**
  - Never use `display: inline-grid; grid-auto-flow: column; grid-auto-columns: minmax(0, auto)` with `white-space: nowrap` — columns squeeze narrower than button labels on mobile and collide.
  - On `< md` (`< 768px`), render wrapped standalone pill chips (`flex flex-wrap gap-2`, `min-h-[44px]`, full `17px` readable text, zero font shrinking or horizontal cutoff). On `>= md`, render the sleek single-row editorial capsule (`md:inline-flex md:flex-nowrap md:rounded-full md:bg-[#eef3ec] md:p-1`). Give `.lpi-pill-*` `line-height: 1.2` and `padding-block: 10px` so wrapped mobile CTAs never collide vertically, and keep `pb-24 sm:pb-10` on the footer so the floating bubble never traps bottom links.
- **WCAG AA Contrast, A11y & Direct WebP Pipeline:**
  - Two-tone muted headings on light paper/sage/cream use `#56635c` (`5.71:1–6.30:1`, replacing low-contrast `#85908a` / `#7d8882` `3.1–3.6:1`). Render decorative faint display watermarks (`#e6ece6` behind cards) as inline `<svg aria-hidden="true">` rather than `<p>` text so Lighthouse/axe never flags text contrast. Always start `aria-label` strings with the button's exact visible text (`label-content-name-mismatch`).
  - Pre-generate responsive `.webp` variants (`480w`/`768w`/`960w`/`1280w` + `200w` thumbnails for `HeroFocusCard` and square proof cards + `1200×630` OG JPEG) via `sharp`, served directly on `<img>` (`PhotoImg.tsx` with `thumb` mode) so Next.js preloads the exact WebP hero without duplicate JPG+WebP downloads. Pass accurate `sizes` on every image slot.
  - Trim unused display font weights and declare modern `browserslist` targets in `package.json` to avoid legacy JS polyfills.
- **Privacy-Hardened WhatsApp Desk & SEO/AEO Foundations:**
  - Never expose personal coach phone numbers in visible text, `tel:` links, `<a href="https://wa.me/...">`, JSON-LD `telephone`, `meta`, or `llms.txt`. Route both booking form submissions and direct coach buttons through a client-only redirect helper (`src/lib/whatsapp.ts`) on user interaction.
  - Ship `public/robots.txt` (welcoming `Googlebot`, `Bingbot`, and AI retrieval crawlers while disallowing unused kit directories), `src/app/sitemap.ts` (`force-static`), `public/llms.txt`, `max-snippet: -1` / `max-image-preview: large` metadata, canonical URLs, JSON-LD `@graph` (`WebSite`, `SportsActivityLocation`, `Person`, `Course`, `EventSeries`, `Product`, `BreadcrumbList`, `FAQPage`), and matching raw-HTML `<details>/<summary>` FAQ blocks (`FaqSection.tsx`) with zero JS required for AI extraction.
- **Next.js 15 Clean Build & Dev Hygiene:**
  - Hide the bottom-left dev indicator badge via `devIndicators: false` in `next.config.ts`.
  - Set `metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://your-domain.com')` alongside `.env.production` and `.env.local` so Open Graph / Twitter share previews resolve to absolute live-site URLs with zero build warnings. Fix `site.webmanifest` icon paths to match `/assets/logo/icon-*.png`.
- **Dark Mode Toggle (`next-themes` + Tailwind CSS v4) & Universal Favicon:**
  - Use **`next-themes`** (`attribute="class"`, **`defaultTheme="light"`**, **`enableSystem={false}`**, `suppressHydrationWarning` on `<html>`) paired with Tailwind v4's **`@custom-variant dark (&:where(.dark, .dark *));`** so **every first-time visitor strictly sees Light mode** even if their OS uses dark mode, while users who click the toggle persist their explicit choice in `localStorage` with zero reload flash.
  - Derive dark mode strictly from the brand's own athletic palette—never `#000000` neon slop: deep night-court canvas `#0b1611`, deep sage `#102019`, warm dusk-espresso `#181511` / `#231b15` (preserving cream/sand warmth), pine cards `#13261d` / `#152d22`, anchor forest `#07100c`, ink `#eef4ee` / `#c2d0c7`, muted 2nd-line headings `#9cb1a5`, soft mint CTAs `#d0f2bb` with `#0f2119` ink, and olive-green scrollbar thumb `#3d7247` (`hover: #a8e28c`) on transparent track.
  - Place `ThemeToggle` at the **true top-right corner** inside a full-width header row (`w-full px-4 sm:px-6 lg:px-8`). On `< 640px`, render a `40×40` circular mirror of the left hamburger; on `>= 640px`, render an exact **`72×40` two-slot CSS grid (`grid-cols-2`, `p-[3px]`, two `32×32` cells)** with a single `32×32` sliding thumb (`translate-x-0` ↔ `translate-x-8`) and **one** `faSun` / `faMoon` icon centered inside each cell (never render duplicate background + thumb icons that collide or peek out!).
  - **Silky Theme Transitions:** Do NOT pass `disableTransitionOnChange` to `next-themes`. Use the native View Transitions API (`document.startViewTransition` + `flushSync`) to animate a `540ms` radial `clipPath` circle wave expanding from the toggle button center on `::view-transition-new(root)`, with a scoped CSS cross-fade fallback (`.lpi-theme-fade`) for non-VT browsers and instant switch under `prefers-reduced-motion: reduce`. Flip `BrandMark` via CSS SVG classes (`dark:fill-[#fffdf8]`) so logos swap before hydration.
  - **Universal SERP & Dark-Tab Favicon:** Use a dark `#0f2119` rounded square badge with a subtle pale `#d0f2bb` outer rim so it stays crisp on both white Google SERPs and dark browser tabs. Declare **clean, non-query-string** URLs matching Google Search's favicon guidelines: `48/96/144/192` PNGs + root `/favicon.ico` (16/32/48) + `/favicon.svg` + `180×180` `apple-touch-icon.png`, and explicitly allow `Googlebot-Image` in `robots.txt`.
- **Partner-Backed Pro Shop Grid (`/shop`):** Use `1:1` studio image framing matching each photo's backdrop tone (`#f2f5f2` light cyclorama vs `#0e1e2e` dark court), desktop-only hover cross-fade to kit/spec orientation (`opacity`, `340ms`), clean HTML spec chips (never unreadable poster text baked into images), `% OFF` pill + strikethrough MRP + savings badge, and WhatsApp-only inquiry (zero cart/checkout).
- **Mobile-First Product Detail Pages (`/shop/[slug]`):** Pair a CSS scroll-snap swipe gallery + `1 / N` counter + labeled thumbnails (never 20+ wrapping dots) with above-the-fold freebies and pickup trust boxes, plus a sticky bottom mobile inquiry bar paired with `hidden lg:inline-flex` suppression of the floating global bubble on `/shop/[slug]` so zero widgets overlap.
- **Dark-Mode-Safe Partner Logo Plate:** Always place dark-ink third-party partner wordmarks inside a crisp `bg-white rounded-[16px]` plate (`border border-[#111b16]/6`, zero drop shadow) so they remain razor sharp across both strict Light default and Dark modes.
- **WhatsApp Rich Product Previews:** Always include the live `https://` product URL as a standalone line inside `wa.me/?text=...`, allow `WhatsApp` & `facebookexternalhit` in `robots.txt`, and generate branded **`1200×630` JPEG (`< 200 KB`)** `og:image` cards (never rely solely on WebP for WhatsApp scrapers!).
- **Legacy Route Consolidation (`vercel.json`):** Static exports ignore `next.config.ts` `redirects()`; always ship permanent redirects in `vercel.json` when replacing an older site (e.g. `/court`, `/courts`, `/coach`).
- **Transparent Coach Cutouts:** Remove studio backdrops cleanly with border-connected chroma matting + halo despill, display each portrait **once** (no duplicating the exact same headshot across Home + About + Contact), and seat cutouts flush on a subtle card baseline divider (`object-contain object-bottom`).
