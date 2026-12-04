import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | Nexa Digital Solutions',
  description:
    'Read how Nexa collects, uses, and protects your contact and analytics data across our website and consultation forms.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy-policy' },
          ]),
        ]}
      />
      <PageHero
        badge="Legal"
        title="Privacy"
        highlight="Policy"
        description={`How ${siteConfig.legalName} handles inquiries, audit submissions, and website data.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy' },
        ]}
        ctaLabel="Contact Us"
        ctaSource="Privacy Policy Page"
      />
      <section className="pt-20 pb-80 lg:px-10">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5 d-flex flex-column gap-4">
                <div>
                  <h2 className="h4 fw-600 mb-2">1. Information We Collect</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    When you submit a Free SEO Audit request, project inquiry, or newsletter subscription on {siteConfig.name}, we collect only the details you voluntarily provide—such as your name, work email, phone number, website URL, and project requirements.
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">2. How We Use Your Information</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    We use submitted information strictly to prepare your requested audit, respond to your consultation inquiry, deliver agreed marketing or engineering services, and send subscribed briefings. We do not sell, rent, or trade personal data to third parties.
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">3. Cookies &amp; Analytics</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    Essential browser storage may be used to preserve UI preferences. Any analytics tools configured on this site are used solely to measure page performance and improve user experience.
                  </p>
                </div>

                <div>
                  <h2 className="h4 fw-600 mb-2">4. Data Retention &amp; Your Rights</h2>
                  <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                    You may request access, correction, or deletion of your inquiry records at any time by emailing{' '}
                    <a href={`mailto:${siteConfig.email}`} className="theme-primary fw-600">
                      {siteConfig.email}
                    </a>{' '}
                    or writing to {siteConfig.address.formatted}.
                  </p>
                </div>

                <div className="pt-3 border-top border-dark/10 d-flex flex-wrap gap-3">
                  <Link href="/terms" className="orisa-pill-link text-decoration-none">
                    Terms of Service
                  </Link>
                  <Link href="/refund-policy" className="orisa-pill-link text-decoration-none">
                    Refund Policy
                  </Link>
                  <Link href="/contact" className="orisa-pill-link text-decoration-none">
                    Contact Us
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
