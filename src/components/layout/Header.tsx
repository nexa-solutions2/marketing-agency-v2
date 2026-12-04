'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HEADER_MENU_ITEMS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import {
  GridMenuIcon,
  MegamenuArrowIcon,
  SearchGlassIcon,
} from '@/components/icons/OrisaIcons';

export function Header() {
  const pathname = usePathname();
  const {
    setSearchOpen,
    setSidebarOpen,
    isFullMenuOpen,
    setFullMenuOpen,
    navigateTo,
    handleNavAction,
  } = useSite();

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY >= 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header>
      <div className="at-header-area at-header-spacing header-transparent">
        <div className="container">
          <div className="row align-items-center sm:px-8">
            <div className="col-xl-2 col-5">
              <div className="at-header-logo">
                <Link
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/');
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="invert-0"
                    width={40}
                    height={40}
                    style={{ width: '40px', height: '40px' }}
                    src="/assets/imgs/template/logo/favicon.svg"
                    alt=""
                    aria-hidden="true"
                  />
                  <p className="h6 fw-700 fz-25 mb-0 ml-2">Nexa</p>
                </Link>
              </div>
            </div>

            <div className="col-xl-auto me-auto d-none d-xl-block">
              <div className="at-main-menu d-inline-flex justify-content-center">
                <nav className="at-mobile-menu-active" aria-label="Primary navigation">
                  <ul>
                    {HEADER_MENU_ITEMS.map((menu) => {
                      const hasSubmenu = Boolean(
                        (menu.isMegaMenu && menu.columns?.length) || menu.items?.length,
                      );
                      const isActive = pathname === menu.href;
                      return (
                        <li
                          key={menu.label}
                          className={`${hasSubmenu ? 'has-dropdown' : ''}${isActive ? ' orisa-nav-active' : ''}`}
                        >
                          <Link
                            href={menu.href}
                            aria-current={isActive ? 'page' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTo(menu.href);
                            }}
                          >
                            <span className="at-link-swap">
                              <span className="text-1">{menu.label}</span>
                              <span className="text-2">{menu.label}</span>
                            </span>
                          </Link>

                          {menu.isMegaMenu && menu.columns ? (
                            <div
                              className={`at-submenu submenu at-megamenu orisa-header-megamenu ${
                                menu.columns.length >= 3 ? 'orisa-megamenu-3col' : 'orisa-megamenu-2col'
                              }`}
                            >
                              <div className="row g-3 g-xxl-4">
                                {menu.columns.map((col) => (
                                  <div
                                    key={col.title}
                                    className={
                                      menu.columns?.length === 2
                                        ? 'col-12 col-xl-6'
                                        : 'col-12 col-xl-4'
                                    }
                                  >
                                    <div className="at-megamenu-box orisa-megamenu-col">
                                      <div className="at-megamenu-title-wrap orisa-megamenu-col-head">
                                        <span className="at-megamenu-title">{col.title}</span>
                                        <MegamenuArrowIcon />
                                      </div>
                                      <ul className="orisa-megamenu-list">
                                        {col.items.map((item) => {
                                          const itemActive = pathname === item.href;
                                          return (
                                            <li key={`${col.title}-${item.label}`}>
                                              <Link
                                                href={item.href}
                                                className={itemActive ? 'is-current' : undefined}
                                                onClick={(e) => {
                                                  e.preventDefault();
                                                  handleNavAction(item);
                                                }}
                                              >
                                                <span>{item.label}</span>
                                              </Link>
                                            </li>
                                          );
                                        })}
                                      </ul>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="orisa-megamenu-footer">
                                <span className="orisa-megamenu-footer-note">
                                  Serving Aligarh, Noida, Delhi &amp; Mumbai
                                </span>
                                <div className="d-flex align-items-center gap-2">
                                  <Link
                                    href="/pricing"
                                    className="orisa-megamenu-pill"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      navigateTo('/pricing');
                                    }}
                                  >
                                    Pricing (₹)
                                  </Link>
                                  <Link
                                    href="/free-seo-audit"
                                    className="orisa-megamenu-pill is-primary"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      navigateTo('/free-seo-audit');
                                    }}
                                  >
                                    Free SEO Audit →
                                  </Link>
                                </div>
                              </div>
                            </div>
                          ) : menu.items ? (
                            <ul className="at-submenu submenu orisa-dropdown-menu">
                              {menu.items.map((item) => {
                                const itemActive = pathname === item.href;
                                return (
                                  <li key={item.label}>
                                    <Link
                                      href={item.href}
                                      className={itemActive ? 'is-current' : undefined}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        handleNavAction(item);
                                      }}
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </div>

            <div className="col-xl-auto col-7">
              <div className="at-header-right gap-2 gap-sm-3 d-flex justify-content-end align-items-center">
                <button
                  type="button"
                  className="at-header-search-btn at-search-click"
                  aria-label="Open search"
                  onClick={() => setSearchOpen(true)}
                >
                  <SearchGlassIcon />
                </button>

                <button
                  type="button"
                  className="at-menu-bar at-header-sidebar-btn"
                  aria-label="Open sidebar menu"
                  onClick={() => setSidebarOpen(true)}
                >
                  <GridMenuIcon size={18} />
                </button>

                <Link
                  href="/free-seo-audit"
                  className="at-btn orisa-header-cta-btn d-none d-md-block text-decoration-none"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/free-seo-audit');
                  }}
                >
                  <span>
                    <span className="text-1 text-capitalize">Free SEO Audit</span>
                    <span className="text-2 text-capitalize">Free SEO Audit</span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* sticky-menu-area */}
      <button
        type="button"
        id="header-sticky"
        className={`hamburger-open-btn hamburger-sticky-menu${isSticky ? ' header-sticky' : ''}${isFullMenuOpen ? ' active' : ''}`}
        aria-label="Open navigation menu"
        onClick={() => setFullMenuOpen(true)}
      >
        <span>MENU</span>
        <span className="icon">
          <GridMenuIcon size={24} />
        </span>
      </button>
    </header>
  );
}
