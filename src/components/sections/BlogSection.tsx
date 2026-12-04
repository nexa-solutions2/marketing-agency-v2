'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ALL_BLOG_POSTS } from '@/data/blog';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon } from '@/components/icons/OrisaIcons';

export function BlogSection() {
  const { navigateTo, scrollToSection } = useSite();
  const featuredArticles = ALL_BLOG_POSTS.slice(0, 6);

  return (
    <section id="blog" className="home-3-section-11 overflow-hidden pb-60 lg:px-10">
      <div className="container section-fix pt-100">
        <div className="row g-4 section-title-pin">
          <div className="col-xxl-6 col-lg-5 h-100">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase text-[#F0460E]">
                <span className="text-1">Growth Insights</span>
                <span className="text-2">Growth Insights</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h2 className="reveal-text fz-ds-1 mb-30 fw-500 lh-1">Explore our latest growth blog</h2>
            <Link
              className="at-btn"
              href="/blog#articles"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('articles');
              }}
            >
              <span>
                <span className="text-1">ALL BLOG POSTS</span>
                <span className="text-2">ALL BLOG POSTS</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </Link>
          </div>

          <div className="col-xxl-6 col-lg-7 p-relative">
            <div className="scroll-section vertical-section section">
              <div className="wrapper">
                <div className="list">
                  {featuredArticles.map((article) => {
                    const postHref = `/blog/${article.slug}`;
                    return (
                      <div key={article.slug} className="item">
                        <article className="blog-card-2 bg-neutral-0 py-5">
                          <div className="blog-card-2__left flex-grow-1">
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
                            <h3 className="h6 blog-card-2__title">
                              <Link
                                href={postHref}
                                className="blog-card-2__title-link"
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateTo(postHref);
                                }}
                              >
                                {article.title}
                              </Link>
                            </h3>
                            <p className="blog-card-2__meta">
                              <span className="blog-card-2__meta-text">{article.author} – {article.date}</span>
                            </p>
                          </div>
                          <div className="blog-card-2__thumb hover-effect-1">
                            <Link
                              href={postHref}
                              className="blog-card-2__img-link"
                              aria-label={`Read ${article.title}`}
                              onClick={(e) => {
                                e.preventDefault();
                                navigateTo(postHref);
                              }}
                            >
                              <Image
                                src={article.image}
                                className="blog-card-2__img"
                                alt={article.title}
                                width={400}
                                height={280}
                                sizes="(max-width: 767px) 90vw, 240px"
                              />
                            </Link>
                          </div>
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
