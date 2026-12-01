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
import { SiteModals } from '@/components/modals/SiteModals';

import { ALL_CITY_SEO_KEYWORDS, DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/seo';

const dmSans = DM_Sans({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Nexa — Digital Marketing, SEO, Website & AI Automation Agency',
    template: '%s | Nexa',
  },
  description:
    'Nexa is a performance marketing, local & technical SEO, custom website & ecommerce development, and AI automation agency serving Delhi, Noida, Mumbai, Aligarh, and global growth brands.',
  keywords: [
    'Performance Marketing Agency',
    'Paid Media',
    'SEO Growth',
    'Conversion Rate Optimization',
    'Marketing Automation',
    'Analytics & Attribution',
    'Website Development',
    'Ecommerce Development',
    'AI Automation',
    ...ALL_CITY_SEO_KEYWORDS,
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Nexa',
    title: 'Nexa — Digital Marketing, SEO, Website & AI Automation Agency',
    description:
      'Data-driven digital marketing, SEO, custom website & ecommerce development, and AI automation for startups and small businesses.',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Nexa Performance Marketing & Digital Engineering Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexa — Digital Marketing, SEO, Website & AI Automation Agency',
    description:
      'Data-driven digital marketing, SEO, custom website & ecommerce development, and AI automation for startups and small businesses.',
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
    <html lang="en" data-bs-theme="light" className={dmSans.variable} suppressHydrationWarning>
      <body className={`${dmSans.className} at-magic-cursor`}>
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
          <SiteModals />
          <ScrollAnimations />
        </SiteProvider>
      </body>
    </html>
  );
}
