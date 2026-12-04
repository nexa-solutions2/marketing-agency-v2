import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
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
  title: 'Nexa | Digital Marketing, SEO & Web Agency India',
  description:
    'Result-focused SEO, Google Ads, custom websites, ecommerce & AI automation agency serving Aligarh, Noida, Delhi & Mumbai.',
  path: '/',
});

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <MarqueeTickerSection />
      <HomeServicesPreview />
      <StatsStripSection />
      <HomeWorkPreview />
      <HomeAgencyPreview />
      <HomeBlogPreview />
      <GrowthAuditCtaSection />
      <NewsletterSection />
    </main>
  );
}
