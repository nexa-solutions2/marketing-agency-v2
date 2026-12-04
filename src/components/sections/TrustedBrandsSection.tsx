import Image from 'next/image';
import { siteConfig } from '@/config/site.config';
import { BRAND_TILES, BRAND_TILES_AFTER_REVENUE } from '@/data/marketing-data';
import { RippleImage } from '@/components/common/RippleImage';
import { OdometerNumber } from '@/components/common/OdometerNumber';

export function TrustedBrandsSection() {
  const primaryStat = siteConfig.verifiedStats[0];

  return (
    <section id="brands" className="sec-3-home-3 pt-80 pb-80 bg-neutral-50 lg:px-10">
      <div className="container">
        <div className="row g-xxl-5 g-4">
          <div className="col-3xl-6 col-xxl-5 col-lg-3 col-12">
            <div className="row g-xxl-5 g-4">
              <div className="col-xxl-5 col-lg-12 col-md-5 col-12 d-lg-none d-xxl-block">
                <RippleImage
                  src="/assets/imgs/Trusted_sec/01_digital_marketing_growth_laptop.png"
                  alt="Digital marketing growth analytics on laptop"
                  className="img-left ripple-image ripples"
                  imgClassName="w-100 h-100 object-fit-cover"
                  width={690}
                  height={1166}
                />
              </div>
              <div className="col-xxl-7 col-lg-12 col-md-7 col-12">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="34" height="43" viewBox="0 0 34 43" fill="none" aria-hidden="true">
                      <path
                        d="M12.5 26.66L3.00442 26.66C0.68247 26.66 -0.759179 24.4843 0.420807 22.761L14.986 1.48852C16.7967 -1.15609 21.5 -0.0494029 21.5 3.02127L21.5 16.34L30.9956 16.34C33.3175 16.34 34.7592 18.5157 33.5792 20.239L19.014 41.5115C17.2033 44.1561 12.5 43.0494 12.5 39.9787L12.5 26.66Z"
                        fill="currentColor"
                      />
                    </svg>
                    <h2 className="h4 reveal-text">Platforms &amp; growth tools we engineer on</h2>
                  </div>
                  <div className="img-right">
                    <Image
                      src="/assets/imgs/Trusted_sec/02_digital_marketing_agency_team.png"
                      alt="Digital marketing agency team collaborating"
                      width={1088}
                      height={738}
                      sizes="(max-width: 991px) 94vw, 380px"
                      className="w-100 h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-3xl-6 col-xxl-7 col-lg-9 col-12">
            <div className="d-flex w-100 justify-content-center justify-content-lg-end">
              <div className="at-brand-scroll w-100">
                <div className="at-brand-scroll-wrap d-flex flex-wrap justify-content-center justify-content-lg-end gap-2">
                  {BRAND_TILES.map((tile, idx) => (
                    <div
                      key={`brand-tile-${idx}`}
                      className="at-brand-item at_fade_anim"
                      data-delay={tile.delay}
                      data-fade-from="bottom"
                      data-ease="bounce"
                    >
                      <div className="brand">
                        {tile.slides.map((slide) => (
                          <span key={slide.logo} className="brand-logo-slide" data-logo={slide.logo}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              decoding="async"
                              loading="lazy"
                              width={120}
                              height={48}
                              src={slide.src}
                              alt={slide.name ?? `Platform ${slide.logo}`}
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="at-brand-revenue flex-grow-1 text-center d-flex flex-column justify-content-center align-items-center ms-lg-5">
                    {primaryStat ? (
                      <>
                        <h2 className="mb-0">
                          <OdometerNumber
                            prefix={primaryStat.prefix}
                            count={primaryStat.count}
                            suffix={primaryStat.suffix}
                          />
                        </h2>
                        <p className="fz-font-lg text-center text-lg-start mb-0">
                          {primaryStat.label}
                        </p>
                      </>
                    ) : (
                      <>
                        <h2 className="h4 fw-700 mb-1 neutral-900">Full-Stack Growth</h2>
                        <p className="fz-font-md text-center mb-0 neutral-500">
                          Search · Paid Media · Commerce · AI
                        </p>
                      </>
                    )}
                  </div>

                  {BRAND_TILES_AFTER_REVENUE.map((tile, idx) => (
                    <div
                      key={`brand-tile-after-${idx}`}
                      className={`at-brand-item at_fade_anim${tile.hideOnMd ? ' d-md-none d-lg-block' : ''}`}
                      data-delay={tile.delay}
                      data-fade-from="bottom"
                      data-ease="bounce"
                    >
                      <div className="brand">
                        {tile.slides.map((slide) => (
                          <span key={slide.logo} className="brand-logo-slide" data-logo={slide.logo}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              decoding="async"
                              loading="lazy"
                              width={120}
                              height={48}
                              src={slide.src}
                              alt={slide.name ?? `Platform ${slide.logo}`}
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
