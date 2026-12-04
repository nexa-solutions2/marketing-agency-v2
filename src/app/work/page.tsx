import type { Metadata } from 'next';
import { CASE_STUDIES } from '@/data/marketing-data';
import {
  buildBreadcrumbSchema,
  buildCaseStudiesCollectionSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { StatsStripSection } from '@/components/sections/StatsStripSection';
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Case Studies & Client Work | Nexa India',
  description:
    'Explore Nexa web engineering, ecommerce, B2B SaaS marketplace, education, and hospitality case studies.',
  path: '/work',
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
          buildCaseStudiesCollectionSchema(CASE_STUDIES),
        ]}
      />
      <PageHero
        badge="Our Work"
        title="Selected Projects &"
        highlight="Case Studies"
        description="See how we design and build SaaS marketplaces, ecommerce storefronts, education portals, and hospitality websites built for speed and lead conversion."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work' },
        ]}
        anchors={[
          { label: 'SaaS MRKT', href: '/work/saas-mrkt' },
          { label: 'Tint Studio LDN', href: '/work/tint-studio-ldn' },
          { label: 'BINOY', href: '/work/binoy' },
          { label: 'Blue Stars', href: '/work/blue-stars' },
          { label: 'Country Bee', href: '/work/country-bee' },
          { label: 'West Camp Jaisalmer', href: '/work/west-camp-jaisalmer' },
        ]}
        ctaLabel="Start Your Project"
        ctaSource="Work Page Hero"
      />
      <StatsStripSection />
      <CaseStudiesSection />
      <GrowthAuditCtaSection />
    </main>
  );
}
