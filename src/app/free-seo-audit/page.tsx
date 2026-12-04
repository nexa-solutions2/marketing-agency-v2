import type { Metadata } from 'next';
import Link from 'next/link';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { FreeSeoAuditForm } from '@/components/sections/FreeSeoAuditForm';

export const metadata: Metadata = buildPageMetadata({
  title: 'Free SEO Audit | Website, Speed & Local SEO Review | Nexa',
  description:
    'Request a manual 12-point SEO, Core Web Vitals, Google Business Profile & conversion audit from Nexa. Reply within 1 business day.',
  path: '/free-seo-audit',
});

const AUDIT_CHECKS = [
  {
    title: 'Indexation & URL Architecture',
    detail: 'Check for unrankable #anchor pages, duplicate URLs, broken canonicals, and sitemap/robots blockers.',
  },
  {
    title: 'Core Web Vitals & Mobile Speed',
    detail: 'Identify heavy images, render-blocking JavaScript, and layout shifts hurting mobile LCP (< 2.5s) and CLS (< 0.1).',
  },
  {
    title: 'On-Page SEO & Keyword Intent',
    detail: 'Review title tags, meta descriptions, H1–H3 structure, and whether your commercial pages match buyer search queries.',
  },
  {
    title: 'Google Business Profile & Local Signals',
    detail: 'Audit primary categories, service listings, NAP consistency, and local schema for Aligarh, Noida, Delhi & Mumbai visibility.',
  },
  {
    title: 'Conversion & Lead-Leak Diagnostics',
    detail: 'Evaluate hero clarity, mobile click-to-call/WhatsApp visibility, form friction, and GA4 conversion tracking accuracy.',
  },
  {
    title: 'Prioritized 90-Day Action Plan',
    detail: 'Receive a clear list of quick fixes and medium-term growth steps—yours to keep with zero obligation.',
  },
];

export default function FreeSeoAuditPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Free SEO Audit', path: '/free-seo-audit' },
          ]),
        ]}
      />
      <PageHero
        badge="Free Audit"
        title="Free Technical SEO &"
        highlight="Conversion Audit"
        description="Get a manual, human-reviewed teardown of your website’s Google rankings, Core Web Vitals speed, Google Business Profile, and enquiry conversion rate."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Free SEO Audit' },
        ]}
        anchors={[
          { label: 'SEO Services', href: '/services/seo-services' },
          { label: 'Website Development', href: '/services/website-development' },
          { label: 'Pricing Plans', href: '/pricing' },
        ]}
        ctaLabel="View Pricing"
        ctaSource="Free Audit Hero"
      />

      <section className="pt-30 pb-80 lg:px-10">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-5">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                What We Check
              </span>
              <h2 className="h3 fw-600 mb-3">Why Request a Manual Audit Instead of a Generic Score?</h2>
              <p className="fz-font-md neutral-600 mb-4" style={{ lineHeight: 1.65 }}>
                Automated checkers miss why real buyers bounce or why Google prefers a competitor in your city. Our team checks both technical code and commercial messaging.
              </p>

              <div className="d-flex flex-column gap-3 mb-4">
                {AUDIT_CHECKS.map((item, idx) => (
                  <div key={item.title} className="bg-neutral-50 border-100 rounded-4 p-3 p-md-4">
                    <span className="fz-font-label fw-700 theme-primary d-block mb-1">
                      0{idx + 1} · Audit Pillar
                    </span>
                    <h3 className="h6 fw-700 mb-1 neutral-900">{item.title}</h3>
                    <p className="fz-font-md neutral-600 mb-0" style={{ lineHeight: 1.6 }}>
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-2">
                <Link href="/seo-services-aligarh" className="orisa-city-chip text-decoration-none">
                  SEO in Aligarh
                </Link>
                <Link href="/digital-marketing-agency-noida" className="orisa-city-chip text-decoration-none">
                  Noida Marketing
                </Link>
                <Link href="/digital-marketing-agency-delhi" className="orisa-city-chip text-decoration-none">
                  Delhi Marketing
                </Link>
                <Link href="/digital-marketing-agency-mumbai" className="orisa-city-chip text-decoration-none">
                  Mumbai Marketing
                </Link>
              </div>
            </div>

            <div className="col-lg-7">
              <FreeSeoAuditForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
