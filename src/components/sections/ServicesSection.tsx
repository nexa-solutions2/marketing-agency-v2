'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ALL_SERVICES } from '@/data/services';
import { SERVICES } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import {
  ArrowRightDoubleIcon,
  BtnCircleArrowIcon,
  IsometricShapesIcon,
  ServiceIcon,
} from '@/components/icons/OrisaIcons';

export function ServicesSection() {
  const { navigateTo } = useSite();

  return (
    <section id="core-services" className="sec-4-home-3 orisa-services-section pt-60 pb-80 lg:px-10">
      <div className="container">
        <div className="row g-4 align-items-center justify-between">
          <div className="col-xxl-8 col-12">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase text-[#F0460E]">
                <span className="text-1">What we do</span>
                <span className="text-2">What we do</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h2 className="h3 reveal-text mb-0">
              We create digital marketing strategies that attract customers, increase conversions, strengthen brands, and drive business growth.
            </h2>
          </div>
          <div className="col-xxl-4 col-12">
            <div className="at-btn-group at_fade_anim" data-delay=".2" data-fade-from="bottom" data-ease="bounce">
              <Link
                className="at-btn-circle"
                href="/work"
                aria-label="View latest projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/work');
                }}
              >
                <BtnCircleArrowIcon />
              </Link>
              <Link
                className="at-btn z-index-1"
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/work');
                }}
              >
                View latest projects
              </Link>
              <Link
                className="at-btn-circle"
                href="/work"
                aria-label="View latest projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/work');
                }}
              >
                <BtnCircleArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Original GSAP .section-fix pinned stacking cards */}
      <div className="container section-fix pt-40 mt-2 mt-lg-4">
        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-xxl-4 col-lg-4 h-100">
            <ul className="list-unstyled navigation-sec4home3 navigation-active-item section-title-pin h-100">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <div className="item">
                    <div className="content d-flex align-items-center">
                      <span className="fz-font-md neutral-500">{service.number}</span>
                      <h3 className="h6 mb-0 hover:text-[#F0460E]">{service.navTitle}</h3>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M12.1716 8.77806L8.55964e-06 8.77806L1.47897e-06 6.77807L12.1716 6.77807L6.80761 1.41412L8.22183 -9.53337e-05L16 7.77806L8.22181 15.5562L6.80759 14.142L12.1716 8.77806Z"
                          fill="#F0460E"
                        />
                      </svg>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="row p-relative z-n1 pt-80 d-none d-lg-block">
              <div className="col-lg-2 offset-lg-7">
                <IsometricShapesIcon />
              </div>
            </div>
          </div>

          <div className="col-xxl-7 col-lg-8 offset-xxl-1 p-relative">
            <div className="scroll-section vertical-section section">
              <div className="wrapper">
                <div className="list">
                  {SERVICES.map((service) => (
                    <div key={service.id} id={service.id} className="item">
                      <div className="container bg-[#F0460E] rounded-[12px] h-100">
                        <div className="row align-items-center py-2 py-md-3 g-3 g-md-4 h-100">
                          <div className="col-lg-6 col-md-6 col-12">
                            <div className="d-flex flex-column p-3 p-md-4 justify-content-between service-card-content">
                              <div className="icon pb-10">
                                <ServiceIcon iconKey={service.iconKey} />
                              </div>
                              <span className="fz-font-3xl fw-600 mb-3 text-scale-anim text-white">
                                {service.headline}
                              </span>
                              <ul className="ps-3 text-white mb-0">
                                {service.bullets.map((bullet) => (
                                  <li key={bullet} className="bulltes_point text-white">{bullet}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="col-lg-6 col-md-6 col-12">
                            <div className="px-3 pb-3 p-md-3 ps-md-0 pe-lg-4">
                              <div className="service-card-media rounded-3 overflow-hidden">
                                <Image
                                  className="service-card-img"
                                  src={service.image}
                                  alt={service.imageAlt}
                                  width={1536}
                                  height={1024}
                                  sizes="(max-width: 767px) 90vw, 460px"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Service Pages Directory */}
      <div className="container pt-30">
        <div className="row g-4 align-items-end mb-40">
          <div className="col-lg-8">
            <span className="fz-font-label text-uppercase fw-600 theme-primary d-block mb-2">
              Dedicated Service Practices
            </span>
            <h2 className="h3 fw-600 mb-0 reveal-text">
              Explore All 8 Digital Marketing, Web Development, SEO &amp; AI Services
            </h2>
          </div>
          <div className="col-lg-4">
            <p className="fz-font-md neutral-500 mb-0">
              Each service has its own detailed scope, deliverables, timeline, FAQs, and starting investment range.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {ALL_SERVICES.map((svc, idx) => (
            <div
              key={svc.slug}
              className="col-lg-6 col-12 at_fade_anim"
              data-delay={String(0.06 + (idx % 4) * 0.05)}
              data-fade-from="bottom"
            >
              <article className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                    <span className="category-tag">{svc.badge}</span>
                  </div>
                  <h3 className="h4 fw-600 mb-2">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="neutral-900 text-decoration-none hover:text-[#F0460E]"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(`/services/${svc.slug}`);
                      }}
                    >
                      {svc.navLabel}
                    </Link>
                  </h3>
                  <p className="fz-font-md neutral-500 mb-4" style={{ lineHeight: 1.65 }}>
                    {svc.valueProposition}
                  </p>

                  <p className="fz-font-label text-uppercase fw-700 neutral-900 mb-2">
                    Key Deliverables
                  </p>
                  <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                    {svc.included.slice(0, 4).map((item) => (
                      <li key={item.title} className="d-flex align-items-start gap-2 fz-font-md neutral-800">
                        <span className="theme-primary fw-700" aria-hidden="true">✓</span>
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-top border-dark/10 d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="at-btn text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/services/${svc.slug}`);
                    }}
                  >
                    <span>
                      <span className="text-1">Explore {svc.navLabel}</span>
                      <span className="text-2">Explore {svc.navLabel}</span>
                    </span>
                  </Link>
                  <Link
                    href="/pricing"
                    className="fz-font-label text-uppercase fw-700 neutral-900 text-decoration-none hover:text-[#F0460E]"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/pricing');
                    }}
                  >
                    View Pricing →
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
