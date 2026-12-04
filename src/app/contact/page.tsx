import type { Metadata } from 'next';
import { FAQ_ITEMS } from '@/data/marketing-data';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { ContactFormSection } from '@/components/sections/ContactFormSection';
import { MarketingHighlightsSection } from '@/components/sections/MarketingHighlightsSection';
import { FaqSection } from '@/components/sections/FaqSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Nexa | Book a Consultation or Audit',
  description:
    'Contact Nexa for SEO, Google Ads, website development & AI automation across Aligarh, Noida, Delhi & Mumbai. Reply within 1 business day.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
          buildLocalBusinessSchema({ path: '/contact' }),
          buildFaqSchema(FAQ_ITEMS),
        ]}
      />
      <PageHero
        badge="Contact Us"
        title="Start Scaling Your Brand"
        highlight="Today"
        description="Book a free SEO & growth consultation or request a custom quote for SEO, digital marketing, website development, ecommerce, or AI automation."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
        anchors={[
          { label: 'Inquiry Form', href: '/contact#contact-form' },
          { label: 'Free SEO Audit', href: '/free-seo-audit' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'FAQs', href: '/contact#faqs' },
        ]}
        ctaLabel="Free SEO Audit"
        ctaSource="Contact Page Hero"
      />
      <ContactFormSection />
      <MarketingHighlightsSection />
      <FaqSection />
    </main>
  );
}
