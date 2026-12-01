import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SITE } from '@/lib/site';
import { graph, organizationSchema, websiteSchema } from '@/lib/schema';
import { OG_IMAGE } from '@/lib/metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { SiteFooter } from '@/components/navigation/SiteFooter';
import { Analytics } from '@/components/analytics/Analytics';
import { MobileActionBar } from '@/components/navigation/MobileActionBar';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { MotionProvider } from '@/components/motion/MotionProvider';
import './globals.css';

// Self-hosted at build time by next/font: no third-party request, no layout shift.
// One upright weight is preloaded; the italic (used for a few accent words)
// loads on demand so it never competes with the hero image.
const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  display: 'swap',
  variable: '--font-cormorant',
});
const displayItalic = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  style: ['italic'],
  display: 'swap',
  preload: false,
  variable: '--font-cormorant-italic',
});
const sans = Manrope({ subsets: ['latin'], display: 'swap', variable: '--font-manrope' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Private Jet & Helicopter Charter in India`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  referrer: 'strict-origin-when-cross-origin',
  formatDetection: { telephone: true, address: false, email: false },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: '#F7F3EC',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${display.variable} ${displayItalic.variable} ${sans.variable}`}>
      <head>
        {/* Sets the time of day before first paint, so the hero's light
            matches the visitor's own clock with no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var h=new Date().getHours();document.documentElement.dataset.daypart=h>=5&&h<8?'dawn':h>=8&&h<16?'day':h>=16&&h<19?'dusk':'night'})()",
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        {/* One @graph for the whole site identity; pages add their own nodes. */}
        <JsonLd json={graph([organizationSchema(), websiteSchema()])} />
        {/* Renders nothing without NEXT_PUBLIC_GA_ID. Also installs the one
            delegated listener that reads every data-track attribute. */}
        <Analytics />
        <MotionProvider />
      </body>
    </html>
  );
}
