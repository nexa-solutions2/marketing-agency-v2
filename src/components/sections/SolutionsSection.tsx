import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site.config';
import { SOLUTION_PILLARS } from '@/data/marketing-data';
import { ArrowRightDoubleIcon } from '@/components/icons/OrisaIcons';

export function SolutionsSection() {
  const testimonial = siteConfig.featuredTestimonial;

  return (
    <section id="solutions" className="home-3-section-7 pt-60 pb-80 p-relative lg:px-10">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <Image
              src="/assets/imgs/pages/OUR_APPROACH.png"
              alt="Nexa digital growth and SEO engineering solutions"
              className="rounded-4 w-100 h-auto"
              width={1254}
              height={1254}
              sizes="(max-width: 991px) 94vw, 580px"
            />
          </div>
          <div className="col-lg-5 mx-auto">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase text-[#F0460E]">
                <span className="text-1">OUR APPROACH</span>
                <span className="text-2">OUR APPROACH</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h2 className="h4 d-block reveal-text mb-0 fw-600 pe-lg-5">
              Together, we turn ambitious brands into digital success stories that grow, connect, and perform.
            </h2>

            <div className="row pt-30 pb-40">
              <div className="col-md-6">
                {SOLUTION_PILLARS.slice(0, 2).map((pillar) => (
                  <div key={pillar} className="d-flex align-items-start gap-2 mb-4">
                    <svg className="flex-shrink-0 mt-1 theme-primary" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <path
                        d="M9 0C13.9706 0 18 4.02944 18 9C18 13.9706 13.9706 18 9 18C4.02944 18 0 13.9706 0 9C0 4.02944 4.02944 0 9 0ZM8 5V8H5V10H8V13H10V10H13V8H10V5H8Z"
                        fill="currentColor"
                      />
                    </svg>
                    <p className="mb-0 fz-font-md neutral-750">{pillar}</p>
                  </div>
                ))}
              </div>
              <div className="col-md-6">
                {SOLUTION_PILLARS.slice(2, 4).map((pillar) => (
                  <div key={pillar} className="d-flex align-items-start gap-2 mb-4">
                    <svg className="flex-shrink-0 mt-1 theme-primary" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <path
                        d="M9 0C13.9706 0 18 4.02944 18 9C18 13.9706 13.9706 18 9 18C4.02944 18 0 13.9706 0 9C0 4.02944 4.02944 0 9 0ZM8 5V8H5V10H8V13H10V10H13V8H10V5H8Z"
                        fill="currentColor"
                      />
                    </svg>
                    <p className="mb-0 fz-font-md neutral-750">{pillar}</p>
                  </div>
                ))}
              </div>
            </div>

            {testimonial ? (
              <div className="testimonial-author d-flex align-items-start mb-0 gap-4">
                {testimonial.image && (
                  <div>
                    <div className="testimonial-left-img size-50 rounded-3 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={testimonial.image} alt={testimonial.author} width={50} height={50} loading="lazy" />
                    </div>
                  </div>
                )}
                <div className="testimonial-content">
                  <p className="fz-xl neutral-900 fw-400">&ldquo;{testimonial.quote}&rdquo;</p>
                  <span className="h6 testimonial-content-author-name fw-600 mb-0 fz-font-md">{testimonial.author}</span>
                  <p className="testimonial-content-author-position m-0 fz-font-label">{testimonial.role}</p>
                </div>
              </div>
            ) : (
              <div className="bg-neutral-50 border-100 rounded-4 p-4">
                <p className="fz-font-md neutral-750 mb-3" style={{ lineHeight: 1.6 }}>
                  Every engagement starts with clean technical foundations, transparent monthly deliverables, and direct communication with the engineers and marketers building your growth system.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <Link href="/pricing" className="fz-font-label fw-700 text-uppercase theme-primary text-decoration-none">
                    View Transparent Pricing →
                  </Link>
                  <Link href="/free-seo-audit" className="fz-font-label fw-700 text-uppercase neutral-900 text-decoration-none">
                    Book Free SEO Audit →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
