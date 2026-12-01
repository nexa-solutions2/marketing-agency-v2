'use client';

import { HERO_PILLARS, TEAM_MEMBERS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function TeamSection() {
  const { setActiveModal } = useSite();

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
                  <span className="text-1">MEET OUR TEAM</span>
                  <span className="text-2">MEET OUR TEAM</span>
                </span>
                <i>
                  <ArrowRightDoubleIcon />
                </i>
              </span>
            </div>
            <div className="col-lg-5 h-100">
              <h2 className="h1 section-title fw-500 fz-ds-1 lh-1 reveal-text">Behind the Visionaries</h2>
            </div>

            <div className="col-lg-5 ms-auto">
              <p className="fz-font-3xl mb-4">
                Creative experts designing meaningful digital experiences that help ambitious brands grow faster and lead their markets.
              </p>
              <div className="at-btn-group at_fade_anim" data-delay=".4" data-fade-from="bottom" data-ease="bounce">
                <button
                  type="button"
                  className="at-btn-circle border-0"
                  aria-label="Join our Team"
                  onClick={() => setActiveModal({ type: 'audit', source: 'Join Our Team' })}
                >
                  <BtnCircleArrowIcon />
                </button>
                <button
                  type="button"
                  className="at-btn z-index-1 border-0"
                  onClick={() => setActiveModal({ type: 'audit', source: 'Join Our Team' })}
                >
                  Join our Team
                </button>
                <button
                  type="button"
                  className="at-btn-circle border-0"
                  aria-label="Join our Team"
                  onClick={() => setActiveModal({ type: 'audit', source: 'Join Our Team' })}
                >
                  <BtnCircleArrowIcon />
                </button>
              </div>
            </div>
          </div>

          <div className="row pt-80 g-4">
            {TEAM_MEMBERS.map((member, index) => (
              <div
                key={member.id}
                className={`col-lg-3 col-md-6${index % 2 === 0 ? ' pt-md-5' : ''} changeless`}
              >
                <div className="team-card">
                  <div className="team-card-image">
                    <div className="anim-zoomin-wrap overflow-hidden">
                      <div className="anim-zoomin">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={member.image} alt={member.name} className="img-cover" />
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

          <div className="row">
            <div className="col-12 order-5">
              <div
                className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center pb-50 pt-50 gap-md-4 gap-2 at_fade_anim"
                data-fade-from="bottom"
                data-duration="2"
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
