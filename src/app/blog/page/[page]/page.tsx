import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ALL_BLOG_POSTS,
  BLOG_POSTS_PER_PAGE,
  getAllBlogCategories,
  getPaginatedBlogPosts,
} from '@/data/blog';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { NewsletterSection } from '@/components/sections/NewsletterSection';

export function generateStaticParams() {
  const totalPages = Math.max(1, Math.ceil(ALL_BLOG_POSTS.length / BLOG_POSTS_PER_PAGE));
  return Array.from({ length: totalPages }, (_, i) => ({
    page: String(i + 1),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  const totalPages = Math.max(1, Math.ceil(ALL_BLOG_POSTS.length / BLOG_POSTS_PER_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) {
    return buildPageMetadata({
      title: 'Blog Page Not Found | Nexa',
      description: 'Browse SEO, digital marketing, and website development guides from Nexa.',
      path: '/blog',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `Growth Blog — Page ${pageNum} | Nexa India`,
    description:
      'Explore SEO timelines, digital marketing & website pricing guides, Google Business Profile tips, and ecommerce playbooks.',
    path: pageNum === 1 ? '/blog' : `/blog/page/${pageNum}`,
  });
}

export default async function BlogPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const totalPages = Math.max(1, Math.ceil(ALL_BLOG_POSTS.length / BLOG_POSTS_PER_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) {
    notFound();
  }

  const { posts, currentPage } = getPaginatedBlogPosts(pageNum);
  const categories = getAllBlogCategories();

  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: `Page ${currentPage}`, path: `/blog/page/${currentPage}` },
          ]),
        ]}
      />
      <PageHero
        badge="Growth Blog Archive"
        title={`Articles — Page ${currentPage}`}
        highlight={`of ${totalPages}`}
        description="Deep-dive guides on digital marketing pricing, website development costs in India, local SEO in Aligarh, and conversion optimization."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: `Page ${currentPage}` },
        ]}
        anchors={[
          { label: 'All Articles (Page 1)', href: '/blog' },
          ...categories.map((cat) => ({
            label: `${cat.name} (${cat.count})`,
            href: `/blog/category/${cat.slug}`,
          })),
        ]}
        ctaLabel="Get Free SEO Audit"
        ctaSource={`Blog Page ${currentPage}`}
      />

      <section className="pt-20 pb-70 lg:px-10">
        <div className="container">
          <div className="row g-4 mb-5">
            {posts.map((article) => (
              <div key={article.slug} className="col-lg-6 col-12">
                <article className="orisa-blog-card bg-neutral-50 border-100 rounded-4 overflow-hidden h-100 d-flex flex-column">
                  <div className="row g-0 h-100">
                    <div className="col-md-5">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="d-block h-100"
                        style={{ minHeight: '220px' }}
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
                            >
                              {article.category}
                            </Link>
                            <span className="fz-font-label neutral-500">{article.readTime}</span>
                          </div>
                          <h2 className="h5 fw-600 mb-2">
                            <Link
                              href={`/blog/${article.slug}`}
                              className="neutral-900 text-decoration-none hover:text-[#F0460E]"
                            >
                              {article.title}
                            </Link>
                          </h2>
                          <p className="fz-font-md neutral-500 mb-3" style={{ lineHeight: 1.6 }}>
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="d-flex align-items-center justify-content-between gap-2 pt-3 border-top border-dark/10">
                          <span className="fz-font-label neutral-500">
                            {article.author} · {article.date}
                          </span>
                          <Link
                            href={`/blog/${article.slug}`}
                            className="fz-font-label text-uppercase fw-700 theme-primary text-decoration-none"
                          >
                            Read Guide →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <nav aria-label="Blog pagination" className="d-flex flex-wrap align-items-center justify-content-center gap-2">
            {Array.from({ length: totalPages }, (_, idx) => {
              const p = idx + 1;
              const href = p === 1 ? '/blog' : `/blog/page/${p}`;
              const isCurrent = p === currentPage;
              return (
                <Link
                  key={p}
                  href={href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`orisa-filter-tab text-decoration-none${isCurrent ? ' is-active' : ''}`}
                >
                  Page {p}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}
