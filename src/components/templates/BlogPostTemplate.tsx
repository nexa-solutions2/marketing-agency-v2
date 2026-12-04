import Link from 'next/link';
import Image from 'next/image';
import { getBlogPostBySlug } from '@/data/blog';
import type { BlogPostDetail } from '@/types/site';
import { FaqAccordionList } from '@/components/common/FaqAccordionList';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';

export function BlogPostTemplate({ post }: { post: BlogPostDetail }) {
  const relatedPosts = post.relatedSlugs
    .map((slug) => getBlogPostBySlug(slug))
    .filter((item): item is BlogPostDetail => Boolean(item));

  return (
    <main>
      {/* Hero + Breadcrumbs + Meta */}
      <section className="orisa-page-hero pt-140 pb-40 p-relative overflow-hidden lg:px-10">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="orisa-breadcrumb list-unstyled d-flex flex-wrap align-items-center gap-2 mb-0">
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <Link href="/" className="neutral-500 text-decoration-none hover:text-[#F0460E]">
                  Home
                </Link>
                <span className="neutral-500 opacity-50">/</span>
              </li>
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <Link href="/blog" className="neutral-500 text-decoration-none hover:text-[#F0460E]">
                  Blog
                </Link>
                <span className="neutral-500 opacity-50">/</span>
              </li>
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <Link
                  href={`/blog/category/${post.categorySlug}`}
                  className="neutral-500 text-decoration-none hover:text-[#F0460E]"
                >
                  {post.category}
                </Link>
                <span className="neutral-500 opacity-50">/</span>
              </li>
              <li className="d-inline-flex align-items-center gap-2 fz-font-label">
                <span className="neutral-900 fw-600" aria-current="page">
                  {post.title}
                </span>
              </li>
            </ol>
          </nav>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                <Link
                  href={`/blog/category/${post.categorySlug}`}
                  className="category-tag text-decoration-none"
                >
                  {post.category}
                </Link>
                <span className="fz-font-label neutral-500">{post.readTime}</span>
                <span className="fz-font-label neutral-500">·</span>
                <span className="fz-font-label neutral-500">
                  By {post.author} · {post.date}
                </span>
              </div>

              <h1 className="orisa-page-hero-title fw-900 lh-1 mb-3">
                {post.title}
              </h1>

              <p className="fz-font-xl neutral-600 mb-4" style={{ lineHeight: 1.6 }}>
                {post.excerpt}
              </p>

              <div className="rounded-4 overflow-hidden border-100 bg-neutral-50">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={1200}
                  height={630}
                  sizes="(max-width: 991px) 94vw, 960px"
                  priority
                  className="w-100 h-auto object-fit-cover"
                  style={{ maxHeight: '460px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Table of Contents */}
      <section className="pt-20 pb-70 lg:px-10">
        <div className="container">
          <div className="row justify-content-center g-4 g-lg-5">
            {/* Sidebar TOC & Quick Links */}
            <aside className="col-lg-4 order-lg-2">
              <div className="bg-neutral-50 border-100 rounded-4 p-4 mb-4">
                <h2 className="h6 fw-700 text-uppercase neutral-900 mb-3">
                  Table of Contents
                </h2>
                <nav aria-label="Article table of contents">
                  <ol className="ps-3 mb-0 d-flex flex-column gap-2">
                    {post.sections.map((section) => (
                      <li key={section.id} className="fz-font-md">
                        <a
                          href={`#${section.id}`}
                          className="neutral-700 text-decoration-none hover:text-[#F0460E]"
                        >
                          {section.heading.replace(/^\d+\.\s*/, '')}
                        </a>
                      </li>
                    ))}
                    {post.faqs.length > 0 && (
                      <li className="fz-font-md">
                        <a
                          href="#article-faqs"
                          className="neutral-700 text-decoration-none hover:text-[#F0460E]"
                        >
                          Frequently Asked Questions
                        </a>
                      </li>
                    )}
                  </ol>
                </nav>
              </div>

              <div className="bg-neutral-50 border-100 rounded-4 p-4 mb-4">
                <h2 className="h6 fw-700 text-uppercase theme-primary mb-3">
                  Related Services &amp; Pages
                </h2>
                <div className="d-flex flex-column gap-2">
                  {post.internalLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="orisa-pill-link text-decoration-none d-flex align-items-center justify-content-between"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-neutral-0 border-100 rounded-4 p-4">
                <span className="category-tag mb-2">Free Technical Review</span>
                <h3 className="h5 fw-600 mb-2">Need help applying this to your site?</h3>
                <p className="fz-font-md neutral-600 mb-3">
                  Request a manual 12-point SEO, speed, and conversion audit—no obligation.
                </p>
                <Link href="/free-seo-audit" className="at-btn text-decoration-none">
                  <span>
                    <span className="text-1">Get Free SEO Audit</span>
                    <span className="text-2">Get Free SEO Audit</span>
                  </span>
                </Link>
              </div>
            </aside>

            {/* Article Body */}
            <article className="col-lg-7 order-lg-1">
              {/* Key Takeaways */}
              <div className="bg-neutral-50 border-100 rounded-4 p-4 p-md-5 mb-5">
                <h2 className="h5 fw-700 mb-3 neutral-900">Key Takeaways</h2>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {post.keyTakeaways.map((point) => (
                    <li key={point} className="d-flex align-items-start gap-2 fz-font-md neutral-800">
                      <span className="theme-primary fw-700" aria-hidden="true">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sections */}
              <div className="d-flex flex-column gap-5">
                {post.sections.map((section) => (
                  <section key={section.id} id={section.id}>
                    <h2 className="h3 fw-600 mb-3 neutral-900">{section.heading}</h2>
                    {section.paragraphs.map((para) => (
                      <p key={para} className="fz-font-lg neutral-700 mb-3" style={{ lineHeight: 1.75 }}>
                        {para}
                      </p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="bg-neutral-50 border-100 rounded-4 p-4 ps-5 mb-0 d-flex flex-column gap-2">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="fz-font-md neutral-800" style={{ lineHeight: 1.65 }}>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {/* FAQ Block */}
              {post.faqs.length > 0 && (
                <section id="article-faqs" className="mt-5 pt-4 border-top border-dark/10">
                  <h2 className="h3 fw-600 mb-4">Frequently Asked Questions</h2>
                  <FaqAccordionList items={post.faqs} />
                </section>
              )}

              {/* Tags */}
              <div className="d-flex flex-wrap gap-2 mt-5 pt-4 border-top border-dark/10">
                {post.tags.map((tag) => (
                  <span key={tag} className="orisa-pill-link">
                    #{tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="pt-50 pb-60 bg-neutral-50 lg:px-10">
          <div className="container">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
              <h2 className="h3 fw-600 mb-0">Related Growth Guides</h2>
              <Link href="/blog" className="fz-font-label fw-700 text-uppercase theme-primary text-decoration-none">
                View All Articles →
              </Link>
            </div>
            <div className="row g-4">
              {relatedPosts.map((rel) => (
                <div key={rel.slug} className="col-lg-4 col-md-6">
                  <article className="bg-neutral-0 border-100 rounded-4 overflow-hidden h-100 d-flex flex-column">
                    <Link href={`/blog/${rel.slug}`} className="d-block" style={{ aspectRatio: '16 / 10' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={rel.image}
                        alt={rel.title}
                        width={600}
                        height={375}
                        loading="lazy"
                        decoding="async"
                        className="w-100 h-100 object-fit-cover"
                      />
                    </Link>
                    <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
                      <div>
                        <div className="d-flex justify-content-between gap-2 mb-2">
                          <span className="blog-card-2__category">{rel.category}</span>
                          <span className="fz-font-label neutral-500">{rel.readTime}</span>
                        </div>
                        <h3 className="h6 fw-600 mb-2">
                          <Link href={`/blog/${rel.slug}`} className="neutral-900 text-decoration-none hover:text-[#F0460E]">
                            {rel.title}
                          </Link>
                        </h3>
                      </div>
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="fz-font-label fw-700 text-uppercase theme-primary text-decoration-none pt-2"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <GrowthAuditCtaSection />
    </main>
  );
}
