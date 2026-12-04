import type { Metadata } from 'next';
import Link from 'next/link';
import { FAQ_ITEMS } from '@/data/marketing-data';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { FaqAccordionList } from '@/components/common/FaqAccordionList';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';
import type { FaqItem } from '@/types/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'FAQs | SEO, Website Cost & Digital Marketing | Nexa',
  description:
    'Answers on SEO timelines, website & ecommerce pricing in India, Google Ads ownership, AI automation & local city services.',
  path: '/faq',
});

const EXTENDED_FAQS: FaqItem[] = [
  ...FAQ_ITEMS,
  {
    id: 'faq-pricing-inr',
    question: 'What are your starting prices in INR for SEO, websites, and Google Ads?',
    answer:
      'Local & Technical SEO retainers start from ₹15,000/month, Google Ads or Social Media management starts from ₹18,000/month (excluding direct ad spend), custom business websites start from ₹25,000, and ecommerce builds start from ₹45,000.',
  },
  {
    id: 'faq-account-ownership',
    question: 'Do we keep ownership of our website code, domain, and Google/Meta ad accounts?',
    answer:
      'Yes, 100%. Your domain, hosting, Git repository, GA4, Search Console, Google Ads, and Meta Business Manager always stay under your ownership.',
  },
  {
    id: 'faq-cities-support',
    question: 'Do you work only in Aligarh, Noida, Delhi, and Mumbai or across India?',
    answer:
      'We have dedicated local strategies for Aligarh, Noida, Delhi NCR, and Mumbai, and support growth-focused startups, manufacturers, and D2C brands remotely across India and globally.',
  },
  {
    id: 'faq-lock-in',
    question: 'Are there long-term contracts or lock-in fees?',
    answer:
      'No. Monthly SEO and paid media retainers operate month-to-month with clear deliverables. Development projects follow milestone approvals.',
  },
];

export default function FaqPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQs', path: '/faq' },
          ]),
          buildFaqSchema(EXTENDED_FAQS),
        ]}
      />
      <PageHero
        badge="Help & Answers"
        title="Frequently Asked"
        highlight="Questions"
        description="Everything Indian business owners and startup founders ask about SEO timelines, website pricing, ad ownership, and working with Nexa."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'FAQs' },
        ]}
        anchors={[
          { label: 'View Pricing', href: '/pricing' },
          { label: 'Free SEO Audit', href: '/free-seo-audit' },
          { label: 'SEO Services', href: '/services/seo-services' },
          { label: 'Website Dev', href: '/services/website-development' },
        ]}
        ctaLabel="Ask a Question"
        ctaSource="FAQ Page Hero"
      />

      <section className="pt-30 pb-60 lg:px-10">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-4">
              <div className="bg-neutral-50 border-100 rounded-4 p-4">
                <h2 className="h5 fw-600 mb-2">Explore Next Steps</h2>
                <p className="fz-font-md neutral-600 mb-3">
                  Ready for tailored numbers based on your website and city?
                </p>
                <div className="d-flex flex-column gap-2">
                  <Link href="/free-seo-audit" className="orisa-pill-link text-decoration-none">
                    Request Free SEO Audit →
                  </Link>
                  <Link href="/pricing" className="orisa-pill-link text-decoration-none">
                    Compare INR Pricing Plans →
                  </Link>
                  <Link href="/contact" className="orisa-pill-link text-decoration-none">
                    Contact Strategy Team →
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-8">
              <FaqAccordionList items={EXTENDED_FAQS} />
            </div>
          </div>
        </div>
      </section>

      <GrowthAuditCtaSection />
    </main>
  );
}
