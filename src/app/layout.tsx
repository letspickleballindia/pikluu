import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, DM_Sans } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import { BookingProvider } from '@/components/BookingContext';
import { BookingBubble } from '@/components/BookingBubble';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { LenisProvider } from '@/components/LenisProvider';
import { PageLoader } from '@/components/PageLoader';
import { ThemeProvider } from '@/components/ThemeProvider';
import { BRAND } from '@/data/academy';
import { OG_IMAGE_PATH, SITE_URL } from '@/data/seo';

// Prevent Font Awesome from injecting runtime CSS (styles imported above for zero SSR icon flash)
config.autoAddCss = false;

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} — AIPA Pickleball Coaching & Courts in Kandivali East, Mumbai`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    'AIPA-certified pickleball coaching batches, floodlit outdoor courts at R&K Thakur Complex, and covered monsoon courts at Pick-A-Net in Kandivali East, Mumbai. Direct WhatsApp booking.',
  keywords: [
    'Lets Pickleball India',
    'pickleball coaching Kandivali East',
    'pickleball academy Mumbai',
    'pickleball courts Thakur Complex',
    'pickleball courts Thakur Village',
    'covered pickleball courts Mumbai monsoon',
    'AIPA certified pickleball coach Mumbai',
    'R&K Thakur Complex pickleball',
    'Pick-A-Net Thakur Village',
    'pickleball coaching Borivali Malad Kandivali',
    'DUPR pickleball tournaments Mumbai',
  ],
  applicationName: BRAND.name,
  manifest: '/assets/logo/site.webmanifest',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/assets/logo/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/assets/logo/favicon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/assets/logo/favicon-144.png', sizes: '144x144', type: 'image/png' },
      { url: '/assets/logo/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/assets/logo/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND.name,
    url: `${SITE_URL}/`,
    title: `${BRAND.name} — Pickleball Coaching & Courts in Kandivali East, Mumbai`,
    description:
      'AIPA-certified pickleball coaching batches, floodlit outdoor courts, and covered monsoon courts in Kandivali East, Mumbai.',
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Outdoor doubles pickleball courts at Lets Pickleball India in Kandivali East, Mumbai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} — Pickleball Academy in Kandivali East, Mumbai`,
    description:
      'AIPA-certified pickleball coaching, floodlit outdoor & covered monsoon courts in Kandivali East, Mumbai.',
    images: [OG_IMAGE_PATH],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Synchronously mark repeat session loads before paint so PageLoader skips cleanly
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('lpi-loader-seen')==='1')document.documentElement.dataset.lpiSeen='1';else sessionStorage.setItem('lpi-loader-seen','1');}catch(e){}",
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <LenisProvider>
              <PageLoader />
              <BookingProvider>
                <SiteHeader />
                <main id="top">{children}</main>
                <SiteFooter />
                <BookingBubble />
              </BookingProvider>
            </LenisProvider>
          </MotionConfig>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
