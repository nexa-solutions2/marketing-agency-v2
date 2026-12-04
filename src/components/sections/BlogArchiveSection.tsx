'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ALL_BLOG_POSTS,
  BLOG_POSTS_PER_PAGE,
  getAllBlogCategories,
} from '@/data/blog';
import { useSite } from '@/components/common/SiteProvider';

export function BlogArchiveSection() {
  const { navigateTo } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const categories = useMemo(() => getAllBlogCategories(), []);

  const filteredArticles = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = ALL_BLOG_POSTS.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.categorySlug === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
    if (!q && selectedCategory === 'All') {
      return list.slice(0, BLOG_POSTS_PER_PAGE);
    }
    return list;
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(ALL_BLOG_POSTS.length / BLOG_POSTS_PER_PAGE));

  return (
    <section id="articles" className="pt-40 pb-80 lg:px-10">
      <div className="container">
        {/* Category Archive Links + Client Filter */}
        <div className="row g-3 align-items-center justify-content-between mb-40">
          <div className="col-lg-8">
            <div className="d-flex flex-wrap gap-2" role="tablist" aria-label="Filter blog articles">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => setSelectedCategory('All')}
                className={`orisa-filter-tab${selectedCategory === 'All' ? ' is-active' : ''}`}
              >
                All ({ALL_BLOG_POSTS.length})
              </button>
              {categories.map((cat) => {
                const active = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`orisa-filter-tab${active ? ' is-active' : ''}`}
                  >
                    {cat.name} ({cat.count})
                  </button>
                );
              })}
            </div>
            <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
              <span className="fz-font-label text-uppercase fw-600 neutral-500">
                Category Pages:
              </span>
              {categories.map((cat) => (
                <Link
                  key={`cat-link-${cat.slug}`}
                  href={`/blog/category/${cat.slug}`}
                  className="orisa-pill-link text-decoration-none"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/blog/category/${cat.slug}`);
                  }}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="col-lg-4">
            <label htmlFor="blog-search-input" className="visually-hidden">
              Search blog articles
            </label>
            <input
              id="blog-search-input"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search cost, SEO, Aligarh, Shopify…"
              className="form-control py-2 px-3 rounded-pill"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <>
            <div className="row g-4 mb-5">
              {filteredArticles.map((article) => {
                const postHref = `/blog/${article.slug}`;
                return (
                  <div key={article.slug} id={article.slug} className="col-lg-6 col-12">
                    <article className="orisa-blog-card bg-neutral-50 border-100 rounded-4 overflow-hidden h-100 d-flex flex-column">
                      <div className="row g-0 h-100">
                        <div className="col-md-5">
                          <Link
                            href={postHref}
                            className="d-block h-100"
                            style={{ minHeight: '220px' }}
                            aria-label={`Read ${article.title}`}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTo(postHref);
                            }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={article.image}
                              alt={article.title}
                              width={600}
                              height={400}
                              loading="lazy"
                              decoding="async"
                              className="w-100 h-100 object-fit-cover"
                            />
                          </Link>
                        </div>
                        <div className="col-md-7">
                          <div className="p-4 d-flex flex-column justify-content-between h-100">
                            <div>
                              <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                                <Link
                                  href={`/blog/category/${article.categorySlug}`}
                                  className="blog-card-2__category text-decoration-none"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigateTo(`/blog/category/${article.categorySlug}`);
                                  }}
                                >
                                  {article.category}
                                </Link>
                                <span className="fz-font-label neutral-500">{article.readTime}</span>
                              </div>
                              <h2 className="h5 fw-600 mb-2">
                                <Link
                                  href={postHref}
                                  className="neutral-900 text-decoration-none hover:text-[#F0460E]"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigateTo(postHref);
                                  }}
                                >
                                  {article.title}
                                </Link>
                              </h2>
                              <p className="fz-font-md neutral-500 mb-3" style={{ lineHeight: 1.6 }}>
                                {article.excerpt}
                              </p>
                              <ul className="ps-3 mb-3 fz-font-md neutral-750">
                                {article.keyTakeaways.slice(0, 2).map((point) => (
                                  <li key={point} className="mb-1">
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-3 border-top border-dark/10">
                              <span className="fz-font-label neutral-500">
                                {article.author} · {article.date}
                              </span>
                              <Link
                                href={postHref}
                                className="fz-font-label text-uppercase fw-700 theme-primary text-decoration-none"
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateTo(postHref);
                                }}
                              >
                                Read Full Guide →
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            {selectedCategory === 'All' && !searchTerm.trim() && totalPages > 1 && (
              <nav aria-label="Blog pagination" className="d-flex flex-wrap align-items-center justify-content-center gap-2">
                {Array.from({ length: totalPages }, (_, idx) => {
                  const p = idx + 1;
                  const href = p === 1 ? '/blog' : `/blog/page/${p}`;
                  return (
                    <Link
                      key={p}
                      href={href}
                      aria-current={p === 1 ? 'page' : undefined}
                      className={`orisa-filter-tab text-decoration-none${p === 1 ? ' is-active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(href);
                      }}
                    >
                      Page {p}
                    </Link>
                  );
                })}
              </nav>
            )}
          </>
        ) : (
          <div className="bg-neutral-50 border-100 rounded-4 p-5 text-center">
            <h3 className="h5 fw-600 mb-2">No matching blog posts</h3>
            <p className="fz-font-md neutral-500 mb-3">
              No articles matched &ldquo;{searchTerm}&rdquo;. Reset filters to view all growth blog articles.
            </p>
            <button
              type="button"
              className="at-btn border-0"
              onClick={() => {
                setSelectedCategory('All');
                setSearchTerm('');
              }}
            >
              <span>
                <span className="text-1">Show All Articles</span>
                <span className="text-2">Show All Articles</span>
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
