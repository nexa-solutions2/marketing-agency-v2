import type { Metadata } from 'next';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { SolutionsSection } from '@/components/sections/SolutionsSection';
import { TrustedBrandsSection } from '@/components/sections/TrustedBrandsSection';
import { TeamSection } from '@/components/sections/TeamSection';
import { GrowthProcessSection } from '@/components/sections/GrowthProcessSection';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Nexa | Strategy, Team & Growth Process',
  description:
    'Learn how Nexa combines technical SEO, paid acquisition, web engineering, and AI automation for brands in Aligarh, Noida, Delhi & Mumbai.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <PageHero
        badge="About Nexa"
        title="Strategy, Creativity &"
        highlight="Engineering"
        description="We combine full-funnel digital marketing, conversion UI/UX, and software automation to help ambitious startups, small businesses, and growing teams scale sustainably."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        anchors={[
          { label: 'Our Approach', href: '/about#solutions' },
          { label: 'Marketing Stack', href: '/about#brands' },
          { label: 'Team Structure', href: '/about#team' },
          { label: '5-Step Process', href: '/about#process' },
          { label: 'View Pricing', href: '/pricing' },
        ]}
        ctaLabel="Work With Our Team"
        ctaSource="About Page Hero"
      />
      <SolutionsSection />
      <TrustedBrandsSection />
      <TeamSection />
      <GrowthProcessSection />
      <GrowthAuditCtaSection />
    </main>
  );
}
