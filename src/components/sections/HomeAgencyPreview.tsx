'use client';

import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import {
  GROWTH_PROCESS_STEPS,
  SOLUTION_PILLARS,
} from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function HomeAgencyPreview() {
  const { navigateTo, setActiveModal } = useSite();
  const team = siteConfig.teamMembers;

  return (
    <section id="about-overview" className="pt-70 pb-70 p-relative lg:px-10">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          {/* Left: Our Approach & Pillars */}
          <div className="col-lg-6 at_fade_anim" data-delay=".1" data-fade-from="bottom">
            <div className="orisa-panel-card bg-neutral-50 border-100 rounded-4 p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
              <div>
                <span className="at-btn common-black text-uppercase bg-transparent mb-3 rounded-0 p-0">
                  <span className="text-uppercase text-[#F0460E]">
                    <span className="text-1">OUR APPROACH</span>
                    <span className="text-2">OUR APPROACH</span>
                  </span>
                  <i>
                    <ArrowRightDoubleIcon />
                  </i>
                </span>
                <h2 className="h4 fw-600 reveal-text mb-4">
                  Together, we turn ambitious brands into measurable search, web, and conversion growth engines.
                </h2>

                <div className="row g-3 mb-4">
                  {SOLUTION_PILLARS.map((pillar) => (
                    <div key={pillar} className="col-md-6">
                      <div className="d-flex align-items-start gap-2">
                        <svg className="flex-shrink-0 mt-1 theme-primary" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                          <path
                            d="M9 0C13.9706 0 18 4.02944 18 9C18 13.9706 13.9706 18 9 18C4.02944 18 0 13.9706 0 9C0 4.02944 4.02944 0 9 0ZM8 5V8H5V10H8V13H10V10H13V8H10V5H8Z"
                            fill="currentColor"
                          />
                        </svg>
                        <p className="mb-0 fz-font-md neutral-750">{pillar}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-top border-dark/10 d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                  <span className="d-block fz-font-xl fw-700 theme-primary">
                    {siteConfig.serviceCities.join(' · ')}
                  </span>
                  <span className="fz-font-md neutral-500">
                    Dedicated SEO, paid media, web &amp; AI delivery across India
                  </span>
                </div>
                {team.length > 0 ? (
                  <div className="d-flex align-items-center gap-2">
                    {team.map((member) => (
                      <button
                        key={member.id}
                        type="button"
                        className="border-0 bg-transparent p-0"
                        aria-label={`View ${member.name} bio`}
                        onClick={() => setActiveModal({ type: 'team', item: member })}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={member.image}
                          alt={member.name}
                          width={42}
                          height={42}
                          loading="lazy"
                          className="rounded-circle object-fit-cover border border-2 border-[#F0460E]"
                          style={{ width: '42px', height: '42px' }}
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <Link
                    href="/pricing"
                    className="orisa-pill-link text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/pricing');
                    }}
                  >
                    Explore Pricing Plans →
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right: 5-Step Process & Link to /about */}
          <div className="col-lg-6 at_fade_anim" data-delay=".2" data-fade-from="bottom">
            <div className="orisa-panel-card bg-neutral-50 border-100 rounded-4 p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <span className="fz-font-label text-uppercase fw-600 theme-primary">
                    Our 5-Step Growth Process
                  </span>
                  <span className="fz-font-label neutral-500">[ Step-by-step execution ]</span>
                </div>
                <div className="d-flex flex-column gap-2 mb-4">
                  {GROWTH_PROCESS_STEPS.map((step) => (
                    <div
                      key={step.number}
                      className="d-flex align-items-start gap-3 p-3 rounded-3 bg-neutral-0 border-100"
                    >
                      <span className="fz-font-md fw-700 theme-primary">{step.number}</span>
                      <div>
                        <h3 className="h6 fw-600 mb-1">{step.title}</h3>
                        <p className="fz-font-md neutral-500 mb-0">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div className="at-btn-group">
                  <Link
                    className="at-btn-circle"
                    href="/about"
                    aria-label="Explore our team and process"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/about');
                    }}
                  >
                    <BtnCircleArrowIcon />
                  </Link>
                  <Link
                    className="at-btn z-index-1"
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/about');
                    }}
                  >
                    About agency &amp; process
                  </Link>
                  <Link
                    className="at-btn-circle"
                    href="/about"
                    aria-label="Explore our team and process"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/about');
                    }}
                  >
                    <BtnCircleArrowIcon />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
