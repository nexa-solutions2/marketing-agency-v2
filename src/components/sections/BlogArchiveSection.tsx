'use client';

import { useMemo, useState } from 'react';
import { BLOG_ARTICLES } from '@/data/marketing-data';
import { useSite } from '@/components/common/SiteProvider';

export function BlogArchiveSection() {
  const { setActiveModal } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))],
    [],
  );

  const filteredArticles = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchTerm, selectedCategory]);

  return (
    <section id="articles" className="pt-40 pb-80 lg:px-10">
      <div className="container">
        {/* Search & Filter Controls */}
        <div className="row g-3 align-items-center justify-content-between mb-40">
          <div className="col-lg-8">
            <div className="d-flex flex-wrap gap-2" role="tablist" aria-label="Filter blog articles">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`orisa-filter-tab${active ? ' is-active' : ''}`}
                  >
                    {cat}
                  </button>
                );
              })}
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
              placeholder="Filter articles by topic, SEO, Delhi, Noida…"
              className="form-control py-2 px-3 rounded-pill"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="row g-4">
            {filteredArticles.map((article) => (
              <div key={article.id} id={article.id} className="col-lg-6 col-12">
                <article className="orisa-blog-card bg-neutral-50 border-100 rounded-4 overflow-hidden h-100 d-flex flex-column">
                  <div className="row g-0 h-100">
                    <div className="col-md-5">
                      <a
                        href={`#${article.id}`}
                        className="d-block h-100"
                        style={{ minHeight: '220px' }}
                        aria-label={`Read ${article.title}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveModal({ type: 'article', item: article });
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-100 h-100 object-fit-cover"
                        />
                      </a>
                    </div>
                    <div className="col-md-7">
                      <div className="p-4 d-flex flex-column justify-content-between h-100">
                        <div>
                          <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                            <span className="blog-card-2__category">{article.category}</span>
                            <span className="fz-font-label neutral-500">{article.readTime}</span>
                          </div>
                          <h2 className="h5 fw-600 mb-2">
                            <a
                              href={`#${article.id}`}
                              className="neutral-900 text-decoration-none hover:text-[#F0460E]"
                              onClick={(e) => {
                                e.preventDefault();
                                setActiveModal({ type: 'article', item: article });
                              }}
                            >
                              {article.title}
                            </a>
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
                            By {article.author} · {article.date}
                          </span>
                          <button
                            type="button"
                            className="border-0 bg-transparent p-0 fz-font-label text-uppercase fw-700 theme-primary"
                            onClick={() => setActiveModal({ type: 'article', item: article })}
                          >
                            Read Full Article →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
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
