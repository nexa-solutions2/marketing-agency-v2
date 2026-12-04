'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { HEADER_MENU_ITEMS, OFFCANVAS_AVATARS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { SocialIconsList } from '@/components/icons/OrisaIcons';

export function OffcanvasSidebar() {
  const { isSidebarOpen, setSidebarOpen, navigateTo, handleNavAction } = useSite();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleSubmenu = (label: string) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  return (
    <>
      <div className="at-offcanvas-area">
        <div className={`at-offcanvas${isSidebarOpen ? ' opened' : ''}`}>
          <div className="at-offcanvas-top d-flex align-items-center justify-content-between">
            <div className="at-offcanvas-logo">
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setSidebarOpen(false);
                  navigateTo('/');
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="invert-0"
                  width={30}
                  height={30}
                  style={{ width: '30px', height: '30px' }}
                  src="/assets/imgs/template/logo/favicon.svg"
                  alt=""
                  aria-hidden="true"
                />
                <p className="h6 fw-700 fz-24 mb-0">Nexa</p>
              </Link>
            </div>
            <div className="at-offcanvas-close-btn">
              <button
                type="button"
                className="close-btn"
                aria-label="Close sidebar"
                onClick={() => setSidebarOpen(false)}
              >
                <svg width="37" height="38" viewBox="0 0 37 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M9.19141 9.80762L27.5762 28.1924" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9.19141 28.1924L27.5762 9.80761" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="at-offcanvas-content d-none d-xl-block">
            <h3 className="at-offcanvas-title">Hello !</h3>
            <p className="fz-font-lg">
              We blend digital marketing, SEO, web engineering, and AI automation to help brands grow across Delhi, Noida, Mumbai, Aligarh, and worldwide.
            </p>
          </div>

          <div className="at-offcanvas-menu d-xl-none pb-50">
            <nav aria-label="Mobile navigation">
              <ul>
                {HEADER_MENU_ITEMS.map((menu) => {
                  const isActive = openMenu === menu.label;
                  const flatItems = menu.columns
                    ? menu.columns.flatMap((col) => col.items)
                    : (menu.items ?? []);
                  const hasChildren = flatItems.length > 0;
                  return (
                    <li key={menu.label} className={`${hasChildren ? 'has-dropdown' : ''}${isActive ? ' active' : ''}`}>
                      <Link
                        href={menu.href}
                        onClick={(e) => {
                          e.preventDefault();
                          setSidebarOpen(false);
                          navigateTo(menu.href);
                        }}
                      >
                        {menu.label}
                      </Link>
                      {hasChildren && (
                        <>
                          <div
                            className="at-submenu submenu"
                            style={{ display: isActive ? 'block' : 'none' }}
                          >
                            {menu.columns ? (
                              <div className="orisa-mobile-megamenu">
                                {menu.columns.map((col) => (
                                  <div key={col.title} className="orisa-mobile-megamenu-group">
                                    <span className="orisa-mobile-megamenu-title">
                                      {col.title}
                                    </span>
                                    <ul>
                                      {col.items.map((item, idx) => (
                                        <li key={`${menu.label}-${col.title}-${item.label}-${idx}`}>
                                          <Link
                                            href={item.href}
                                            onClick={(e) => {
                                              e.preventDefault();
                                              handleNavAction(item);
                                            }}
                                          >
                                            {item.label}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <ul>
                                {flatItems.map((item, idx) => (
                                  <li key={`${menu.label}-${item.label}-${idx}`}>
                                    <Link
                                      href={item.href}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        handleNavAction(item);
                                      }}
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                          <button
                            type="button"
                            className="at-menu-close"
                            aria-label={`Toggle ${menu.label} submenu`}
                            onClick={() => toggleSubmenu(menu.label)}
                          >
                            <i className="fa-solid fa-plus" />
                          </button>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="at-offcanvas-gallery d-none d-xl-block">
            <div className="sec-2-home-5__avatars-row d-flex gap-2">
              {OFFCANVAS_AVATARS.map((avatarSrc, index) => (
                <div key={avatarSrc} className="sec-2-home-5__avatar-sm at-offcanvas-gallery-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="img-cover" src={avatarSrc} alt={`Nexa team ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="at-offcanvas-contact">
            <h4 className="h5 at-offcanvas-title sm">Get in touch</h4>
            <ul>
              <li>
                <a className="fz-font-lg" href={`tel:${siteConfig.phoneTel}`}>
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a className="fz-font-lg" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <Link
                  className="fz-font-lg"
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setSidebarOpen(false);
                    navigateTo('/contact');
                  }}
                >
                  {siteConfig.address.formatted}
                </Link>
              </li>
            </ul>
          </div>

          <div className="at-offcanvas-social">
            <h3 className="at-offcanvas-title sm">Follow Us</h3>
            <SocialIconsList variant="offcanvas" />
          </div>
        </div>
      </div>
      <div
        className={`body-overlay${isSidebarOpen ? ' apply' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
    </>
  );
}
