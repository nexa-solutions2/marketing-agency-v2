import Link from 'next/link';
import { getWhatsAppHref, siteConfig } from '@/config/site.config';
import type { CityPageData } from '@/types/site';
import { FaqAccordionList } from '@/components/common/FaqAccordionList';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function CityPageTemplate({ cityData }: { cityData: CityPageData }) {
  const hasMapEmbed = Boolean(siteConfig.googleMapsEmbedUrl && !siteConfig.googleMapsEmbedUrl.includes('TODO'));

  return (
    <main>
      {/* Hero */}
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
                  Locations
                </Link>
                <span className="neutral-500 opacity-50">/</span>
              </li>
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <span className="neutral-900 fw-600" aria-current="page">
                  {cityData.city}
                </span>
              </li>
            </ol>
          </nav>

          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-8">
              <span className="at-btn common-black text-uppercase bg-transparent mb-3 rounded-0 p-0">
                <span className="text-uppercase text-[#F0460E]">
                  <span className="text-1">{cityData.badge}</span>
                  <span className="text-2">{cityData.badge}</span>
                </span>
                <i>
                  <ArrowRightDoubleIcon />
                </i>
              </span>

              <h1 className="orisa-page-hero-title fw-900 lh-1 mb-3">
                {cityData.h1}
              </h1>

              <p className="fz-font-xl neutral-800 fw-500 mb-3" style={{ lineHeight: 1.55 }}>
                {cityData.introLead}
              </p>

              {cityData.localIntroParagraphs.map((para) => (
                <p key={para} className="fz-font-md neutral-600 mb-3" style={{ lineHeight: 1.7 }}>
                  {para}
                </p>
              ))}

              <div className="d-flex flex-wrap align-items-center gap-3 pt-2">
                <div className="at-btn-group">
                  <Link href="/free-seo-audit" className="at-btn-circle" aria-label={`Get a free audit for ${cityData.city}`}>
                    <BtnCircleArrowIcon />
                  </Link>
                  <Link href="/free-seo-audit" className="at-btn z-index-1">
                    Get Free SEO Audit
                  </Link>
                  <Link href="/free-seo-audit" className="at-btn-circle" aria-label={`Get a free audit for ${cityData.city}`}>
                    <BtnCircleArrowIcon />
                  </Link>
                </div>

                <Link href="/pricing" className="orisa-pill-link text-decoration-none">
                  View Pricing Plans →
                </Link>

                <a
                  href={getWhatsAppHref(`Hi Nexa, I am looking for digital services in ${cityData.city}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orisa-pill-link text-decoration-none"
                >
                  WhatsApp Consultation →
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="bg-neutral-50 border-100 rounded-4 p-4">
                <span className="fz-font-label text-uppercase fw-700 theme-primary d-block mb-2">
                  Local Desk · {cityData.city}
                </span>
                <h2 className="h5 fw-600 mb-2">{cityData.region}</h2>
                <p className="fz-font-md neutral-600 mb-3" style={{ lineHeight: 1.6 }}>
                  {cityData.localProofNote}
                </p>
                <div className="d-flex flex-column gap-2 pt-3 border-top border-dark/10">
                  <a href={`tel:${siteConfig.phoneTel}`} className="fz-font-md fw-600 neutral-900 text-decoration-none">
                    Call: {siteConfig.phoneDisplay}
                  </a>
                  <a href={`mailto:${siteConfig.email}`} className="fz-font-md neutral-600 text-decoration-none">
                    Email: {siteConfig.email}
                  </a>
                  <span className="fz-font-label neutral-500">{siteConfig.businessHours.display}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Snapshot */}
      <section className="pt-40 pb-50 bg-neutral-50 lg:px-10">
        <div className="container">
          <div className="bg-neutral-0 border-100 rounded-4 p-4 p-md-5">
            <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
              {cityData.city} Market Perspective
            </span>
            <h2 className="h3 fw-600 mb-3">{cityData.marketSnapshotHeading}</h2>
            <p className="fz-font-md neutral-700 mb-0" style={{ lineHeight: 1.75, maxWidth: '860px' }}>
              {cityData.marketSnapshotBody}
            </p>
          </div>
        </div>
      </section>

      {/* Local Industries Served */}
      <section className="pt-60 pb-60 lg:px-10">
        <div className="container">
          <div className="row mb-40">
            <div className="col-lg-8">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Local Industries
              </span>
              <h2 className="h3 fw-600 mb-2">{cityData.industriesHeading}</h2>
              <p className="fz-font-md neutral-500 mb-0">{cityData.industriesIntro}</p>
            </div>
          </div>

          <div className="row g-4">
            {cityData.industries.map((ind, idx) => (
              <div key={ind.sector} className="col-md-6 at_fade_anim" data-delay={String(0.06 * idx)} data-fade-from="bottom">
                <div className="bg-neutral-50 border-100 rounded-4 p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <h3 className="h5 fw-600 mb-2 neutral-900">{ind.sector}</h3>
                    <p className="fz-font-md neutral-600 mb-3" style={{ lineHeight: 1.65 }}>
                      {ind.localContext}
                    </p>
                  </div>
                  <div className="pt-3 border-top border-dark/10">
                    <span className="fz-font-label text-uppercase fw-700 theme-primary d-block mb-1">
                      Recommended Strategy
                    </span>
                    <p className="fz-font-md neutral-800 mb-0">{ind.recommendedPlay}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Search Challenges */}
      <section className="pt-60 pb-60 bg-neutral-50 lg:px-10">
        <div className="container">
          <div className="row mb-40">
            <div className="col-lg-8">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Local Search &amp; Conversion Gaps
              </span>
              <h2 className="h3 fw-600 mb-2">{cityData.challengesHeading}</h2>
              <p className="fz-font-md neutral-500 mb-0">{cityData.challengesIntro}</p>
            </div>
          </div>

          <div className="row g-4">
            {cityData.challenges.map((ch, idx) => (
              <div key={ch.title} className="col-lg-3 col-md-6 at_fade_anim" data-delay={String(0.06 * idx)} data-fade-from="bottom">
                <div className="bg-neutral-0 border-100 rounded-4 p-4 h-100">
                  <span className="fz-font-label fw-700 theme-primary d-block mb-2">0{idx + 1}</span>
                  <h3 className="h6 fw-700 mb-2 neutral-900">{ch.title}</h3>
                  <p className="fz-font-md neutral-600 mb-0" style={{ lineHeight: 1.65 }}>
                    {ch.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Offered in This City */}
      <section className="pt-60 pb-60 lg:px-10">
        <div className="container">
          <div className="row mb-40">
            <div className="col-lg-8">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                Capabilities in {cityData.city}
              </span>
              <h2 className="h3 fw-600 mb-2">{cityData.servicesHeading}</h2>
              <p className="fz-font-md neutral-500 mb-0">{cityData.servicesIntro}</p>
            </div>
          </div>

          <div className="row g-4">
            {cityData.servicesOffered.map((svc) => (
              <div key={svc.title} className="col-lg-4 col-md-6">
                <Link
                  href={`/services/${svc.serviceSlug}`}
                  className="orisa-mini-card d-flex flex-column justify-content-between h-100 text-decoration-none"
                >
                  <div>
                    <h3 className="h5 fw-600 mb-2 neutral-900">{svc.title}</h3>
                    <p className="fz-font-md neutral-600 mb-3" style={{ lineHeight: 1.65 }}>
                      {svc.description}
                    </p>
                  </div>
                  <span className="fz-font-label text-uppercase fw-700 theme-primary">
                    Explore Service Scope →
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder / Service Coverage & GBP */}
      <section className="pt-50 pb-60 bg-neutral-50 lg:px-10">
        <div className="container">
          <div className="bg-neutral-0 border-100 rounded-4 p-4 p-md-5">
            <div className="row g-4 align-items-center">
              <div className="col-lg-5">
                <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                  Service Coverage &amp; Location
                </span>
                <h2 className="h4 fw-600 mb-2">{cityData.mapLabel}</h2>
                <p className="fz-font-md neutral-600 mb-3">{cityData.mapCoordinatesHint}</p>
                <p className="fz-font-label neutral-500 mb-3">
                  Office Address: {siteConfig.address.formatted}
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <Link href="/contact" className="orisa-pill-link text-decoration-none">
                    Book Consultation
                  </Link>
                  {!siteConfig.gbpUrl.includes('TODO') && (
                    <a
                      href={siteConfig.gbpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="orisa-pill-link text-decoration-none"
                    >
                      Google Business Profile →
                    </a>
                  )}
                </div>
              </div>
              <div className="col-lg-7">
                {hasMapEmbed ? (
                  <div className="rounded-4 overflow-hidden border-100" style={{ height: '300px' }}>
                    <iframe
                      src={siteConfig.googleMapsEmbedUrl}
                      title={`${siteConfig.name} ${cityData.city} location map`}
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div
                    className="bg-neutral-50 border-100 rounded-4 p-4 d-flex flex-column justify-content-center align-items-center text-center"
                    style={{ minHeight: '260px' }}
                  >
                    <span className="category-tag mb-3">{cityData.city} Map Embed Ready</span>
                    <p className="h6 fw-600 mb-2 neutral-900">{cityData.mapLabel}</p>
                    <p className="fz-font-md neutral-500 mb-0" style={{ maxWidth: '460px' }}>
                      {/* TODO: Add verified Google Maps iframe embed URL in site.config.ts */}
                      Add your verified Google Maps Embed URL in <code>site.config.ts</code> to display the live interactive map here.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* City FAQs */}
      <section className="pt-60 pb-60 lg:px-10">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-4">
              <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
                {cityData.city} FAQs
              </span>
              <h2 className="h3 fw-600 mb-3">
                Common Questions From {cityData.city} Businesses
              </h2>
              <p className="fz-font-md neutral-500 mb-4" style={{ lineHeight: 1.65 }}>
                Straightforward answers on local budgets, timelines, and account ownership.
              </p>
              <div className="d-flex flex-wrap gap-2">
                {cityData.relatedCities.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    className="orisa-city-chip text-decoration-none"
                  >
                    {rel.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-lg-8">
              <FaqAccordionList items={cityData.faqs} />
            </div>
          </div>
        </div>
      </section>

      <GrowthAuditCtaSection />
    </main>
  );
}
