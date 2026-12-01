'use client';

import Link from 'next/link';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface QuickAnchor {
  label: string;
  href: string;
}

interface PageHeroProps {
  badge: string;
  title: string;
  highlight?: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  anchors?: QuickAnchor[];
  ctaLabel?: string;
  ctaSource?: string;
}

export function PageHero({
  badge,
  title,
  highlight,
  description,
  breadcrumbs,
  anchors = [],
  ctaLabel = 'Get Free Growth Audit',
  ctaSource = 'Page Hero CTA',
}: PageHeroProps) {
  const { navigateTo, setActiveModal } = useSite();

  return (
    <section className="orisa-page-hero pt-140 pb-60 p-relative overflow-hidden lg:px-10">
      <div className="container">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="orisa-breadcrumb list-unstyled d-flex flex-wrap align-items-center gap-2 mb-0">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="d-inline-flex align-items-center gap-2 fz-font-label">
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="neutral-500 text-decoration-none hover:text-[#F0460E]"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(crumb.href!);
                      }}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="neutral-900 fw-600" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && <span className="neutral-500 opacity-50">/</span>}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="row g-4 align-items-end">
          <div className="col-lg-8">
            <span className="at-btn common-black text-uppercase bg-transparent mb-3 rounded-0 p-0">
              <span className="text-uppercase text-[#F0460E]">
                <span className="text-1">{badge}</span>
                <span className="text-2">{badge}</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>

            <h1 className="orisa-page-hero-title fw-900 lh-1 mb-3 reveal-text">
              {title}{' '}
              {highlight && <span className="theme-primary">{highlight}</span>}
            </h1>

            <p className="fz-font-lg neutral-500 mb-0" style={{ maxWidth: '680px', lineHeight: 1.65 }}>
              {description}
            </p>
          </div>

          <div className="col-lg-4 d-flex justify-content-lg-end">
            <div className="at-btn-group">
              <button
                type="button"
                className="at-btn-circle border-0"
                aria-label={ctaLabel}
                onClick={() => setActiveModal({ type: 'audit', source: ctaSource })}
              >
                <BtnCircleArrowIcon />
              </button>
              <button
                type="button"
                className="at-btn z-index-1 border-0"
                onClick={() => setActiveModal({ type: 'audit', source: ctaSource })}
              >
                {ctaLabel}
              </button>
              <button
                type="button"
                className="at-btn-circle border-0"
                aria-label={ctaLabel}
                onClick={() => setActiveModal({ type: 'audit', source: ctaSource })}
              >
                <BtnCircleArrowIcon />
              </button>
            </div>
          </div>
        </div>

        {anchors.length > 0 && (
          <div className="d-flex flex-wrap gap-2 mt-4 pt-3 border-top border-dark/10">
            {anchors.map((anchor) => (
              <Link
                key={anchor.href + anchor.label}
                href={anchor.href}
                className="orisa-pill-link text-decoration-none"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(anchor.href);
                }}
              >
                {anchor.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
