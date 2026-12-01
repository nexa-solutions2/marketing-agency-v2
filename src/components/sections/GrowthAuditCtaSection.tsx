'use client';

import Link from 'next/link';
import { EXPANDED_SERVICE_TRACKS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

const CTA_HIGHLIGHTS = [
  { value: '4.2x', label: 'Avg. Paid ROAS' },
  { value: '24h', label: 'Audit Turnaround' },
  { value: '100%', label: 'Custom Roadmap' },
];

export function GrowthAuditCtaSection() {
  const { setActiveModal, navigateTo } = useSite();

  return (
    <section
      id="growth-audit"
      className="home-3-section-8 orisa-light-cta-section pt-70 pb-70 lg:px-10"
    >
      <div className="container">
        <div className="orisa-light-cta-shell">
          {/* Premium Hex Mesh SVG Background */}
          <svg
            aria-hidden="true"
            className="orisa-light-cta-mesh pointer-events-none absolute inset-0 w-full h-full opacity-[0.15]"
          >
            <defs>
              <pattern
                id="cbModernHexMesh"
                width="56"
                height="96"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M28 0L56 16V48L28 64L0 48V16L28 0ZM28 64V96M0 48L-28 64M56 48L84 64"
                  fill="none"
                  stroke="#F0460E"
                  strokeWidth="1.2"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cbModernHexMesh)" />
          </svg>

          {/* Soft Ambient Light Glows */}
          <div className="orisa-light-cta-glow" aria-hidden="true" />
          <div className="orisa-light-cta-glow-secondary" aria-hidden="true" />

          <div className="row g-4 g-lg-5 align-items-center position-relative z-index-1">
            <div className="col-lg-6 me-auto">
              <div className="orisa-cta-eyebrow mb-3">
                <span className="orisa-cta-eyebrow-dot" aria-hidden="true" />
                <span>Free Strategy &amp; Growth Audit</span>
              </div>

              <h2 className="orisa-light-cta-title reveal-text mb-3 neutral-900">
                Ready to grow your brand with{' '}
                <span className="theme-primary">smarter marketing?</span>
              </h2>

              <p className="orisa-light-cta-copy neutral-500 mb-4">
                Let’s build a strategy that attracts high-intent customers, automates operations, and turns digital growth into measurable revenue.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
                {EXPANDED_SERVICE_TRACKS.map((track) => (
                  <Link
                    key={track.id}
                    href={`/services#${track.id}`}
                    className="orisa-city-chip text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/services#${track.id}`);
                    }}
                  >
                    {track.badge}
                  </Link>
                ))}
              </div>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <div
                  className="at-btn-group btn-brand-1 at_fade_anim"
                  data-delay=".2"
                  data-fade-from="bottom"
                  data-ease="bounce"
                >
                  <button
                    type="button"
                    className="at-btn-circle border-0"
                    aria-label="Request a free growth audit"
                    onClick={() => setActiveModal({ type: 'audit', source: 'Growth Audit CTA' })}
                  >
                    <BtnCircleArrowIcon />
                  </button>
                  <button
                    type="button"
                    className="at-btn z-index-1 border-0"
                    onClick={() => setActiveModal({ type: 'audit', source: 'Growth Audit CTA' })}
                  >
                    Get Your Free Growth Audit
                  </button>
                  <button
                    type="button"
                    className="at-btn-circle border-0"
                    aria-label="Request a free growth audit"
                    onClick={() => setActiveModal({ type: 'audit', source: 'Growth Audit CTA' })}
                  >
                    <BtnCircleArrowIcon />
                  </button>
                </div>

                <span className="orisa-cta-reassurance fz-font-label neutral-500">
                  No lock-in · Reply within 1 business day
                </span>
              </div>

              <div className="orisa-cta-metrics-row">
                {CTA_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="orisa-cta-metric-item">
                    <span className="orisa-cta-metric-val">{item.value}</span>
                    <span className="orisa-cta-metric-lbl">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6 col-xl-5">
              <div className="orisa-light-cta-media-frame">
                <div className="p-relative rounded-4 overflow-hidden orisa-light-cta-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="img-cover w-100 d-block"
                    src="/assets/imgs/pages/Polished_Marketing_Analytics_Dashboard.png"
                    alt="Growth audit strategy session"
                  />
                  <div className="p-absolute bottom-0 start-0 m-3 m-sm-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/imgs/template/logo/favicon-md.webp"
                      alt="Nexa emblem"
                      className="orisa-cta-emblem"
                    />
                  </div>
                  <div className="orisa-cta-floating-pill">
                    <span className="orisa-cta-floating-dot" aria-hidden="true" />
                    <div>
                      <span className="orisa-cta-floating-val">+120% ROI</span>
                      <span className="orisa-cta-floating-lbl">Verified Client Lift</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
