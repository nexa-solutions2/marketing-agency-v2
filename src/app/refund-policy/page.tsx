import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';

export const metadata: Metadata = buildPageMetadata({
  title: 'Refund & Cancellation Policy | Nexa Digital',
  description:
    'Understand milestone billing, retainer cancellation notice, and refund eligibility for Nexa SEO, marketing & development engagements.',
  path: '/refund-policy',
});

export default function RefundPolicyPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Refund Policy', path: '/refund-policy' },
          ]),
        ]}
      />
      <PageHero
        badge="Legal"
        title="Refund"
        highlight="Policy"
        description={`Clear billing, cancellation, and refund terms for ${siteConfig.legalName} retainers and fixed-scope projects.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Refund Policy' },
        ]}
        ctaLabel="Contact Billing"
        ctaSource="Refund Policy Page"
      />
      <section className="pt-20 pb-80 lg:px-10">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5 d-flex flex-column gap-4">
                <div>
                  <h2 className="h4 fw-600 mb-2">1. Monthly Retainers (SEO, Ads, Social)</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    Monthly retainers are billed in advance for allocated specialist hours and deliverables. You may pause or cancel upcoming billing cycles with written notice prior to the next renewal date—no lock-in penalties apply.
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">2. Fixed-Scope Development Projects</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    Website, ecommerce, SaaS, and AI automation builds are structured around milestone approvals. Completed and approved milestones are non-refundable; if a project is cancelled mid-engagement, only unstarted milestone deposits are eligible for refund after accounting for work delivered.
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">3. Third-Party Ad Spend &amp; Licenses</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    Media spend paid directly to Google, Meta, or third-party software/hosting providers is governed by those platforms&apos; billing policies and is non-refundable through {siteConfig.name}.
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">4. Billing Support</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    To request an invoice review or cancellation, email{' '}
                    <a href={`mailto:${siteConfig.email}`} className="theme-primary fw-600">
                      {siteConfig.email}
                    </a>{' '}
                    or call {siteConfig.phoneDisplay}.
                  </p>
                </div>

                <div className="pt-3 border-top border-dark/10 d-flex flex-wrap gap-3">
                  <Link href="/privacy-policy" className="orisa-pill-link text-decoration-none">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="orisa-pill-link text-decoration-none">
                    Terms of Service
                  </Link>
                  <Link href="/pricing" className="orisa-pill-link text-decoration-none">
                    View Pricing
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
