'use client';

import Link from 'next/link';
import { useSite } from '@/components/common/SiteProvider';
import { IsometricShapesIcon, SocialIconsList } from '@/components/icons/OrisaIcons';

export function Footer() {
  const { navigateTo, setActiveModal } = useSite();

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
                    Nexa<sup className="orisa-footer-reg theme-primary fw-500">®</sup>
                  </Link>
                </h2>
              </div>
              <p className="fz-font-md neutral-500 mt-3 mb-0">
                Performance Marketing, SEO, Web Engineering &amp; AI Business Automation.
              </p>
              <div className="alt-footer-social-item white-mode pt-4">
                <SocialIconsList variant="footer" />
              </div>
            </div>

            <div className="col-lg-2 col-md-5 col-12 align-self-lg-end">
              <div className="d-flex flex-wrap align-items-end gap-3 gap-md-4 mb-lg-5 mb-2">
                <div className="footer-3-hours neutral-900">
                  <span className="d-block fz-font-md neutral-500">Mo - Sa</span>
                  <p className="h5 fw-500 neutral-900 mb-0">9am - 5pm</p>
                </div>
                <button
                  type="button"
                  className="sale-off text-white border-0"
                  onClick={() => setActiveModal({ type: 'audit', source: 'GET 20% OFF Badge' })}
                >
                  GET 20% OFF
                </button>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-12 me-auto">
              <div className="d-flex flex-column gap-3">
                <span className="d-block fz-font-label neutral-500 fw-600 text-uppercase">GET IN TOUCH</span>
                <p className="h6 neutral-900 mb-2 fw-medium">
                  <a href="tel:+2125557398" className="neutral-900 text-decoration-none hover:text-[#F0460E]">
                    +212-555-7398
                  </a>
                </p>
                <p className="h6 neutral-900 mb-2">
                  <a href="mailto:hello@nexa.agency" className="neutral-900 text-decoration-none hover:text-[#F0460E]">
                    hello@nexa.agency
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
                    245 Fifth Avenue, Suite 1800 <br />
                    New York, NY 10016, USA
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
                      <Link
                        href="/"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/');
                        }}
                      >
                        Home
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/services"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/services');
                        }}
                      >
                        Services
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/work"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/work');
                        }}
                      >
                        Work
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/about"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/about');
                        }}
                      >
                        About
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/contact"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/contact');
                        }}
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="alt-footer-link-item col-6">
                  <ul>
                    <li className="mb-15">
                      <Link
                        href="/about#process"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/about#process');
                        }}
                      >
                        Process
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/about#team"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/about#team');
                        }}
                      >
                        Team
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/blog"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/blog');
                        }}
                      >
                        Blog
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/contact#faqs"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/contact#faqs');
                        }}
                      >
                        FAQs
                      </Link>
                    </li>
                    <li className="mb-15">
                      <Link
                        href="/contact"
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveModal({ type: 'audit', source: 'Footer Growth Audit' });
                        }}
                      >
                        Growth Audit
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
                  <div className="alt-footer-link-item">
                    <ul className="orisa-footer-legal-list d-flex flex-wrap align-items-center justify-content-between text-center gap-2 gap-md-3">
                      <li>
                        <span className="fz-font-md neutral-500">Nexa Solutions © {new Date().getFullYear()}</span>
                      </li>
                      <li>
                        <Link
                          href="/contact"
                          className="fz-font-md neutral-500"
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveModal({ type: 'legal', title: 'Privacy Policy' });
                          }}
                        >
                          Privacy Policy
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/contact"
                          className="fz-font-md neutral-500"
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveModal({ type: 'legal', title: 'Terms of Use' });
                          }}
                        >
                          Terms of Use
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/contact"
                          className="fz-font-md neutral-500"
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveModal({ type: 'legal', title: 'Refund Policy' });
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
