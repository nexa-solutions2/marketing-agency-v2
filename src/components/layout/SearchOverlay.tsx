'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ALL_BLOG_POSTS } from '@/data/blog';
import { CASE_STUDY_DETAILS } from '@/data/case-studies';
import { ALL_CITY_PAGES } from '@/data/cities';
import { ALL_SERVICES } from '@/data/services';
import { POPULAR_SEARCH_LINKS } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon } from '@/components/icons/OrisaIcons';

interface SearchResult {
  id: string;
  kind: 'Service' | 'Location' | 'Case Study' | 'Blog';
  title: string;
  subtitle: string;
  href: string;
}

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, navigateTo } = useSite();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [isSearchOpen]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const serviceHits: SearchResult[] = ALL_SERVICES.filter(
      (s) =>
        s.navLabel.toLowerCase().includes(q) ||
        s.primaryKeyword.toLowerCase().includes(q) ||
        s.valueProposition.toLowerCase().includes(q),
    ).map((s) => ({
      id: `service-${s.slug}`,
      kind: 'Service',
      title: s.navLabel,
      subtitle: s.primaryKeyword,
      href: `/services/${s.slug}`,
    }));

    const cityHits: SearchResult[] = ALL_CITY_PAGES.filter(
      (c) =>
        c.city.toLowerCase().includes(q) ||
        c.h1.toLowerCase().includes(q) ||
        c.primaryKeyword.toLowerCase().includes(q),
    ).map((c) => ({
      id: `city-${c.slug}`,
      kind: 'Location',
      title: c.h1,
      subtitle: `${c.city} · ${c.region}`,
      href: `/${c.slug}`,
    }));

    const caseHits: SearchResult[] = CASE_STUDY_DETAILS.filter(
      (c) =>
        c.base.title.toLowerCase().includes(q) ||
        c.base.category.toLowerCase().includes(q) ||
        c.base.metric.toLowerCase().includes(q),
    ).map((c) => ({
      id: `case-${c.slug}`,
      kind: 'Case Study',
      title: `${c.base.title} — ${c.base.metric}`,
      subtitle: c.base.category,
      href: `/work/${c.slug}`,
    }));

    const articleHits: SearchResult[] = ALL_BLOG_POSTS.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)),
    ).map((a) => ({
      id: `article-${a.slug}`,
      kind: 'Blog',
      title: a.title,
      subtitle: `${a.category} · ${a.readTime}`,
      href: `/blog/${a.slug}`,
    }));

    return [...serviceHits, ...cityHits, ...caseHits, ...articleHits];
  }, [query]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (results.length > 0) {
      setSearchOpen(false);
      navigateTo(results[0].href);
    } else if (query.trim()) {
      setSearchOpen(false);
      navigateTo('/services');
    }
  };

  return (
    <>
      <div
        className={`at-search-body-overlay${isSearchOpen ? ' active' : ''}`}
        onClick={() => setSearchOpen(false)}
      />
      <div className={`at-search-form-toggle${isSearchOpen ? ' active' : ''}`}>
        <div className="container">
          <div className="row mb-60">
            <div className="col-lg-12">
              <div className="at-search-top d-flex justify-content-between align-items-center">
                <div className="at-header-logo at-search-logo">
                  <Link
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      setSearchOpen(false);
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
                <button
                  type="button"
                  className="at-search-close"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                >
                  <i className="fa-light fa-xmark" />
                </button>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="at-search-form">
                <form onSubmit={handleSubmit}>
                  <div className="at-search-form-input">
                    <input
                      ref={inputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search SEO, Aligarh, Noida, Delhi, Mumbai, Shopify, pricing…"
                      aria-label="Search site content"
                      required
                    />
                    <span className="at-search-focus-border" />
                    <button className="at-search-form-btn at-btn" type="submit">
                      <span>
                        <span className="text-1">Search</span>
                        <span className="text-2">Search</span>
                      </span>
                      <i className="icon-arrow-right">
                        <ArrowRightDoubleIcon />
                      </i>
                    </button>
                  </div>
                </form>

                {query.trim().length > 0 && (
                  <div className="at-search-results">
                    {results.length > 0 ? (
                      results.map((item) => (
                        <Link
                          key={item.id}
                          href={item.href}
                          className="at-search-result-item w-100 text-decoration-none"
                          onClick={(e) => {
                            e.preventDefault();
                            setSearchOpen(false);
                            navigateTo(item.href);
                          }}
                        >
                          <div>
                            <div className="fw-600 fz-font-md">{item.title}</div>
                            <div className="fz-font-label opacity-75">{item.subtitle}</div>
                          </div>
                          <span className="category-tag">{item.kind}</span>
                        </Link>
                      ))
                    ) : (
                      <p className="mb-0 fz-font-md">
                        No direct matches for &ldquo;{query}&rdquo;. Choose a dedicated page below or press Search.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="col-12">
              <div className="at-categories">
                <h3 className="at-categories-title">Popular searches</h3>
                <ul className="at-categories-list">
                  {POPULAR_SEARCH_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="at-categories-item"
                        onClick={(e) => {
                          e.preventDefault();
                          setSearchOpen(false);
                          navigateTo(item.href);
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
