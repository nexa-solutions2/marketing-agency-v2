import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getWhatsAppHref, siteConfig } from '@/config/site.config';
import {
  CASE_STUDY_DETAILS,
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from '@/data/case-studies';
import {
  buildBreadcrumbSchema,
  buildCreativeWorkSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return buildPageMetadata({
      title: 'Case Study Not Found | Nexa',
      description: 'Explore Nexa digital marketing, website, and ecommerce case studies.',
      path: '/work',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: study.metaTitle,
    description: study.metaDescription,
    path: `/work/${study.slug}`,
    image: study.base.image,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    notFound();
  }

  const path = `/work/${study.slug}`;
  const verified = siteConfig.verifiedCaseStudyMetrics[study.slug];
  const otherStudies = CASE_STUDY_DETAILS.filter((cs) => cs.slug !== study.slug).slice(0, 3);

  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
            { name: study.base.title, path },
          ]),
          buildCreativeWorkSchema({
            title: `${study.base.title} — ${study.base.metric}`,
            description: study.metaDescription,
            path,
            image: study.base.image,
            category: study.base.category,
          }),
        ]}
      />

      {/* Hero */}
      <section className="orisa-page-hero pt-140 pb-50 p-relative overflow-hidden lg:px-10">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="orisa-breadcrumb list-unstyled d-flex flex-wrap align-items-center gap-2 mb-0">
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <Link href="/" className="neutral-500 text-decoration-none hover:text-[#F0460E]">
                  Home
                </Link>
                <span className="neutral-500 opacity-50">/</span>
              </li>
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <Link href="/work" className="neutral-500 text-decoration-none hover:text-[#F0460E]">
                  Work
                </Link>
                <span className="neutral-500 opacity-50">/</span>
              </li>
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <span className="neutral-900 fw-600" aria-current="page">
                  {study.base.title}
                </span>
              </li>
            </ol>
          </nav>

          <div className="row g-4 align-items-end mb-4">
            <div className="col-lg-8">
              <span className="at-btn common-black text-uppercase bg-transparent mb-3 rounded-0 p-0">
                <span className="text-uppercase text-[#F0460E]">
                  <span className="text-1">{study.base.category}</span>
                  <span className="text-2">{study.base.category}</span>
                </span>
                <i>
                  <ArrowRightDoubleIcon />
                </i>
              </span>
              <h1 className="orisa-page-hero-title fw-900 lh-1 mb-3">
                {study.base.title}: <span className="theme-primary">{study.base.metric}</span>
              </h1>
              <p className="fz-font-lg neutral-600 mb-0" style={{ lineHeight: 1.65 }}>
                {study.base.description}
              </p>
            </div>
            <div className="col-lg-4 d-flex justify-content-lg-end">
              <div className="at-btn-group">
                <Link href="/free-seo-audit" className="at-btn-circle" aria-label="Start a similar project">
                  <BtnCircleArrowIcon />
                </Link>
                <Link href="/free-seo-audit" className="at-btn z-index-1">
                  Start Similar Project
                </Link>
                <Link href="/free-seo-audit" className="at-btn-circle" aria-label="Start a similar project">
                  <BtnCircleArrowIcon />
                </Link>
              </div>
            </div>
          </div>

          {/* Screenshot */}
          <div className="bg-neutral-50 border-100 rounded-4 p-3 p-md-4">
            <Image
              src={study.base.image}
              alt={`${study.base.title} — ${study.base.metric}`}
              width={1920}
              height={869}
              sizes="(max-width: 991px) 94vw, 1140px"
              priority
              className="w-100 h-auto rounded-3"
            />
          </div>
        </div>
      </section>

      {/* Client, Challenge, Solution, Services & Results */}
      <section className="pt-40 pb-70 lg:px-10">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-8 d-flex flex-column gap-4">
              <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5">
                <span className="fz-font-label text-uppercase fw-700 theme-primary d-block mb-2">
                  01 · Client Overview
                </span>
                <h2 className="h4 fw-600 mb-3">About {study.base.title}</h2>
                <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.7 }}>
                  {study.clientOverview}
                </p>
              </div>

              <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5">
                <span className="fz-font-label text-uppercase fw-700 theme-primary d-block mb-2">
                  02 · The Challenge
                </span>
                <h2 className="h4 fw-600 mb-3">Problems to Solve</h2>
                {study.challenge.map((para) => (
                  <p key={para} className="fz-font-md neutral-700 mb-3" style={{ lineHeight: 1.7 }}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5">
                <span className="fz-font-label text-uppercase fw-700 theme-primary d-block mb-2">
                  03 · Our Solution
                </span>
                <h2 className="h4 fw-600 mb-3">How Nexa Approached the Build</h2>
                {study.solution.map((para) => (
                  <p key={para} className="fz-font-md neutral-700 mb-3" style={{ lineHeight: 1.7 }}>
                    {para}
                  </p>
                ))}
                <ul className="list-unstyled d-flex flex-column gap-2 mt-3 mb-0 pt-3 border-top border-dark/10">
                  {study.deliverables.map((del) => (
                    <li key={del} className="d-flex align-items-start gap-2 fz-font-md neutral-800">
                      <span className="theme-primary fw-700" aria-hidden="true">✓</span>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Results Block */}
              <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5">
                <span className="fz-font-label text-uppercase fw-700 theme-primary d-block mb-2">
                  04 · Results &amp; Outcomes
                </span>
                <h2 className="h4 fw-600 mb-3">Project Outcomes</h2>
                {verified && verified.metrics.length > 0 ? (
                  <div className="row g-3">
                    {verified.metrics.map((m) => (
                      <div key={m.label} className="col-sm-6">
                        <div className="bg-neutral-0 border-100 rounded-4 p-4">
                          <span className="fz-font-3xl fw-800 theme-primary d-block mb-1">
                            {m.value}
                          </span>
                          <span className="fz-font-md fw-600 neutral-800">{m.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-neutral-0 border-100 rounded-4 p-4">
                    <ul className="ps-3 mb-3 fz-font-md neutral-800">
                      {study.base.outcomes.map((o) => (
                        <li key={o} className="mb-1">
                          {o}
                        </li>
                      ))}
                    </ul>
                    <p className="fz-font-label neutral-500 mb-0">
                      {/* TODO: Add verified post-launch metrics for this case study in siteConfig.verifiedCaseStudyMetrics */}
                      Verified quantitative post-launch metrics (TODO: populate via <code>site.config.ts</code> once approved by client).
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar: Services Used + CTA */}
            <div className="col-lg-4">
              <div className="bg-neutral-50 border-100 rounded-4 p-4 mb-4">
                <h2 className="h5 fw-600 mb-3">Services &amp; Capabilities Used</h2>
                <div className="d-flex flex-column gap-2 mb-4">
                  {study.servicesUsed.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="orisa-pill-link text-decoration-none d-flex align-items-center justify-content-between"
                    >
                      <span>{svc.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>

                <h3 className="h6 fw-600 mb-2">Tags</h3>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  {study.base.channels.map((ch) => (
                    <span key={ch} className="category-tag">
                      {ch}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-top border-dark/10 d-flex flex-column gap-2">
                  <Link href="/free-seo-audit" className="at-btn text-decoration-none text-center">
                    <span>
                      <span className="text-1">Request Proposal</span>
                      <span className="text-2">Request Proposal</span>
                    </span>
                  </Link>
                  <a
                    href={getWhatsAppHref(`Hi Nexa, I saw the ${study.base.title} case study and want something similar.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="orisa-pill-link text-decoration-none text-center"
                  >
                    Discuss on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="bg-neutral-50 border-100 rounded-4 p-4">
                <h2 className="h6 fw-700 text-uppercase neutral-500 mb-3">More Case Studies</h2>
                <div className="d-flex flex-column gap-3">
                  {otherStudies.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/work/${other.slug}`}
                      className="bg-neutral-0 border-100 rounded-3 p-3 text-decoration-none d-block"
                    >
                      <span className="fz-font-label theme-primary fw-600 d-block">
                        {other.base.category}
                      </span>
                      <span className="h6 fw-600 neutral-900 d-block mb-0">
                        {other.base.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GrowthAuditCtaSection />
    </main>
  );
}
