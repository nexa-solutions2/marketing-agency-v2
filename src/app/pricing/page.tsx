import type { Metadata } from 'next';
import Link from 'next/link';
import { getWhatsAppHref, siteConfig } from '@/config/site.config';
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
  title: 'Pricing Plans | SEO, Websites, Ads & Social | Nexa',
  description:
    'Transparent starting pricing in INR (₹) for SEO services, website development, Google Ads, social media & ecommerce in India.',
  path: '/pricing',
});

const PRICING_COMPARISON_ROWS = [
  {
    feature: 'Typical Starting Investment',
    seo: 'From ₹15,000 / mo',
    web: 'From ₹25,000 once',
    ads: 'From ₹18,000 / mo',
    social: 'From ₹18,000 / mo',
  },
  {
    feature: 'Contract Lock-In',
    seo: 'Month-to-month',
    web: 'Milestone-based',
    ads: 'Month-to-month',
    social: 'Month-to-month',
  },
  {
    feature: 'Ad Spend / Hosting Ownership',
    seo: '100% Client Owned',
    web: '100% Client Owned',
    ads: 'Paid directly to Google',
    social: 'Paid directly to Meta',
  },
  {
    feature: 'GA4 & Conversion Tracking',
    seo: 'Included',
    web: 'Included',
    ads: 'Included',
    social: 'Pixel + CAPI Included',
  },
  {
    feature: 'Dedicated Strategy Check-In',
    seo: 'Monthly + Async',
    web: 'Weekly Sprint Calls',
    ads: 'Bi-weekly + Async',
    social: 'Monthly Calendar Review',
  },
  {
    feature: 'Typical Timeline to Initial Value',
    seo: '6–12 weeks (compounding)',
    web: '2–4 weeks to launch',
    ads: '5–7 days to launch',
    social: '7–10 days to launch',
  },
];

const PRICING_FAQS: FaqItem[] = [
  {
    id: 'price-faq-1',
    question: 'Are the "starting from ₹" prices final or fixed?',
    answer:
      'They represent our entry-tier packages for small businesses and startups. Final quotes depend on website page count, SKU catalog size, number of target cities, or monthly ad spend complexity—and are always shared in writing before kickoff.',
  },
  {
    id: 'price-faq-2',
    question: 'Do paid ad retainers include Google Ads or Meta Ads budget?',
    answer:
      'No. Management fees cover campaign architecture, tracking, copy/creative, and ongoing optimization. Your media spend is billed directly by Google or Meta on your own card/account for complete transparency.',
  },
  {
    id: 'price-faq-3',
    question: 'Are there long-term lock-in contracts?',
    answer:
      'No. While SEO typically needs 3–6 months to compound, all monthly retainers operate without lock-in penalties—you stay because the work delivers measurable value.',
  },
  {
    id: 'price-faq-4',
    question: 'Can we bundle Website Development with SEO or Google Ads?',
    answer:
      'Yes. Most clients combine a fast website build with Local/Technical SEO or Google Ads so traffic lands on pages built to rank and convert.',
  },
  {
    id: 'price-faq-5',
    question: 'What payment terms do you follow for website and software builds?',
    answer:
      'Fixed-scope development projects follow transparent milestone billing (typically kickoff, staging review, and production handover). See our Refund Policy for full milestone terms.',
  },
];

export default function PricingPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
          buildFaqSchema(PRICING_FAQS),
        ]}
      />
      <PageHero
        badge="Transparent Pricing"
        title="Modular Packages Built for"
        highlight="Indian Growth"
        description="Clear starting investment ranges in INR (₹) for SEO, website development, Google Ads, social media, ecommerce, and AI automation—with zero lock-in contracts."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Pricing' },
        ]}
        anchors={[
          { label: 'Package Cards', href: '/pricing#packages' },
          { label: 'Comparison Table', href: '/pricing#comparison' },
          { label: 'Pricing FAQs', href: '/pricing#pricing-faqs' },
          { label: 'Free SEO Audit', href: '/free-seo-audit' },
        ]}
        ctaLabel="Request Custom Quote"
        ctaSource="Pricing Page Hero"
      />

      {/* Package Grid */}
      <section id="packages" className="pt-40 pb-60 lg:px-10">
        <div className="container">
          <div className="row g-4">
            {siteConfig.pricingTiers.map((tier, idx) => (
              <div
                key={tier.id}
                className="col-lg-4 col-md-6 at_fade_anim"
                data-delay={String(0.05 * (idx % 3))}
                data-fade-from="bottom"
              >
                <article className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <span className="category-tag mb-3">{tier.badge}</span>
                    <h2 className="h4 fw-600 mb-2 neutral-900">{tier.name}</h2>
                    <div className="mb-3 pb-3 border-bottom border-dark/10">
                      <span className="fz-font-label text-uppercase neutral-500 d-block">
                        Starting from
                      </span>
                      <div className="d-flex align-items-baseline gap-2 flex-wrap">
                        <span className="fz-font-3xl fw-800 theme-primary">
                          {tier.startingPriceInr}
                        </span>
                        <span className="fz-font-label neutral-500">
                          {tier.billingCycle}
                        </span>
                      </div>
                    </div>

                    <p className="fz-font-md neutral-600 mb-4" style={{ lineHeight: 1.65 }}>
                      {tier.summary}
                    </p>

                    <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                      {tier.included.map((item) => (
                        <li key={item} className="d-flex align-items-start gap-2 fz-font-md neutral-800">
                          <span className="theme-primary fw-700" aria-hidden="true">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-top border-dark/10">
                    <p className="fz-font-label neutral-500 mb-3">{tier.turnaround}</p>
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                      <Link
                        href="/free-seo-audit"
                        className="at-btn text-decoration-none"
                      >
                        <span>
                          <span className="text-1">Get Proposal</span>
                          <span className="text-2">Get Proposal</span>
                        </span>
                      </Link>
                      <Link
                        href={`/services/${tier.serviceSlug}`}
                        className="fz-font-label fw-700 text-uppercase neutral-900 text-decoration-none hover:text-[#F0460E]"
                      >
                        Full Scope →
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="comparison" className="pt-60 pb-60 bg-neutral-50 lg:px-10">
        <div className="container">
          <div className="row mb-40">
            <div className="col-lg-8">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Side-by-Side Comparison
              </span>
              <h2 className="h3 fw-600 mb-2">Compare Core Growth Tracks</h2>
              <p className="fz-font-md neutral-500 mb-0">
                Understand how retainers and fixed-scope web projects compare on ownership, timelines, and deliverables.
              </p>
            </div>
          </div>

          <div className="bg-neutral-0 border-100 rounded-4 p-3 p-md-4 table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col" className="fz-font-label text-uppercase neutral-500 py-3">Feature</th>
                  <th scope="col" className="fz-font-label text-uppercase neutral-900 py-3">SEO Services</th>
                  <th scope="col" className="fz-font-label text-uppercase neutral-900 py-3">Website Dev</th>
                  <th scope="col" className="fz-font-label text-uppercase neutral-900 py-3">Google Ads</th>
                  <th scope="col" className="fz-font-label text-uppercase neutral-900 py-3">Social &amp; Meta</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="fw-600 fz-font-md neutral-900 py-3">
                      {row.feature}
                    </th>
                    <td className="fz-font-md neutral-700 py-3">{row.seo}</td>
                    <td className="fz-font-md neutral-700 py-3">{row.web}</td>
                    <td className="fz-font-md neutral-700 py-3">{row.ads}</td>
                    <td className="fz-font-md neutral-700 py-3">{row.social}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-4">
            <p className="fz-font-label neutral-500 mb-0">
              Need a combined package across Aligarh, Noida, Delhi, or Mumbai? Reach out for bundled milestone pricing.
            </p>
            <a
              href={getWhatsAppHref('Hi Nexa, please share a custom quote for my project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="orisa-pill-link text-decoration-none"
            >
              Discuss Custom Bundle on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section id="pricing-faqs" className="pt-60 pb-60 lg:px-10">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-4">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Pricing FAQs
              </span>
              <h2 className="h3 fw-600 mb-3">Billing, Scope &amp; Ownership Questions</h2>
              <p className="fz-font-md neutral-500 mb-4">
                Check how billing, ad spend, and multi-service bundles work before requesting your proposal.
              </p>
              <Link href="/refund-policy" className="orisa-pill-link text-decoration-none">
                Read Refund Policy →
              </Link>
            </div>
            <div className="col-lg-8">
              <FaqAccordionList items={PRICING_FAQS} />
            </div>
          </div>
        </div>
      </section>

      <GrowthAuditCtaSection />
    </main>
  );
}
