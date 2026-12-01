import type { Metadata } from 'next';
import {
  ALL_CITY_SEO_KEYWORDS,
  DIGITAL_MARKETING_KEYWORDS,
  buildAboutSchema,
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
  title: 'About Us — Strategy, Leadership Team & 5-Step Growth Process',
  description:
    'Meet the strategists, designers, and software engineers behind Nexa. $200K+ client revenue generated through our proven 5-step process across Delhi, Noida, Mumbai, Aligarh, and worldwide.',
  path: '/about',
  keywords: [
    'About Nexa Digital Marketing Agency',
    'Marketing Strategy & Growth Process',
    'Digital Marketing & IT Agency Team',
    ...ALL_CITY_SEO_KEYWORDS.slice(0, 6),
    ...DIGITAL_MARKETING_KEYWORDS.slice(0, 8),
  ],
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
          buildAboutSchema(),
        ]}
      />
      <PageHero
        badge="About Nexa"
        title="Strategy, Creativity &"
        highlight="Engineering"
        description="We combine full-funnel digital marketing, conversion UI/UX, and software automation to help ambitious startups, small businesses, and enterprise teams scale predictably."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        anchors={[
          { label: 'Our Approach', href: '/about#solutions' },
          { label: 'Trusted Platforms', href: '/about#brands' },
          { label: 'Leadership Team', href: '/about#team' },
          { label: '5-Step Process', href: '/about#process' },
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
