import Link from 'next/link';
import { BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export default function NotFound() {
  return (
    <main className="pt-150 pb-130">
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <span className="category-tag mb-4">
              <span className="dot" /> 404 Error
            </span>
            <h1 className="fz-ds-1 fw-900 lh-1 mb-4">Page Not Found</h1>
            <p className="fz-font-xl neutral-500 mb-4">
              The page you are looking for does not exist or has moved. Explore our SEO, website development, digital marketing, and city pages below.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
              <Link className="orisa-pill-link text-decoration-none" href="/services">All Services</Link>
              <Link className="orisa-pill-link text-decoration-none" href="/services/seo-services">SEO Services India</Link>
              <Link className="orisa-pill-link text-decoration-none" href="/services/website-development">Website Development</Link>
              <Link className="orisa-pill-link text-decoration-none" href="/pricing">Pricing</Link>
              <Link className="orisa-pill-link text-decoration-none" href="/free-seo-audit">Free SEO Audit</Link>
              <Link className="orisa-pill-link text-decoration-none" href="/work">Case Studies</Link>
              <Link className="orisa-pill-link text-decoration-none" href="/blog">Blog</Link>
              <Link className="orisa-pill-link text-decoration-none" href="/contact">Contact</Link>
            </div>
            <div className="d-inline-flex">
              <div className="at-btn-group">
                <Link className="at-btn-circle" href="/" aria-label="Back to home">
                  <BtnCircleArrowIcon />
                </Link>
                <Link className="at-btn z-index-1" href="/">
                  Back to Home
                </Link>
                <Link className="at-btn-circle" href="/" aria-label="Back to home">
                  <BtnCircleArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
