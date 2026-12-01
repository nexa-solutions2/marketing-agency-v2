import { GROWTH_PROCESS_STEPS } from '@/data/marketing-data';
import { ArrowRightDoubleIcon } from '@/components/icons/OrisaIcons';

export function GrowthProcessSection() {
  return (
    <section id="process" className="container-2200 pb-60 lg:px-4">
      <div className="home-3-section-10 overflow-hidden bg-neutral-50 rounded-2 mx-lg-3 mx-2 lg:px-8">
        <div className="container section-fix pt-60 pb-60">
          <div className="row">
            <div className="col-lg-5 h-100">
              <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                <span className="text-uppercase text-[#F0460E]">
                  <span className="text-1">Our Growth Process</span>
                  <span className="text-2">Our Growth Process</span>
                </span>
                <i>
                  <ArrowRightDoubleIcon />
                </i>
              </span>
              <h2 className="h3 reveal-text mb-0">
                We turn smart marketing strategies into measurable business growth.
              </h2>
              <ul className="list-unstyled navigation-section-10 navigation-active-item section-title-pin h-100 pt-50">
                {GROWTH_PROCESS_STEPS.map((step) => (
                  <li key={step.number}>
                    <div className="item">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="img-cover" src={step.avatar} alt={step.title} />
                      <div className="rectangular bg-neutral-0 border-100" />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-xxl-6 col-lg-7 ms-auto p-relative pt-50">
              <div className="scroll-section vertical-section section scroll-active-item">
                <div className="wrapper">
                  <div className="fz-font-label neutral-900 pb-30 fw-600">
                    [ Step-by-step implementation ]
                  </div>
                  <div role="list" className="list">
                    {GROWTH_PROCESS_STEPS.map((step) => (
                      <div key={step.number} className="item">
                        <div className="container bg-neutral-0 rounded-4 border-100 p-relative">
                          <div className="rectangular bg-neutral-0 border-100" />
                          <div className="row align-items-center py-3">
                            <div className="col-12 h-100">
                              <div className="d-flex flex-column p-md-5 p-3 justify-content-between h-100">
                                <div className="block-number icon-shape mb-20 size-50 bg-neutral-100 rounded-3">
                                  <span className="h6 number mb-0 fw-600 d-block">{step.number}</span>
                                </div>
                                <h3 className="h5 mb-4">{step.title}</h3>
                                <p className="mb-0 fz-font-xl">{step.description}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
