'use client';

import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { HERO_PILLARS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

const TEAM_DEPARTMENTS = [
  {
    code: '01',
    role: 'Technical & Local SEO Desk',
    focus: 'Site architecture, Core Web Vitals, schema markup, Google Business Profile, and commercial content.',
    href: '/services/seo-services',
  },
  {
    code: '02',
    role: 'Performance Media & Social Desk',
    focus: 'High-intent Google Ads, Meta lead generation, conversion tracking, and creative testing.',
    href: '/services/google-ads-ppc',
  },
  {
    code: '03',
    role: 'Web & Ecommerce Engineering',
    focus: 'Next.js marketing sites, Shopify and custom ecommerce stores, and SaaS application interfaces.',
    href: '/services/website-development',
  },
  {
    code: '04',
    role: 'AI Business Automation & CRM',
    focus: 'WhatsApp lead routing, AI triage workflows, reporting dashboards, and API integrations.',
    href: '/services/ai-automation',
  },
];

export function TeamSection() {
  const { setActiveModal, navigateTo } = useSite();
  const team = siteConfig.teamMembers;

  return (
    <section id="team" className="home-3-section-9 p-relative lg:px-10">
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

      <div className="pt-80 pb-40 overflow-hidden">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12">
              <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                <span className="text-uppercase">
                  <span className="text-1">OUR TEAM STRUCTURE</span>
                  <span className="text-2">OUR TEAM STRUCTURE</span>
                </span>
                <i>
                  <ArrowRightDoubleIcon />
                </i>
              </span>
            </div>
            <div className="col-lg-5 h-100">
              <h2 className="h1 section-title fw-500 fz-ds-1 lh-1 reveal-text">
                {team.length > 0 ? 'Behind the Visionaries' : 'Cross-Functional Growth Pods'}
              </h2>
            </div>

            <div className="col-lg-5 ms-auto">
              <p className="fz-font-3xl mb-4">
                Strategists, SEO specialists, and full-stack engineers working together across {siteConfig.serviceCities.join(', ')}.
              </p>
              <div className="at-btn-group at_fade_anim" data-delay=".4" data-fade-from="bottom" data-ease="bounce">
                <Link
                  href="/contact"
                  className="at-btn-circle"
                  aria-label="Talk to our team"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/contact');
                  }}
                >
                  <BtnCircleArrowIcon />
                </Link>
                <Link
                  href="/contact"
                  className="at-btn z-index-1"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/contact');
                  }}
                >
                  Talk to Our Team
                </Link>
                <Link
                  href="/contact"
                  className="at-btn-circle"
                  aria-label="Talk to our team"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/contact');
                  }}
                >
                  <BtnCircleArrowIcon />
                </Link>
              </div>
            </div>
          </div>

          {team.length > 0 ? (
            <div className="row pt-80 g-4">
              {team.map((member, index) => (
                <div
                  key={member.id}
                  className={`col-lg-3 col-md-6${index % 2 === 0 ? ' pt-md-5' : ''} changeless`}
                >
                  <div className="team-card">
                    <div className="team-card-image">
                      <div className="anim-zoomin-wrap overflow-hidden">
                        <div className="anim-zoomin">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={member.image}
                            alt={member.name}
                            width={400}
                            height={480}
                            loading="lazy"
                            className="img-cover"
                          />
                        </div>
                      </div>
                    </div>
                    <a
                      href={`#${member.id}`}
                      className="team-card-icon"
                      aria-label={`View ${member.name} profile`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveModal({ type: 'team', item: member });
                      }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path
                          d="M7.85986 2.43872L1.7123 8.58629L0.702148 7.57614L6.84971 1.42857H1.43131V0H9.28843V7.85714H7.85986V2.43872Z"
                          fill="currentColor"
                        />
                      </svg>
                    </a>
                    <div className="team-card-content">
                      <a
                        href={`#${member.id}`}
                        className="team-card-name"
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveModal({ type: 'team', item: member });
                        }}
                      >
                        <h3 className="h6 fz-font-2xl">{member.name}</h3>
                      </a>
                      <p className="team-card-position fz-font-sm m-0 common-white">{member.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="row pt-60 g-4">
              {TEAM_DEPARTMENTS.map((dept) => (
                <div key={dept.code} className="col-lg-3 col-md-6">
                  <div className="bg-neutral-50 border-100 rounded-4 p-4 h-100 d-flex flex-column justify-content-between">
                    <div>
                      <span className="fz-font-label fw-700 theme-primary d-block mb-2">
                        [{dept.code}]
                      </span>
                      <h3 className="h5 fw-600 mb-2 neutral-900">{dept.role}</h3>
                      <p className="fz-font-md neutral-500 mb-4" style={{ lineHeight: 1.6 }}>
                        {dept.focus}
                      </p>
                    </div>
                    <Link
                      href={dept.href}
                      className="fz-font-label fw-700 text-uppercase theme-primary text-decoration-none"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(dept.href);
                      }}
                    >
                      Explore Practice →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="row">
            <div className="col-12 order-5">
              <div
                className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center pb-50 pt-50 gap-md-4 gap-2 at_fade_anim"
                data-fade-from="bottom"
                data-duration="1.2"
              >
                {HERO_PILLARS.map((tag) => (
                  <p key={`team-tag-${tag}`} className="neutral-900 mb-0">
                    {tag}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
