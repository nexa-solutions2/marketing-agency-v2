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
    setActiveModal,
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
                    style={{ width: '40px' }}
                    src="/assets/imgs/template/logo/favicon.svg"
                    alt="Nexa"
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
                            <div className="at-submenu submenu at-megamenu orisa-header-megamenu">
                              <div className="row g-4">
                                {menu.columns.map((col) => (
                                  <div
                                    key={col.title}
                                    className={menu.columns?.length === 2 ? 'col-xl-6' : 'col-xl-4'}
                                  >
                                    <div className="at-megamenu-box">
                                      <div className="at-megamenu-title-wrap">
                                        <span className="at-megamenu-title">{col.title}</span>
                                        <MegamenuArrowIcon />
                                      </div>
                                      <ul>
                                        {col.items.map((item) => (
                                          <li key={`${col.title}-${item.label}`}>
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
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : menu.items ? (
                            <ul className="at-submenu submenu">
                              {menu.items.map((item) => (
                                <li key={item.label}>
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

                <button
                  type="button"
                  className="at-btn orisa-header-cta-btn d-none d-md-block border-0"
                  onClick={() => setActiveModal({ type: 'audit', source: 'Header Get Started' })}
                >
                  <span>
                    <span className="text-1 text-capitalize">Get started</span>
                    <span className="text-2 text-capitalize">Get started</span>
                  </span>
                </button>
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
