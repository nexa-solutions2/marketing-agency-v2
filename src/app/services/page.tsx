import type { Metadata } from 'next';
import { FAQ_ITEMS } from '@/data/marketing-data';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services | SEO, Web Development, Ads & AI | Nexa',
  description:
    'Explore SEO services, website & ecommerce development, Google Ads, social media marketing, SaaS, mobile apps & AI automation.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          buildFaqSchema(FAQ_ITEMS),
        ]}
      />
      <PageHero
        badge="Our Services"
        title="Full-Stack Digital Marketing, Web &"
        highlight="AI Growth"
        description="Explore dedicated SEO, Google Ads, social media marketing, website & ecommerce development, SaaS, mobile apps, and AI automation services tailored for Indian businesses."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
        anchors={[
          { label: 'SEO Services', href: '/services/seo-services' },
          { label: 'Website Dev', href: '/services/website-development' },
          { label: 'Google Ads', href: '/services/google-ads-ppc' },
          { label: 'Social Media', href: '/services/social-media-marketing' },
          { label: 'Ecommerce', href: '/services/ecommerce-development' },
          { label: 'AI Automation', href: '/services/ai-automation' },
          { label: 'Mobile Apps', href: '/services/mobile-app-development' },
          { label: 'SaaS Dev', href: '/services/saas-development' },
        ]}
        ctaLabel="Get Service Proposal"
        ctaSource="Services Page Hero"
      />
      <ServicesSection />
      <FaqSection />
      <GrowthAuditCtaSection />
    </main>
  );
}
