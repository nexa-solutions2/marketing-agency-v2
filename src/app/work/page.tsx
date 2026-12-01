import type { Metadata } from 'next';
import {
  WEB_DEVELOPMENT_KEYWORDS,
  buildBreadcrumbSchema,
  buildCaseStudiesSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { StatsStripSection } from '@/components/sections/StatsStripSection';
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Work & Case Studies — Ecommerce, SaaS & Growth Portfolio',
  description:
    'Explore Nexa client case studies across B2B SaaS, custom ecommerce stores, automotive, education, D2C food, and luxury hospitality—delivering 120% ROI growth and 500K+ leads.',
  path: '/work',
  keywords: [
    'Ecommerce Website Development Portfolio',
    'B2B SaaS Marketplace UI UX Design',
    'Performance Marketing Case Studies',
    'Conversion Rate Optimization Results',
    ...WEB_DEVELOPMENT_KEYWORDS,
    'Digital Marketing Agency Case Studies India',
  ],
});

export default function WorkPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
          ]),
          buildCaseStudiesSchema(),
        ]}
      />
      <PageHero
        badge="Our Work"
        title="Real Campaigns &"
        highlight="Proven Results"
        description="See how we help SaaS marketplaces, ecommerce stores, startups, and local businesses turn clean web engineering and full-funnel performance marketing into compounding revenue."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work' },
        ]}
        anchors={[
          { label: 'SaaS MRKT', href: '/work#saas-marketplace' },
          { label: 'Tint Studio LDN', href: '/work#tint-studio' },
          { label: 'BINOY Ecommerce', href: '/work#binoy-fashion' },
          { label: 'Blue Stars', href: '/work#blue-stars' },
          { label: 'Country Bee', href: '/work#country-bee' },
          { label: 'West Camp', href: '/work#west-camp-jaisalmer' },
        ]}
        ctaLabel="Request Similar Results"
        ctaSource="Work Page Hero"
      />
      <StatsStripSection />
      <CaseStudiesSection />
      <GrowthAuditCtaSection />
    </main>
  );
}
