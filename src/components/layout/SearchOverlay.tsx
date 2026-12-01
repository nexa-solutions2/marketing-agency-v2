'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BLOG_ARTICLES,
  CASE_STUDIES,
  CITY_HUBS,
  EXPANDED_SERVICE_TRACKS,
  POPULAR_SEARCHES,
  SERVICES,
  TEAM_MEMBERS,
} from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon } from '@/components/icons/OrisaIcons';

interface SearchResult {
  id: string;
  kind: 'Service' | 'Solution' | 'Location' | 'Case Study' | 'Blog' | 'Team';
  title: string;
  subtitle: string;
  onSelect: () => void;
}

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, navigateTo, setActiveModal } = useSite();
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

    const serviceHits: SearchResult[] = SERVICES.filter(
      (s) =>
        s.navTitle.toLowerCase().includes(q) ||
        s.headline.toLowerCase().includes(q) ||
        s.bullets.some((b) => b.toLowerCase().includes(q)),
    ).map((s) => ({
      id: `service-${s.id}`,
      kind: 'Service',
      title: s.navTitle,
      subtitle: s.headline,
      onSelect: () => {
        setSearchOpen(false);
        navigateTo(`/services#${s.id}`);
      },
    }));

    const trackHits: SearchResult[] = EXPANDED_SERVICE_TRACKS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.highlights.some((h) => h.toLowerCase().includes(q)) ||
        t.targetAudiences.some((a) => a.toLowerCase().includes(q)),
    ).map((t) => ({
      id: `track-${t.id}`,
      kind: 'Solution',
      title: t.title,
      subtitle: t.badge,
      onSelect: () => {
        setSearchOpen(false);
        navigateTo(`/services#${t.id}`);
      },
    }));

    const cityHits: SearchResult[] = CITY_HUBS.filter(
      (c) =>
        c.city.toLowerCase().includes(q) ||
        c.headline.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q)),
    ).map((c) => ({
      id: `city-${c.id}`,
      kind: 'Location',
      title: `${c.city} — ${c.regionLabel}`,
      subtitle: c.headline,
      onSelect: () => {
        setSearchOpen(false);
        navigateTo('/services');
      },
    }));

    const caseHits: SearchResult[] = CASE_STUDIES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.metric.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q),
    ).map((c) => ({
      id: `case-${c.id}`,
      kind: 'Case Study',
      title: `${c.title} — ${c.metric}`,
      subtitle: c.category,
      onSelect: () => {
        setSearchOpen(false);
        setActiveModal({ type: 'case-study', item: c });
      },
    }));

    const articleHits: SearchResult[] = BLOG_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)),
    ).map((a) => ({
      id: `article-${a.id}`,
      kind: 'Blog',
      title: a.title,
      subtitle: `By ${a.author} · ${a.date}`,
      onSelect: () => {
        setSearchOpen(false);
        setActiveModal({ type: 'article', item: a });
      },
    }));

    const teamHits: SearchResult[] = TEAM_MEMBERS.filter(
      (m) => m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q),
    ).map((m) => ({
      id: `team-${m.id}`,
      kind: 'Team',
      title: m.name,
      subtitle: m.role,
      onSelect: () => {
        setSearchOpen(false);
        setActiveModal({ type: 'team', item: m });
      },
    }));

    return [...trackHits, ...cityHits, ...serviceHits, ...caseHits, ...articleHits, ...teamHits];
  }, [navigateTo, query, setActiveModal, setSearchOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (results.length > 0) {
      results[0].onSelect();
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
                      style={{ width: '30px' }}
                      src="/assets/imgs/template/logo/favicon.svg"
                      alt="Nexa"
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
                      placeholder="Search services, Delhi, Noida, Mumbai, Aligarh, SEO, blog…"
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
                        <button
                          key={item.id}
                          type="button"
                          className="at-search-result-item w-100 border-0 bg-transparent text-start"
                          onClick={item.onSelect}
                        >
                          <div>
                            <div className="fw-600 fz-font-md">{item.title}</div>
                            <div className="fz-font-label opacity-75">{item.subtitle}</div>
                          </div>
                          <span className="category-tag">{item.kind}</span>
                        </button>
                      ))
                    ) : (
                      <p className="mb-0 fz-font-md">
                        No direct matches for &ldquo;{query}&rdquo;. Try a popular topic below or press Search to explore our services.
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
                  {POPULAR_SEARCHES.map((term) => (
                    <li key={term}>
                      <Link
                        href="/services"
                        className="at-categories-item"
                        onClick={(e) => {
                          e.preventDefault();
                          setQuery(term);
                        }}
                      >
                        {term}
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
