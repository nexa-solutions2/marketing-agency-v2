'use client';

import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import {
  ArrowRightDoubleIcon,
  BtnCircleArrowIcon,
  IsometricShapesIcon,
  ServiceIcon,
} from '@/components/icons/OrisaIcons';

const FEATURED_SERVICE_LINKS = [
  {
    href: '/services/seo-services',
    badge: 'Local & Technical Search',
    title: 'SEO Services India & Google Maps Growth',
    summary: 'Commercial keyword architecture, GBP optimization & Core Web Vitals.',
  },
  {
    href: '/services/website-development',
    badge: 'Web Engineering',
    title: 'Fast Custom Website & Ecommerce Development',
    summary: 'Mobile-first Next.js & Shopify builds ready to convert.',
  },
  {
    href: '/services/google-ads-ppc',
    badge: 'Paid Acquisition',
    title: 'Google Ads PPC & Social Media Marketing',
    summary: 'High-intent Search, Shopping & Meta lead-gen funnels.',
  },
  {
    href: '/services/ai-automation',
    badge: 'Software, SaaS & AI',
    title: 'AI Business Automation, Mobile Apps & SaaS',
    summary: 'WhatsApp/CRM lead workflows, RAG assistants & custom software.',
  },
];

export function HomeServicesPreview() {
  const { navigateTo } = useSite();

  return (
    <section id="services" className="sec-4-home-3 orisa-services-section pt-70 pb-70 lg:px-10">
      <div className="container">
        <div className="row g-4 align-items-center justify-between">
          <div className="col-xxl-8 col-lg-8 col-12">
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
          <div className="col-xxl-4 col-lg-4 col-12 d-flex justify-content-lg-end">
            <div className="at-btn-group at_fade_anim" data-delay=".2" data-fade-from="bottom" data-ease="bounce">
              <Link
                className="at-btn-circle"
                href="/services"
                aria-label="Explore all services"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/services');
                }}
              >
                <BtnCircleArrowIcon />
              </Link>
              <Link
                className="at-btn z-index-1"
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/services');
                }}
              >
                Explore all services
              </Link>
              <Link
                className="at-btn-circle"
                href="/services"
                aria-label="Explore all services"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/services');
                }}
              >
                <BtnCircleArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Original GSAP .section-fix pinned stacking cards */}
      <div className="container section-fix pt-20 mt-1 mt-lg-2">
        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-xxl-4 col-lg-4">
            <ul className="list-unstyled navigation-sec4home3 navigation-active-item section-title-pin">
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
            <div className="row p-relative z-n1 pt-130 mt-10 d-none d-lg-block">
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
                    <div key={service.id} className="item">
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
                                  <li key={bullet} className="bulltes_point text-white">
                                    {bullet}
                                  </li>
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

      {/* Specialized Capabilities Quick Strip linking to dedicated Service URLs */}
      <div className="container pt-2">
        <div className="row g-4">
          {FEATURED_SERVICE_LINKS.map((track, idx) => (
            <div
              key={track.href}
              className="col-xl-3 col-md-6 col-12 at_fade_anim"
              data-delay={String(0.1 + idx * 0.08)}
              data-fade-from="bottom"
            >
              <Link
                href={track.href}
                className="orisa-mini-card d-flex flex-column justify-content-between h-100 text-decoration-none"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(track.href);
                }}
              >
                <div>
                  <span className="fz-font-label text-uppercase theme-primary fw-600 d-block mb-2">
                    {track.badge}
                  </span>
                  <h3 className="h6 fw-600 mb-2 neutral-900">{track.title}</h3>
                  <p className="fz-font-md neutral-500 mb-3">{track.summary}</p>
                </div>
                <span className="fz-font-label text-uppercase fw-600 neutral-900 d-inline-flex align-items-center gap-2">
                  Explore service <ArrowRightDoubleIcon />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
