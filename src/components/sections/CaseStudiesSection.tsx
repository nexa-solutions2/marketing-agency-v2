'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CASE_STUDIES, HERO_PILLARS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function CaseStudiesSection() {
  const { navigateTo } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(CASE_STUDIES.map((c) => c.category)))],
    [],
  );

  const visibleStudies = useMemo(() => {
    if (selectedCategory === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="case-studies" className="sec-6-home-3 portfolio-area bg-neutral-50 pt-70 pb-40 lg:px-10">
      <div className="container">
        <div className="row g-4 align-items-end mb-30">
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
          <div className="col-xxl-3 col-lg-4 ms-auto d-flex justify-content-lg-end">
            <div className="at-btn-group">
              <Link
                href="/free-seo-audit"
                className="at-btn-circle"
                aria-label="Request a project proposal"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/free-seo-audit');
                }}
              >
                <BtnCircleArrowIcon />
              </Link>
              <Link
                href="/free-seo-audit"
                className="at-btn z-index-1"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/free-seo-audit');
                }}
              >
                Start Your Project
              </Link>
              <Link
                href="/free-seo-audit"
                className="at-btn-circle"
                aria-label="Request a project proposal"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/free-seo-audit');
                }}
              >
                <BtnCircleArrowIcon />
              </Link>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="d-flex flex-wrap gap-2 mb-40" role="tablist" aria-label="Filter case studies">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`orisa-filter-tab${active ? ' is-active' : ''}`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="row">
          {visibleStudies.map((study) => {
            const caseHref = `/work/${study.slug ?? study.id}`;
            return (
              <article
                key={study.id}
                id={study.id}
                className="alt-portfolio-item card-portfolio mb-50 at-hover-item col-lg-6"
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
                      <span className="bg-transparent text-uppercase border px-3 py-1 rounded-[5px] common-white fz-font-label">
                        {study.category}
                      </span>
                      <h3 className="h5 fw-500 text-white mb-0 mt-15">{study.metric}</h3>
                    </div>
                  </div>
                  {study.featured && (
                    <span className="alt-portfolio-tag bg-theme-primary px-3 py-2 rounded-pill p-absolute top-0 end-0 m-4 fz-10 fw-600 text-white z-index-3">
                      FEATURED CASE
                    </span>
                  )}
                </Link>

                <div className="alt-portfolio-content d-flex justify-content-between rounded-[5px] mb-2">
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

                <p className="fz-font-md neutral-500 mb-3">{study.description}</p>

                <div className="d-flex flex-wrap gap-2">
                  {study.channels.map((ch) => (
                    <span key={ch} className="orisa-pill-link">
                      {ch}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="row">
          <div className="col-12 order-5">
            <div
              className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center pb-30 pt-20 gap-md-4 gap-2"
            >
              {HERO_PILLARS.map((tag) => (
                <p key={`case-tag-${tag}`} className="neutral-900 mb-0">
                  {tag}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
