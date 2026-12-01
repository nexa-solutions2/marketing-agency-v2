import type { Metadata } from 'next';
import {
  ALL_CITY_SEO_KEYWORDS,
  DIGITAL_MARKETING_KEYWORDS,
  SEO_SERVICE_KEYWORDS,
  SPECIALIZED_IT_ADS_KEYWORDS,
  WEB_DEVELOPMENT_KEYWORDS,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { ContactFormSection } from '@/components/sections/ContactFormSection';
import { MarketingHighlightsSection } from '@/components/sections/MarketingHighlightsSection';
import { FaqSection } from '@/components/sections/FaqSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact & Free Growth Audit — Digital Marketing, SEO & Web Agency',
  description:
    'Request a free growth audit or custom project quote. Nexa serves small businesses, startups, and enterprises across Delhi, Noida, Mumbai, and Aligarh with digital marketing, SEO, web design & AI automation.',
  path: '/contact',
  keywords: [
    ...ALL_CITY_SEO_KEYWORDS,
    ...DIGITAL_MARKETING_KEYWORDS.slice(0, 8),
    ...WEB_DEVELOPMENT_KEYWORDS.slice(0, 6),
    ...SEO_SERVICE_KEYWORDS.slice(0, 6),
    ...SPECIALIZED_IT_ADS_KEYWORDS.slice(0, 6),
  ],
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
          buildOrganizationSchema(),
          buildFaqSchema(),
        ]}
      />
      <PageHero
        badge="Contact Us"
        title="Start Scaling Your Brand"
        highlight="Today"
        description="Book a free growth audit or share your digital marketing, SEO, custom website, ecommerce, and automation goals—our strategists reply within 1 business day."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
        anchors={[
          { label: 'Inquiry Form', href: '/contact#contact-form' },
          { label: 'Marketing Focus', href: '/contact#marketing-solutions' },
          { label: 'FAQs', href: '/contact#faqs' },
        ]}
        ctaLabel="Quick Audit Popup"
        ctaSource="Contact Page Hero"
      />
      <ContactFormSection />
      <MarketingHighlightsSection />
      <FaqSection />
    </main>
  );
}
