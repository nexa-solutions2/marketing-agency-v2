import type { Metadata } from 'next';
import {
  DIGITAL_MARKETING_KEYWORDS,
  SEO_SERVICE_KEYWORDS,
  SPECIALIZED_IT_ADS_KEYWORDS,
  buildBlogSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { BlogSection } from '@/components/sections/BlogSection';
import { BlogArchiveSection } from '@/components/sections/BlogArchiveSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Growth Blog — Digital Marketing, Local SEO, Ecommerce & AI Guides',
  description:
    'Read actionable growth playbooks on Google & Meta Ads ROAS, Local SEO in Aligarh & Delhi, technical SEO in Noida, conversion rate optimization, ecommerce engineering, and AI automation.',
  path: '/blog',
  keywords: [
    'Digital Marketing Blog',
    'SEO Growth Playbooks',
    'Google Ads & Meta ROAS Strategies',
    'Local SEO Guide Aligarh & Delhi',
    'Ecommerce & SaaS Growth Blog',
    ...SEO_SERVICE_KEYWORDS.slice(0, 6),
    ...DIGITAL_MARKETING_KEYWORDS.slice(0, 6),
    ...SPECIALIZED_IT_ADS_KEYWORDS.slice(0, 6),
  ],
});

export default function BlogPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
          buildBlogSchema(),
        ]}
      />
      <PageHero
        badge="Growth Blog"
        title="Actionable Marketing &"
        highlight="SEO Insights"
        description="Deep-dive guides on paid acquisition, local & technical SEO, landing page CRO, ecommerce engineering, and AI business automation—straight from live client campaigns."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog' },
        ]}
        anchors={[
          { label: 'Featured Stack', href: '/blog#blog' },
          { label: 'Search & Filter All Posts', href: '/blog#articles' },
          { label: 'Local SEO Playbook', href: '/blog#local-seo-small-business-aligarh-delhi' },
          { label: 'Ecommerce & AI Stack', href: '/blog#ecommerce-saas-ai-automation-noida-mumbai' },
          { label: 'Monthly Newsletter', href: '/blog#newsletter' },
        ]}
        ctaLabel="Discuss a Strategy"
        ctaSource="Blog Page Hero"
      />
      <BlogSection />
      <BlogArchiveSection />
      <NewsletterSection />
    </main>
  );
}
