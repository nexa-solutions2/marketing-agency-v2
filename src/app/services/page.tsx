import type { Metadata } from 'next';
import {
  ALL_CITY_SEO_KEYWORDS,
  DIGITAL_MARKETING_KEYWORDS,
  SEO_SERVICE_KEYWORDS,
  SPECIALIZED_IT_ADS_KEYWORDS,
  WEB_DEVELOPMENT_KEYWORDS,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServicesSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services — Digital Marketing, SEO, Website Development & AI Automation',
  description:
    'Explore affordable digital marketing, Google & Meta Ads, local & technical SEO, custom website & ecommerce development, SaaS, mobile apps, and AI business automation across Delhi, Noida, Mumbai & Aligarh.',
  path: '/services',
  keywords: [
    ...ALL_CITY_SEO_KEYWORDS,
    ...DIGITAL_MARKETING_KEYWORDS,
    ...WEB_DEVELOPMENT_KEYWORDS,
    ...SEO_SERVICE_KEYWORDS,
    ...SPECIALIZED_IT_ADS_KEYWORDS,
  ],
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
          buildServicesSchema(),
          buildFaqSchema(),
        ]}
      />
      <PageHero
        badge="Our Services"
        title="Full-Stack Digital Marketing, Web &"
        highlight="AI Growth"
        description="From high-ROAS Google & Meta ads and SEO to conversion-focused website design, ecommerce storefronts, SaaS platforms, mobile apps, and AI business automation—built for startups, small businesses, and scaling brands."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
        anchors={[
          { label: 'Core Pillars', href: '/services#core-services' },
          { label: 'Digital Marketing & Ads', href: '/services#digital-marketing' },
          { label: 'Web & Ecommerce Dev', href: '/services#web-development' },
          { label: 'Local & Technical SEO', href: '/services#seo-services' },
          { label: 'Software, SaaS & AI', href: '/services#ai-automation' },
          { label: 'FAQs', href: '/services#faqs' },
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
