'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ALL_BLOG_POSTS } from '@/data/blog';
import { useSite } from '@/components/common/SiteProvider';
import { ArrowRightDoubleIcon, BtnCircleArrowIcon } from '@/components/icons/OrisaIcons';

export function HomeBlogPreview() {
  const { navigateTo } = useSite();
  const topPosts = ALL_BLOG_POSTS.slice(0, 3);

  return (
    <section id="blog" className="home-3-section-11 pt-70 pb-70 overflow-hidden lg:px-10">
      <div className="container">
        <div className="row g-4 align-items-end justify-content-between mb-40">
          <div className="col-lg-8">
            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase text-[#F0460E]">
                <span className="text-1">Growth Blog</span>
                <span className="text-2">Growth Blog</span>
              </span>
              <i>
                <ArrowRightDoubleIcon />
              </i>
            </span>
            <h2 className="h3 reveal-text mb-0 fw-500 lh-sm">
              Explore our latest growth &amp; pricing guides
            </h2>
          </div>
          <div className="col-lg-4 d-flex justify-content-lg-end">
            <div className="at-btn-group at_fade_anim" data-delay=".2" data-fade-from="bottom" data-ease="bounce">
              <Link
                className="at-btn-circle"
                href="/blog"
                aria-label="Read all blog articles"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/blog');
                }}
              >
                <BtnCircleArrowIcon />
              </Link>
              <Link
                className="at-btn z-index-1"
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/blog');
                }}
              >
                All blog posts
              </Link>
              <Link
                className="at-btn-circle"
                href="/blog"
                aria-label="Read all blog articles"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/blog');
                }}
              >
                <BtnCircleArrowIcon />
              </Link>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {topPosts.map((article, idx) => {
            const postHref = `/blog/${article.slug}`;
            return (
              <div
                key={article.slug}
                className="col-lg-4 col-md-6 col-12 at_fade_anim"
                data-delay={String(0.1 + idx * 0.08)}
                data-fade-from="bottom"
              >
                <article className="orisa-blog-card bg-neutral-50 border-100 rounded-4 overflow-hidden h-100 d-flex flex-column">
                  <Link
                    href={postHref}
                    className="d-block overflow-hidden"
                    style={{ aspectRatio: '16 / 10' }}
                    aria-label={`Read ${article.title}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(postHref);
                    }}
                  >
                    <Image
                      src={article.image}
                      alt={article.title}
                      width={800}
                      height={500}
                      sizes="(max-width: 767px) 94vw, (max-width: 991px) 46vw, 380px"
                      className="w-100 h-100 object-fit-cover"
                    />
                  </Link>
                  <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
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
                      <h3 className="h6 fw-600 mb-2">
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
                      </h3>
                      <p className="fz-font-md neutral-500 mb-3">{article.excerpt}</p>
                    </div>
                    <div className="d-flex align-items-center justify-content-between pt-3 border-top border-dark/10">
                      <span className="fz-font-label neutral-500">
                        {article.author} · {article.date}
                      </span>
                      <Link
                        href={postHref}
                        className="fz-font-label text-uppercase fw-600 theme-primary text-decoration-none"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(postHref);
                        }}
                      >
                        Read Guide →
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
