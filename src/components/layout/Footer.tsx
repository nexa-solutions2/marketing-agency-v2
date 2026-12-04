'use client';

import Link from 'next/link';
import { getWhatsAppHref, siteConfig } from '@/config/site.config';
import { useSite } from '@/components/common/SiteProvider';
import { IsometricShapesIcon, SocialIconsList } from '@/components/icons/OrisaIcons';

export function Footer() {
  const { navigateTo } = useSite();

  return (
    <footer id="contact" className="orisa-footer-root">
      <div className="at-footer-area lg:px-12 mp-footer-style orisa-light-footer pt-80 pb-0 bg-neutral-50">
        <div className="container">
          <div className="row g-4 g-lg-5 pb-45 align-items-start">
            <div className="col-lg-3 col-md-7 col-12">
              <div className="footer-3-logo orisa-footer-logo-wrap">
                <h2 className="orisa-footer-brand mb-0 neutral-900 fw-600">
                  <Link
                    href="/"
                    className="orisa-footer-brand-link"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/');
                    }}
                  >
                    {siteConfig.name}
                    <sup className="orisa-footer-reg theme-primary fw-500">®</sup>
                  </Link>
                </h2>
              </div>
              <p className="fz-font-md neutral-500 mt-3 mb-0">
                SEO, Google Ads, Website &amp; Ecommerce Development, and AI Business Automation across Aligarh, Noida, Delhi &amp; Mumbai.
              </p>
              <div className="alt-footer-social-item white-mode pt-4">
                <SocialIconsList variant="footer" />
              </div>
            </div>

            <div className="col-lg-2 col-md-5 col-12 align-self-lg-end">
              <div className="d-flex flex-wrap align-items-end gap-3 gap-md-4 mb-lg-5 mb-2">
                <div className="footer-3-hours neutral-900">
                  <span className="d-block fz-font-md neutral-500">Mo - Sa</span>
                  <p className="h5 fw-500 neutral-900 mb-0">10am - 7pm</p>
                </div>
                <Link
                  href="/free-seo-audit"
                  className="sale-off text-white text-decoration-none border-0"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/free-seo-audit');
                  }}
                >
                  FREE SEO AUDIT
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12 me-auto">
              <div className="d-flex flex-column gap-3">
                <span className="d-block fz-font-label neutral-500 fw-600 text-uppercase">GET IN TOUCH</span>
                <p className="h6 neutral-900 mb-1 fw-medium">
                  <a
                    href={`tel:${siteConfig.phoneTel}`}
                    className="neutral-900 text-decoration-none hover:text-[#F0460E]"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </p>
                <p className="h6 neutral-900 mb-1">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="neutral-900 text-decoration-none hover:text-[#F0460E]"
                  >
                    {siteConfig.email}
                  </a>
                </p>
                <p className="fz-font-md mb-0">
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-primary fw-600 text-decoration-none"
                  >
                    WhatsApp Consultation →
                  </a>
                </p>
              </div>
              <div className="d-flex flex-column gap-2 mt-4 mt-lg-5">
                <span className="d-block fz-font-label neutral-500 fw-600 text-uppercase">OFFICE</span>
                <p className="h6 neutral-900 mb-1">
                  <Link
                    href="/contact"
                    className="neutral-900 text-decoration-none hover:text-[#F0460E]"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/contact');
                    }}
                  >
                    {siteConfig.address.formatted}
                  </Link>
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12 d-flex flex-column justify-content-between">
              <div className="at-footer-widget alt-footer-link-item-wrap row">
                <span className="d-block fz-font-label neutral-500 fw-600 text-uppercase mb-3">QUICK LINKS</span>
                <div className="alt-footer-link-item col-6">
                  <ul>
                    <li className="mb-15">
                      <Link href="/" onClick={(e) => { e.preventDefault(); navigateTo('/'); }}>
                        Home
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/services" onClick={(e) => { e.preventDefault(); navigateTo('/services'); }}>
                        Services
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/pricing" onClick={(e) => { e.preventDefault(); navigateTo('/pricing'); }}>
                        Pricing
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/work" onClick={(e) => { e.preventDefault(); navigateTo('/work'); }}>
                        Case Studies
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/about" onClick={(e) => { e.preventDefault(); navigateTo('/about'); }}>
                        About
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="alt-footer-link-item col-6">
                  <ul>
                    <li className="mb-15">
                      <Link href="/free-seo-audit" onClick={(e) => { e.preventDefault(); navigateTo('/free-seo-audit'); }}>
                        Free SEO Audit
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/blog" onClick={(e) => { e.preventDefault(); navigateTo('/blog'); }}>
                        Blog
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/faq" onClick={(e) => { e.preventDefault(); navigateTo('/faq'); }}>
                        FAQs
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link href="/contact" onClick={(e) => { e.preventDefault(); navigateTo('/contact'); }}>
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="row p-relative d-none d-lg-flex">
                <div className="col-4 ms-auto">
                  <IsometricShapesIcon />
                </div>
              </div>
            </div>
          </div>

          <div className="footer-3-border pt-40 pb-40">
            <div className="row align-items-end">
              <div className="col-12">
                <div className="at-footer-widget alt-footer-link-item-wrap border-top-opacity pt-4">
                  <div className="alt-footer-link-item mb-3">
                    <ul className="d-flex flex-wrap align-items-center justify-content-center gap-2 gap-md-4 mb-0">
                      <li>
                        <span className="fz-font-label text-uppercase fw-600 neutral-500">Cities:</span>
                      </li>
                      <li>
                        <Link href="/digital-marketing-agency-aligarh" className="fz-font-md neutral-500" onClick={(e) => { e.preventDefault(); navigateTo('/digital-marketing-agency-aligarh'); }}>
                          Aligarh Digital Marketing
                        </Link>
                      </li>
                      <li>
                        <Link href="/seo-services-aligarh" className="fz-font-md neutral-500" onClick={(e) => { e.preventDefault(); navigateTo('/seo-services-aligarh'); }}>
                          SEO Aligarh
                        </Link>
                      </li>
                      <li>
                        <Link href="/website-development-aligarh" className="fz-font-md neutral-500" onClick={(e) => { e.preventDefault(); navigateTo('/website-development-aligarh'); }}>
                          Web Dev Aligarh
                        </Link>
                      </li>
                      <li>
                        <Link href="/digital-marketing-agency-noida" className="fz-font-md neutral-500" onClick={(e) => { e.preventDefault(); navigateTo('/digital-marketing-agency-noida'); }}>
                          Noida Digital Marketing
                        </Link>
                      </li>
                      <li>
                        <Link href="/website-development-noida" className="fz-font-md neutral-500" onClick={(e) => { e.preventDefault(); navigateTo('/website-development-noida'); }}>
                          Web Dev Noida
                        </Link>
                      </li>
                      <li>
                        <Link href="/digital-marketing-agency-delhi" className="fz-font-md neutral-500" onClick={(e) => { e.preventDefault(); navigateTo('/digital-marketing-agency-delhi'); }}>
                          Delhi Digital Marketing
                        </Link>
                      </li>
                      <li>
                        <Link href="/digital-marketing-agency-mumbai" className="fz-font-md neutral-500" onClick={(e) => { e.preventDefault(); navigateTo('/digital-marketing-agency-mumbai'); }}>
                          Mumbai Digital Marketing
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="alt-footer-link-item">
                    <ul className="orisa-footer-legal-list d-flex flex-wrap align-items-center justify-content-between text-center gap-2 gap-md-3">
                      <li>
                        <span className="fz-font-md neutral-500">
                          {siteConfig.legalName} © {new Date().getFullYear()}
                        </span>
                      </li>
                      <li>
                        <Link
                          href="/privacy-policy"
                          className="fz-font-md neutral-500"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo('/privacy-policy');
                          }}
                        >
                          Privacy Policy
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/terms"
                          className="fz-font-md neutral-500"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo('/terms');
                          }}
                        >
                          Terms of Service
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/refund-policy"
                          className="fz-font-md neutral-500"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo('/refund-policy');
                          }}
                        >
                          Refund Policy
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <h2 className="footer-3-connect-title orisa-footer-connect-title fw-900 neutral-900 mb-0 text-scale-anim text-center py-4 mt-10">
                    NEXA SOLUTIONS
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
