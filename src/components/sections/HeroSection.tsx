'use client';

import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site.config';
import { HERO_AVATARS, HERO_PILLARS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { RippleImage } from '@/components/common/RippleImage';
import { OdometerNumber } from '@/components/common/OdometerNumber';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon, PersonAvatarIcon } from '@/components/icons/OrisaIcons';

export function HeroSection() {
  const { navigateTo } = useSite();
  const primaryStat = siteConfig.verifiedStats[0];
  const testimonial = siteConfig.featuredTestimonial;

  return (
    <section id="hero" className="sec-1-home-3 pt-110 p-relative lg:px-10">
      <div className="position-absolute w-100 h-100 d-grid top-0 md:grid-cols-7 gap-0 z-n1 opacity-10">
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-dark/10" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-dark/10" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-dark/10" />
        </div>
        <div className="position-relative h-100 border-r border-dark/01 md:border-none">
          <div className="absolute bottom-0 left-0 right-0 border-dark/10" />
          <div className="absolute top-[20%] left-0 right-0 h-[30%] bg-gradient-to-b from-black/5 to-transparent pointer-events-none" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-dark/10" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-dark/10" />
        </div>
        <div className="position-relative h-100 overflow-hidden d-md-block border-dark/01">
          <div className="absolute bottom-0 left-0 right-0 border-dark/10" />
        </div>
      </div>

      <div className="container pt-xxl-0 pt-110">
        <div className="row g-xxl-5 g-4 align-items-center">
          <div className="col-lg-3 col-md-6 order-2 order-lg-1 mb-lg-5 mb-4">
            <div className="testimonial-cart pe-xxl-5">
              <RippleImage
                src="/assets/imgs/home/home_01.png"
                alt="Nexa digital marketing and technical SEO analytics overview"
                className="ripple-image ripples rounded-2 overflow-hidden"
                width={1536}
                height={1024}
                priority
              />
              <div className="testimonial-content p-3">
                {testimonial ? (
                  <>
                    <p className="h6 fw-400 py-3 mb-0">&ldquo;{testimonial.quote}&rdquo;</p>
                    <div className="testimonial-author d-flex align-items-start mb-0 gap-2">
                      {testimonial.image && (
                        <div className="testimonial-left-img size-30 rounded-2 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={testimonial.image}
                            alt={testimonial.author}
                            width={30}
                            height={30}
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="testimonial-content">
                        <p className="h6 testimonial-content-author-name fw-600 mb-0 fz-font-md">
                          {testimonial.author}
                        </p>
                        <p className="testimonial-content-author-position m-0 fz-font-label">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="fz-font-lg fw-400 py-3 mb-2">
                      Need clarity on why your site isn&apos;t ranking or converting? Request a manual SEO &amp; funnel teardown.
                    </p>
                    <Link
                      href="/free-seo-audit"
                      className="fz-font-label fw-700 text-uppercase theme-primary text-decoration-none d-inline-flex align-items-center gap-2"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/free-seo-audit');
                      }}
                    >
                      Get Free SEO Audit <ArrowRightDoubleIcon />
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="col-xxl-5 col-lg-5 align-self-center order-1 order-lg-2">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">Digital Marketing, SEO &amp; Engineering</span>
                <span className="text-2">Digital Marketing, SEO &amp; Engineering</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h1 className="fw-900 lh-1 mt-10">
              We Build  <span className="theme-primary">Digital </span>
              <span className="theme-primary">Experiences</span> That Move Business <span className="theme-primary"> Forward </span>
            </h1>
            <p className="fz-font-lg fw-450 mb-35 mt-25">
              {siteConfig.name} Web, Mobile, Software, AI, SEO, and Digital Marketing solutions for startups and small businesses across Delhi, Noida, Mumbai, Aligarh, and worldwide.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-4">
              <div className="at-btn-group">
                <Link
                  className="at-btn-circle"
                  href="/free-seo-audit"
                  aria-label="Request a free SEO audit"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/free-seo-audit');
                  }}
                >
                  <BtnCircleArrowIcon />
                </Link>
                <Link
                  className="at-btn z-index-1"
                  href="/free-seo-audit"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/free-seo-audit');
                  }}
                >
                  Get Free SEO Audit
                </Link>
                <Link
                  className="at-btn-circle"
                  href="/free-seo-audit"
                  aria-label="Request a free SEO audit"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/free-seo-audit');
                  }}
                >
                  <BtnCircleArrowIcon />
                </Link>
              </div>

              <Link
                href="/pricing"
                className="at-btn common-black border-bottom-900 hover:border-[#F0460E] text-uppercase bg-transparent rounded-0 p-0 pb-2"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/pricing');
                }}
              >
                <span className="text-uppercase hover:text-[#F0460E]">
                  <span className="text-1">View Pricing Plan</span>
                  <span className="text-2">View Pricing Plan</span>
                </span>
                <i>
                  <ArrowRightDoubleIcon />
                </i>
              </Link>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 order-3">
            <div className="p-relative rounded-2 fix cilent-word-wide changeless">
              <Image
                className="img-cover w-100 h-auto"
                src="/assets/imgs/home/home_02.png"
                alt="Nexa digital marketing and engineering team serving India"
                width={1081}
                height={1455}
                sizes="(max-width: 767px) 94vw, (max-width: 1199px) 45vw, 420px"
                priority
              />
              <div className="cilent-word-wide-content p-absolute bottom-0 end-0 m-lg-5 m-md-4 m-4">
                {primaryStat ? (
                  <>
                    <span className="fw-800 fz-font-4xl neutral-900">
                      <OdometerNumber
                        prefix={primaryStat.prefix}
                        count={primaryStat.count}
                        suffix={primaryStat.suffix}
                      />
                    </span>
                    <p className="h6 fz-font-md mb-3 mt-3">{primaryStat.label}</p>
                  </>
                ) : (
                  <>
                    <span className="fw-800 fz-font-3xl neutral-900 d-block">
                      5K+
                    </span>
                    <p className="h6 fz-font-md mb-3 mt-2 neutral-500">
                      SEO, Websites, Ads &amp; AI Automation
                    </p>
                  </>
                )}
                <div className="hero-client-avatars position-relative d-flex align-items-center">
                  {HERO_AVATARS.map((avatar, index) => (
                    <div
                      key={avatar.id}
                      className={`avatar hero-avatar-badge z-index-${index + 1}`}
                      style={{ background: avatar.bg, color: avatar.fg }}
                      role="img"
                      aria-label={avatar.label}
                      title={avatar.label}
                    >
                      <PersonAvatarIcon />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 order-5">
            <div
              className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center pb-40 gap-md-5 gap-2"
            >
              {HERO_PILLARS.map((tag) => (
                <p key={tag} className="neutral-900 mb-0">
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
