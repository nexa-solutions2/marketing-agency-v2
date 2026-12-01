'use client';

import { useSite } from '@/components/common/SiteProvider';

const MARKETING_HIGHLIGHTS = [
  {
    id: 'paid-acquisition',
    tag: '01 · Paid Media',
    title: 'Performance Ads & ROAS',
    summary:
      'High-intent Google Search, Meta, Facebook, and Instagram ad campaigns built to scale qualified leads profitably.',
  },
  {
    id: 'organic-seo',
    tag: '02 · Search Growth',
    title: 'SEO & Content Pipeline',
    summary:
      'Technical audits, intent-driven landing pages, and authority building that convert organic search traffic into pipeline.',
  },
  {
    id: 'web-cro',
    tag: '03 · Conversion UI',
    title: 'Web, Ecommerce & CRO',
    summary:
      'Fast, mobile-first websites, custom ecommerce stores, and landing page experiments engineered for maximum conversion.',
  },
  {
    id: 'automation-analytics',
    tag: '04 · Automation & AI',
    title: 'CRM, SaaS & AI Workflows',
    summary:
      'Automated lead nurturing, server-side GA4 attribution, and AI business automation that connect marketing to revenue.',
  },
];

export function MarketingHighlightsSection() {
  const { setActiveModal } = useSite();

  return (
    <section id="marketing-solutions" className="pt-40 pb-40 lg:px-10">
      <div className="container">
        <div className="row g-3 align-items-end justify-content-between pb-40">
          <div className="col-lg-8">
            <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
              Marketing &amp; Growth Focus
            </span>
            <h2 className="h4 fw-600 mb-0">
              What We Can Help You Scale Next
            </h2>
          </div>
          <div className="col-lg-4 d-flex justify-content-lg-end">
            <p className="fz-font-md neutral-500 mb-0">
              Modular growth sprints built for startups, ecommerce brands, and small businesses.
            </p>
          </div>
        </div>

        <div className="row g-3">
          {MARKETING_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.id}
              className="col-xl-3 col-md-6 col-12 at_fade_anim pt-12"
              data-delay={String(0.08 + idx * 0.06)}
              data-fade-from="bottom"
            >
              <article className="bg-neutral-50 border-100 rounded-2 p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <span className="fz-font-label text-uppercase fw-700 theme-primary d-block mb-2">
                    {item.tag}
                  </span>
                  <h3 className="h6 fw-600 mb-2 neutral-900">{item.title}</h3>
                  <p className="fz-font-md neutral-500 mb-3" style={{ lineHeight: 1.55 }}>
                    {item.summary}
                  </p>
                </div>
                <button
                  type="button"
                  className="border-0 bg-transparent p-0 text-start fz-font-label text-uppercase fw-700 neutral-900 hover:text-[#F0460E]"
                  onClick={() =>
                    setActiveModal({
                      type: 'audit',
                      source: `Marketing Highlight: ${item.title}`,
                    })
                  }
                >
                  Request Audit →
                </button>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
