'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/marketing-data';
import { RippleImage } from '@/components/common/RippleImage';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  return (
    <section id="faqs" className="pt-60 pb-80 lg:px-10">
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-lg-5">
            <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
              Frequently Asked Questions
            </span>
            <h2 className="h3 fw-600 mb-3 reveal-text">Clear Answers Before We Start</h2>
            <p className="fz-font-md neutral-500 mb-4" style={{ lineHeight: 1.65 }}>
              Everything small businesses, startups, and enterprise teams ask about timelines, affordable retainers, SEO, and custom software delivery.
            </p>

            <div
              className="orisa-faq-media-wrap at_fade_anim p-relative rounded-2 overflow-hidden border-100"
              data-delay=".15"
              data-fade-from="bottom"
            >
              <div className="anim-zoomin-wrap overflow-hidden rounded-2">
                <div className="anim-zoomin">
                  <RippleImage
                    src="/assets/imgs/Trusted_sec/02_digital_marketing_agency_team.png"
                    alt="Nexa digital marketing, SEO, and web engineering team consulting"
                    className="ripple-image ripples orisa-faq-media"
                    imgClassName="w-100 h-100 object-fit-cover"
                    width={1088}
                    height={738}
                  />
                </div>
              </div>
              <div className="orisa-faq-media-badge">
                <span className="orisa-faq-badge-dot" aria-hidden="true" />
                <span className="fz-font-label text-uppercase fw-600 neutral-900">
                  1-Business-Day Strategy Response
                </span>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="d-flex flex-column gap-3">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-neutral-50 border-100 rounded-2 p-4 at_fade_anim"
                    data-delay={String(0.08 + idx * 0.06)}
                    data-fade-from="bottom"
                  >
                    <button
                      type="button"
                      className="w-100 border-0 bg-transparent text-start d-flex align-items-center justify-content-between gap-3 p-0"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    >
                      <span className="fz-24 fw-550 mb-0 neutral-900">{faq.question}</span>
                      <span className="theme-primary fw-700 fz-font-xl flex-shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="fz-font-md neutral-500 mt-3 mb-0" style={{ lineHeight: 1.65 }}>
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
