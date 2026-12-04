'use client';

import Link from 'next/link';
import Image from 'next/image';
import { CASE_STUDIES } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function HomeWorkPreview() {
  const { navigateTo } = useSite();
  const featuredStudies = CASE_STUDIES.filter((s) => s.featured).slice(0, 2);

  return (
    <section id="case-studies" className="sec-6-home-3 portfolio-area bg-neutral-50 pt-70 pb-60 lg:px-10">
      <div className="container">
        <div className="row g-4 align-items-end mb-40">
          <div className="col-lg-8">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">OUR WORK</span>
                <span className="text-2">OUR WORK</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h2 className="h4 reveal-text mb-0">Real Campaigns. Proven Results.</h2>
          </div>
          <div className="col-xxl-4 col-lg-4 ms-auto d-flex justify-content-lg-end">
            <div className="at-btn-group at_fade_anim" data-delay=".2" data-fade-from="bottom" data-ease="bounce">
              <Link
                className="at-btn-circle"
                href="/work"
                aria-label="Explore all 6 case studies"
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
                Explore all 6 projects
              </Link>
              <Link
                className="at-btn-circle"
                href="/work"
                aria-label="Explore all 6 case studies"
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

        <div className="row">
          {featuredStudies.map((study, idx) => {
            const caseHref = `/work/${study.slug ?? study.id}`;
            return (
              <div
                key={study.id}
                className="alt-portfolio-item card-portfolio mb-35 at-hover-item col-lg-6 at_fade_anim"
                data-delay={String(0.1 + idx * 0.1)}
                data-fade-from="bottom"
                data-category={study.category}
              >
                <Link
                  href={caseHref}
                  className="alt-portfolio-thumb mb-15 p-relative fix d-block"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(caseHref);
                  }}
                >
                  <Image
                    className="w-100 alt-portfolio-img"
                    src={study.image}
                    alt={study.title}
                    width={1920}
                    height={869}
                    sizes="(max-width: 991px) 94vw, 600px"
                  />
                  <div className="alt-portfolio-btn">
                    <div className="content changeless">
                      <span className="bg-transparent text-uppercase border px-3 py-1 rounded-2 common-white fz-font-label">
                        {study.category}
                      </span>
                      <h3 className="h5 fw-500 text-white mb-0 mt-15">{study.metric}</h3>
                    </div>
                  </div>
                  <span className="alt-portfolio-tag bg-theme-primary px-3 py-2 rounded-pill p-absolute top-0 end-0 m-4 fz-10 fw-600 text-white z-index-3">
                    FEATURED CASE
                  </span>
                </Link>
                <div className="alt-portfolio-content d-flex justify-content-between rounded-[5px]">
                  <h3 className="h6 alt-portfolio-title mb-0 fw-600">
                    <Link
                      href={caseHref}
                      className="common-underline"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(caseHref);
                      }}
                    >
                      {study.title}
                    </Link>
                  </h3>
                  <Link
                    href={caseHref}
                    className="alt-portfolio-plus neutral-950 d-flex align-items-center gap-2"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(caseHref);
                    }}
                  >
                    <span className="fz-font-label neutral-900 text-uppercase fw-600">View case</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="11" viewBox="0 0 12 11" fill="none" aria-hidden="true">
                      <path d="M4.512 10.8V0H6.984V10.8H4.512ZM0 6.6V4.2H11.52V6.6H0Z" fill="currentColor" />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick access strip for all 6 case studies */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-3 border-top border-dark/10">
          <div className="d-flex flex-wrap align-items-center gap-2">
            <span className="fz-font-label text-uppercase fw-600 neutral-500 me-2">All Portfolio Work:</span>
            {CASE_STUDIES.map((study) => {
              const caseHref = `/work/${study.slug ?? study.id}`;
              return (
                <Link
                  key={study.id}
                  href={caseHref}
                  className="orisa-pill-link text-decoration-none"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(caseHref);
                  }}
                >
                  {study.title}
                </Link>
              );
            })}
          </div>
          <Link
            href="/work"
            className="fz-font-label text-uppercase fw-600 theme-primary text-decoration-none d-inline-flex align-items-center gap-2"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/work');
            }}
          >
            View full portfolio <ArrowRightDoubleIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
