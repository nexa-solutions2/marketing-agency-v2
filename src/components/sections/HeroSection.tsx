'use client';

import Link from 'next/link';
import { HERO_AVATARS, HERO_PILLARS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { RippleImage } from '@/components/common/RippleImage';
import { OdometerNumber } from '@/components/common/OdometerNumber';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon, PersonAvatarIcon } from '@/components/icons/OrisaIcons';

export function HeroSection() {
  const { navigateTo, setActiveModal } = useSite();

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
                alt="Client growth results"
                className="ripple-image ripples rounded-2 overflow-hidden"
              />
              <div className="testimonial-content p-3">
                <p className="h6 fw-400 reveal-text py-3 mb-0">
                  “Real experiences. Real results. Hear from clients who’ve gained clarity, confidence, and financial growth.”
                </p>
                <div className="testimonial-author d-flex align-items-start mb-0 gap-2">
                  <div className="testimonial-left-img size-30 rounded-2 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/assets/imgs/home/home_02.png" alt="Hannah Lee" />
                  </div>
                  <div className="testimonial-content">
                    <p className="h6 testimonial-content-author-name fw-600 mb-0 fz-font-md">Hannah Lee</p>
                    <p className="testimonial-content-author-position m-0 fz-font-label">Creative Director</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xxl-5 col-lg-5 align-self-center order-1 order-lg-2">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">Performance Marketing &amp; Engineering Agency</span>
                <span className="text-2">Performance Marketing &amp; Engineering Agency</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h1 className="fw-900 lh-1 mt-10">
              We Build <span className="theme-primary">Digital</span> Experiences <br /> That Move Business <span className="theme-primary">Forward</span>
            </h1>
            <p className="fz-font-lg neutral-500 mb-35 mt-25">
              Web, Mobile, Software, AI, SEO, and Digital Marketing solutions for startups and small businesses across Delhi, Noida, Mumbai, Aligarh, and worldwide.
            </p>
            <div className="d-flex flex-wrap align-items-center gap-4">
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

              <Link
                href="/contact"
                className="at-btn common-black border-bottom-900 hover:border-[#F0460E] text-uppercase bg-transparent rounded-0 p-0 pb-2"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveModal({ type: 'audit', source: 'Hero View Pricing Plan' });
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="img-cover" src="/assets/imgs/home/home_02.png" alt="Nexa global marketing clients" />
              <div className="cilent-word-wide-content p-absolute bottom-0 end-0 m-lg-5 m-md-4 m-4">
                <span className="fw-800 fz-font-4xl neutral-900">
                  <OdometerNumber count="5" suffix="K+" />
                </span>
                <p className="h6 fz-font-md mb-3 mt-3">Clients worldwide</p>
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
              className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center pb-40 gap-md-5 gap-2 at_fade_anim"
              data-fade-from="bottom"
              data-duration="1.2"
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
