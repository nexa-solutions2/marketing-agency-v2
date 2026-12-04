import Link from 'next/link';
import Image from 'next/image';
import { getWhatsAppHref, siteConfig } from '@/config/site.config';
import { getServiceBySlug } from '@/data/services';
import type { ServiceDetailData } from '@/types/site';
import { FaqAccordionList } from '@/components/common/FaqAccordionList';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function ServicePageTemplate({ service }: { service: ServiceDetailData }) {
  const pricingTier = siteConfig.pricingTiers.find(
    (t) => t.id === service.startingPriceRef || t.serviceSlug === service.slug,
  );
  const verifiedResults = siteConfig.verifiedServiceResults[service.slug] ?? [];
  const relatedServices = service.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceDetailData => Boolean(item));

  return (
    <main>
      {/* Hero with Breadcrumbs, H1, Value Prop & CTA */}
      <section className="orisa-page-hero pt-140 pb-60 p-relative overflow-hidden lg:px-10">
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
                <Link href="/services" className="neutral-500 text-decoration-none hover:text-[#F0460E]">
                  Services
                </Link>
                <span className="neutral-500 opacity-50">/</span>
              </li>
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <span className="neutral-900 fw-600" aria-current="page">
                  {service.navLabel}
                </span>
              </li>
            </ol>
          </nav>

          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-7">
              <span className="at-btn common-black text-uppercase bg-transparent mb-3 rounded-0 p-0">
                <span className="text-uppercase text-[#F0460E]">
                  <span className="text-1">{service.badge}</span>
                  <span className="text-2">{service.badge}</span>
                </span>
                <i>
                  <ArrowRightDoubleIcon />
                </i>
              </span>

              <h1 className="orisa-page-hero-title fw-900 lh-1 mb-3">
                {service.h1}
              </h1>

              <p className="fz-font-xl neutral-800 fw-500 mb-3" style={{ lineHeight: 1.55 }}>
                {service.valueProposition}
              </p>

              {service.introParagraphs.map((para) => (
                <p key={para} className="fz-font-md neutral-500 mb-3" style={{ lineHeight: 1.7 }}>
                  {para}
                </p>
              ))}

              <div className="d-flex flex-wrap align-items-center gap-3 pt-2">
                <div className="at-btn-group">
                  <Link href="/free-seo-audit" className="at-btn-circle" aria-label="Get a free SEO and growth audit">
                    <BtnCircleArrowIcon />
                  </Link>
                  <Link href="/free-seo-audit" className="at-btn z-index-1">
                    Get Free SEO Audit
                  </Link>
                  <Link href="/free-seo-audit" className="at-btn-circle" aria-label="Get a free SEO and growth audit">
                    <BtnCircleArrowIcon />
                  </Link>
                </div>

                <Link href="/pricing" className="orisa-pill-link text-decoration-none">
                  {pricingTier ? `Starting from ${pricingTier.startingPriceInr}` : 'View Pricing'}
                </Link>

                <a
                  href={getWhatsAppHref(`Hi Nexa, I am interested in ${service.navLabel}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orisa-pill-link text-decoration-none"
                >
                  WhatsApp Us →
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="bg-neutral-50 border-100 rounded-4 p-3">
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  width={1536}
                  height={1024}
                  sizes="(max-width: 991px) 94vw, 520px"
                  priority
                  className="w-100 h-auto rounded-3 object-fit-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="pt-50 pb-60 bg-neutral-50 lg:px-10">
        <div className="container">
          <div className="row mb-40">
            <div className="col-lg-8">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Problems We Solve
              </span>
              <h2 className="h3 fw-600 mb-2">{service.problemsHeading}</h2>
              <p className="fz-font-md neutral-500 mb-0" style={{ lineHeight: 1.65 }}>
                {service.problemsIntro}
              </p>
            </div>
          </div>

          <div className="row g-4">
            {service.problems.map((problem, idx) => (
              <div key={problem.title} className="col-md-6 at_fade_anim" data-delay={String(0.06 * idx)} data-fade-from="bottom">
                <div className="bg-neutral-0 border-100 rounded-4 p-4 h-100">
                  <span className="fz-font-label fw-700 theme-primary d-block mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="h5 fw-600 mb-2 neutral-900">{problem.title}</h3>
                  <p className="fz-font-md neutral-600 mb-0" style={{ lineHeight: 1.65 }}>
                    {problem.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="pt-60 pb-60 lg:px-10">
        <div className="container">
          <div className="row mb-40">
            <div className="col-lg-8">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Scope &amp; Capabilities
              </span>
              <h2 className="h3 fw-600 mb-2">{service.includedHeading}</h2>
              <p className="fz-font-md neutral-500 mb-0" style={{ lineHeight: 1.65 }}>
                {service.includedIntro}
              </p>
            </div>
          </div>

          <div className="row g-4">
            {service.included.map((item, idx) => (
              <div key={item.title} className="col-lg-4 col-md-6 at_fade_anim" data-delay={String(0.05 * idx)} data-fade-from="bottom">
                <div className="bg-neutral-50 border-100 rounded-4 p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <h3 className="h5 fw-600 mb-2 neutral-900">{item.title}</h3>
                    <p className="fz-font-md neutral-600 mb-3" style={{ lineHeight: 1.65 }}>
                      {item.description}
                    </p>
                  </div>
                  <ul className="list-unstyled d-flex flex-column gap-2 mb-0 pt-3 border-top border-dark/10">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="d-flex align-items-start gap-2 fz-font-md neutral-800">
                        <span className="theme-primary fw-700" aria-hidden="true">✓</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="pt-60 pb-60 bg-neutral-50 lg:px-10">
        <div className="container">
          <div className="row mb-40">
            <div className="col-lg-8">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Our Process
              </span>
              <h2 className="h3 fw-600 mb-2">{service.processHeading}</h2>
              <p className="fz-font-md neutral-500 mb-0" style={{ lineHeight: 1.65 }}>
                {service.processIntro}
              </p>
            </div>
          </div>

          <div className="row g-3">
            {service.process.map((step) => (
              <div key={step.step} className="col-12">
                <div className="bg-neutral-0 border-100 rounded-4 p-4 d-flex flex-column flex-md-row align-items-start gap-3 gap-md-4">
                  <span className="fz-font-2xl fw-800 theme-primary flex-shrink-0">{step.step}</span>
                  <div>
                    <h3 className="h5 fw-600 mb-1 neutral-900">{step.title}</h3>
                    <p className="fz-font-md neutral-600 mb-0" style={{ lineHeight: 1.65 }}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Timeline + Who It's For */}
      <section className="pt-60 pb-60 lg:px-10">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-6">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Deliverables &amp; Timeline
              </span>
              <h2 className="h3 fw-600 mb-2">{service.timelineHeading}</h2>
              <p className="fz-font-md neutral-500 mb-4">{service.timelineIntro}</p>

              <div className="d-flex flex-column gap-3">
                {service.timeline.map((phase) => (
                  <div key={phase.phase} className="bg-neutral-50 border-100 rounded-4 p-4">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                      <h3 className="h6 fw-700 mb-0 neutral-900">{phase.phase}</h3>
                      <span className="category-tag">{phase.timeframe}</span>
                    </div>
                    <ul className="ps-3 mb-0 fz-font-md neutral-700">
                      {phase.items.map((item) => (
                        <li key={item} className="mb-1">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Who It&apos;s For
              </span>
              <h2 className="h3 fw-600 mb-2">{service.audienceHeading}</h2>
              <p className="fz-font-md neutral-500 mb-4">{service.audienceIntro}</p>

              <div className="d-flex flex-column gap-3">
                {service.audiences.map((aud) => (
                  <div key={aud.segment} className="bg-neutral-50 border-100 rounded-4 p-4">
                    <h3 className="h6 fw-700 mb-1 neutral-900">{aud.segment}</h3>
                    <p className="fz-font-md neutral-600 mb-2">{aud.fit}</p>
                    <p className="fz-font-label fw-600 theme-primary mb-0">
                      Expected Focus: {aud.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-Data Results Block (Only verified data from site.config, else honest measurement framework) */}
      <section className="pt-50 pb-60 bg-neutral-50 lg:px-10">
        <div className="container">
          <div className="bg-neutral-0 border-100 rounded-4 p-4 p-md-5">
            <div className="row g-4 align-items-center">
              <div className="col-lg-5">
                <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                  Measurement &amp; Accountability
                </span>
                <h2 className="h3 fw-600 mb-3">{service.resultsHeading}</h2>
                <p className="fz-font-md neutral-600 mb-3" style={{ lineHeight: 1.65 }}>
                  We never publish fabricated stats or inflated agency percentages. Every engagement is measured against verified analytics and CRM milestones agreed before kickoff.
                </p>
                <Link href="/work" className="fz-font-label fw-700 text-uppercase theme-primary text-decoration-none">
                  Browse Portfolio Case Studies →
                </Link>
              </div>

              <div className="col-lg-7">
                {verifiedResults.length > 0 ? (
                  <div className="row g-3">
                    {verifiedResults.map((res) => (
                      <div key={res.label} className="col-sm-6">
                        <div className="bg-neutral-50 border-100 rounded-4 p-4 h-100">
                          <span className="fz-font-3xl fw-800 theme-primary d-block mb-1">
                            {res.metric}
                          </span>
                          <h3 className="h6 fw-600 mb-1 neutral-900">{res.label}</h3>
                          <p className="fz-font-label neutral-500 mb-0">{res.context}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-neutral-50 border-100 rounded-4 p-4">
                    <span className="category-tag mb-3">
                      KPIs Tracked in GA4, Search Console &amp; CRM
                    </span>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-3">
                      {service.trackedMetrics.map((metric) => (
                        <li key={metric} className="d-flex align-items-start gap-2 fz-font-md neutral-800">
                          <span className="theme-primary fw-700" aria-hidden="true">✓</span>
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="fz-font-label neutral-500 mb-0">
                      {/* TODO: Verified client outcomes for this service can be populated in siteConfig.verifiedServiceResults */}
                      Verified client case metrics are added to our central configuration only once approved for publication.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="pt-60 pb-60 lg:px-10">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-4">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                FAQs
              </span>
              <h2 className="h3 fw-600 mb-3">
                Frequently Asked Questions About {service.navLabel}
              </h2>
              <p className="fz-font-md neutral-500 mb-4" style={{ lineHeight: 1.65 }}>
                Clear answers on pricing, timelines, ownership, and deliverables before you book a call.
              </p>
              <Link href="/pricing" className="orisa-pill-link text-decoration-none">
                Compare All Pricing Tiers →
              </Link>
            </div>
            <div className="col-lg-8">
              <FaqAccordionList items={service.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* Internal Linking: Related Services & Target City Pages */}
      <section className="pt-40 pb-40 bg-neutral-50 lg:px-10">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <h2 className="h5 fw-600 mb-3">Related Services</h2>
              <div className="row g-3">
                {relatedServices.map((rel) => (
                  <div key={rel.slug} className="col-sm-6">
                    <Link
                      href={`/services/${rel.slug}`}
                      className="orisa-mini-card d-block h-100 text-decoration-none"
                    >
                      <span className="fz-font-label text-uppercase theme-primary fw-600 d-block mb-1">
                        {rel.badge}
                      </span>
                      <h3 className="h6 fw-600 neutral-900 mb-1">{rel.navLabel}</h3>
                      <span className="fz-font-label neutral-500">Explore {rel.navLabel} →</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-5">
              <h2 className="h5 fw-600 mb-3">Cities We Serve</h2>
              <div className="bg-neutral-0 border-100 rounded-4 p-4 h-100">
                <p className="fz-font-md neutral-600 mb-3">
                  Explore localized {service.navLabel.toLowerCase()} &amp; growth solutions tailored to your city market:
                </p>
                <div className="d-flex flex-wrap gap-2">
                  {service.relatedCitySlugs.map((cityLink) => (
                    <Link
                      key={cityLink.href}
                      href={cityLink.href}
                      className="orisa-city-chip text-decoration-none"
                    >
                      {cityLink.label}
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
