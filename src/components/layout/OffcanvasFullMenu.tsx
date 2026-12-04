'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HEADER_MENU_ITEMS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { SocialIconsList } from '@/components/icons/OrisaIcons';

export function OffcanvasFullMenu() {
  const { isFullMenuOpen, setFullMenuOpen, navigateTo, handleNavAction } = useSite();
  const [closingTemp, setClosingTemp] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const closeMenu = () => {
    setFullMenuOpen(false);
    setClosingTemp(true);
  };

  useEffect(() => {
    if (!closingTemp) return;
    const timer = setTimeout(() => setClosingTemp(false), 2000);
    return () => clearTimeout(timer);
  }, [closingTemp]);

  const toggleSubmenu = (label: string) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  return (
    <div
      className={`at-offcanvas-2-area${isFullMenuOpen ? ' menu-open' : ''}${closingTemp ? ' menu-open-temp' : ''}`}
    >
      <div className="offcanvas-bg" onClick={closeMenu} />
      <div className="at-offcanvas-2-wrapper offcanvas-menu">
        <div className="at-offcanvas-2-left">
          <div className="at-header-logo d-flex justify-content-between align-items-center mb-50">
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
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
            <button
              type="button"
              className={`hamburger-close-btn border-0 bg-transparent${isFullMenuOpen ? ' active' : ''}`}
              aria-label="Close full menu"
              onClick={closeMenu}
            >
              <svg width="37" height="38" viewBox="0 0 37 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M9.19141 9.80762L27.5762 28.1924" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9.19141 28.1924L27.5762 9.80761" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="at-offcanvas-menu counter-row">
            <nav aria-label="Full screen navigation">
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
                          closeMenu();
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
                                        <li key={`${menu.label}-full-${col.title}-${item.label}-${idx}`}>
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
                                  <li key={`${menu.label}-full-${item.label}-${idx}`}>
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

          <div className="at-offcanvas-social">
            <SocialIconsList variant="offcanvas" />
          </div>

          <button
            type="button"
            className="hamburger-close-btn hamburger-mobile-close-btn d-md-none border-0 bg-transparent"
            onClick={closeMenu}
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
