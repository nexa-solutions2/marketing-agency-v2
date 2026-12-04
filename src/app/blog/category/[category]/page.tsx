import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getAllBlogCategories,
  getBlogPostsByCategorySlug,
} from '@/data/blog';
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { NewsletterSection } from '@/components/sections/NewsletterSection';

export function generateStaticParams() {
  return getAllBlogCategories().map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getAllBlogCategories().find((c) => c.slug === category);
  if (!cat) {
    return buildPageMetadata({
      title: 'Blog Category Not Found | Nexa',
      description: 'Browse all marketing, SEO, and web engineering articles from Nexa.',
      path: '/blog',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${cat.name} Articles & Guides | Nexa Blog`,
    description: cat.description,
    path: `/blog/category/${cat.slug}`,
  });
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categories = getAllBlogCategories();
  const activeCat = categories.find((c) => c.slug === category);
  if (!activeCat) {
    notFound();
  }

  const posts = getBlogPostsByCategorySlug(category);

  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: activeCat.name, path: `/blog/category/${activeCat.slug}` },
          ]),
        ]}
      />
      <PageHero
        badge="Blog Category"
        title={activeCat.name}
        highlight="Guides"
        description={activeCat.description}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: activeCat.name },
        ]}
        anchors={[
          { label: 'All Posts', href: '/blog' },
          ...categories.map((cat) => ({
            label: `${cat.name} (${cat.count})`,
            href: `/blog/category/${cat.slug}`,
          })),
        ]}
        ctaLabel="Get Free SEO Audit"
        ctaSource={`Blog Category: ${activeCat.name}`}
      />

      <section className="pt-20 pb-70 lg:px-10">
        <div className="container">
          <div className="row g-4">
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
                            <span className="blog-card-2__category">{article.category}</span>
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
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}
