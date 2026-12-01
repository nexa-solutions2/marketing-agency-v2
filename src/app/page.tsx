import type { Metadata } from 'next';
import {
  ALL_CITY_SEO_KEYWORDS,
  DIGITAL_MARKETING_KEYWORDS,
  SEO_SERVICE_KEYWORDS,
  WEB_DEVELOPMENT_KEYWORDS,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebSiteSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeTickerSection } from '@/components/sections/MarqueeTickerSection';
import { HomeServicesPreview } from '@/components/sections/HomeServicesPreview';
import { StatsStripSection } from '@/components/sections/StatsStripSection';
import { HomeWorkPreview } from '@/components/sections/HomeWorkPreview';
import { HomeAgencyPreview } from '@/components/sections/HomeAgencyPreview';
import { HomeBlogPreview } from '@/components/sections/HomeBlogPreview';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Nexa — Digital Marketing, SEO, Website & AI Automation Agency',
  description:
    'Best digital marketing agency for small businesses & startups across Delhi, Noida, Mumbai & Aligarh. Performance marketing, local SEO, custom website & ecommerce development, and AI automation.',
  path: '/',
  keywords: [
    ...ALL_CITY_SEO_KEYWORDS,
    ...DIGITAL_MARKETING_KEYWORDS.slice(0, 8),
    ...WEB_DEVELOPMENT_KEYWORDS.slice(0, 6),
    ...SEO_SERVICE_KEYWORDS.slice(0, 6),
  ],
});

export default function HomePage() {
  return (
    <main>
      <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
      <HeroSection />
      <MarqueeTickerSection />
      <HomeServicesPreview />
      <StatsStripSection />
      <HomeWorkPreview />
      <HomeAgencyPreview />
      <HomeBlogPreview />
      <GrowthAuditCtaSection />
      <NewsletterSection/>
    </main>
  );
}
