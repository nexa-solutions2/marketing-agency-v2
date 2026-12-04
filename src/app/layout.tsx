import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import '@/styles/tailwind.css';
import '@/styles/vendors/carouselTicker.css';
import '@/styles/vendors/bootstrap.min.css';
import '@/styles/vendors/swiper-bundle.min.css';
import '@/styles/vendors/nice-select.css';
import '@/styles/vendors/font-awesome-pro.css';
import '@/styles/vendors/magnific-popup.css';
import '@/styles/vendors/odometer.css';
import '@/styles/vendors/spacing.css';
import '@/styles/main.css';
import './globals.css';

import { SiteProvider } from '@/components/common/SiteProvider';
import { MagicCursor } from '@/components/common/MagicCursor';
import { ScrollAnimations } from '@/components/common/ScrollAnimations';
import { Header } from '@/components/layout/Header';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { OffcanvasSidebar } from '@/components/layout/OffcanvasSidebar';
import { OffcanvasFullMenu } from '@/components/layout/OffcanvasFullMenu';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { DesktopStickyCta } from '@/components/layout/DesktopStickyCta';
import { MobileStickyActions } from '@/components/layout/MobileStickyActions';
import { SiteModals } from '@/components/modals/SiteModals';

import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';

const dmSans = DM_Sans({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Nexa | Digital Marketing, SEO & Web Agency India',
    template: '%s | Nexa',
  },
  description:
    'Nexa delivers SEO, Google Ads, custom websites, ecommerce & AI automation for businesses in Aligarh, Noida, Delhi & Mumbai.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Nexa | Digital Marketing, SEO & Web Agency India',
    description:
      'SEO, Google Ads, website & ecommerce development, and AI automation for small businesses and startups across India.',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Nexa Digital Marketing, SEO & Web Development Agency India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexa | Digital Marketing, SEO & Web Agency India',
    description:
      'SEO, Google Ads, website & ecommerce development, and AI automation for small businesses and startups across India.',
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/assets/imgs/template/logo/favicon.svg',
    shortcut: '/assets/imgs/template/logo/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" data-bs-theme="light" className={dmSans.variable} suppressHydrationWarning>
      <body className={`${dmSans.className} at-magic-cursor`}>
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{document.documentElement.setAttribute('data-bs-theme','light');localStorage.setItem('theme','light');}catch(e){}})();",
          }}
        />
        <SiteProvider>
          <SearchOverlay />
          <Header />
          <OffcanvasSidebar />
          <OffcanvasFullMenu />
          <div className="px-blur-bottom" />
          <MagicCursor />
          <div id="smooth-wrapper">
            <div id="smooth-content">
              {children}
              <Footer />
            </div>
          </div>
          <BackToTop />
          <DesktopStickyCta />
          <MobileStickyActions />
          <SiteModals />
          <ScrollAnimations />
        </SiteProvider>
      </body>
    </html>
  );
}
