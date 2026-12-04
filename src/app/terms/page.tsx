import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service | Nexa Digital Solutions',
  description:
    'Terms governing website usage, project proposals, service retainers, and intellectual property with Nexa Digital Solutions.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Terms of Service', path: '/terms' },
          ]),
        ]}
      />
      <PageHero
        badge="Legal"
        title="Terms of"
        highlight="Service"
        description={`Terms and conditions governing use of ${siteConfig.name} website resources and service engagements.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Terms of Service' },
        ]}
        ctaLabel="Contact Us"
        ctaSource="Terms Page"
      />
      <section className="pt-20 pb-80 lg:px-10">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5 d-flex flex-column gap-4">
                <div>
                  <h2 className="h4 fw-600 mb-2">1. Website Use &amp; Accuracy</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    Information published across {siteConfig.name}—including service descriptions, pricing ranges, and editorial guides—is provided for general informational purposes. Formal scope, deliverables, and pricing are confirmed in a written Statement of Work (SOW).
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">2. Client Engagements &amp; Deliverables</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    SEO, paid media, web development, and AI automation outcomes depend on market competition, ad budgets, timely client feedback, and platform policies. We commit to transparent execution and reporting against documented milestones.
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">3. Intellectual Property</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    Upon full milestone settlement, custom code, designs, and ad account assets created specifically for a client are assigned according to the signed agreement. Automated scraping or republishing of site content without permission is prohibited.
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">4. Contact</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    Questions regarding these terms may be sent to{' '}
                    <a href={`mailto:${siteConfig.email}`} className="theme-primary fw-600">
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                </div>

                <div className="pt-3 border-top border-dark/10 d-flex flex-wrap gap-3">
                  <Link href="/privacy-policy" className="orisa-pill-link text-decoration-none">
                    Privacy Policy
                  </Link>
                  <Link href="/refund-policy" className="orisa-pill-link text-decoration-none">
                    Refund Policy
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
