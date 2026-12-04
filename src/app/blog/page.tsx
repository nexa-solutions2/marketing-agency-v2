import type { Metadata } from 'next';
import { siteConfig } from '@/config/site.config';
import { ALL_BLOG_POSTS } from '@/data/blog';
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHero } from '@/components/common/PageHero';
import { BlogSection } from '@/components/sections/BlogSection';
import { BlogArchiveSection } from '@/components/sections/BlogArchiveSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Growth Blog | SEO, Web Cost & Marketing Guides',
  description:
    'Read practical guides on SEO timelines, digital marketing & website costs in India, Google Business Profile & ecommerce strategy.',
  path: '/blog',
});

export default function BlogPage() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${siteConfig.name} Growth Blog`,
    url: `${SITE_URL}/blog`,
    blogPost: ALL_BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      datePublished: post.isoDate,
      image: `${SITE_URL}${post.image}`,
    })),
  };

  return (
    <main>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
          blogSchema,
        ]}
      />
      <PageHero
        badge="Growth Blog"
        title="Actionable Marketing &"
        highlight="SEO Insights"
        description="In-depth guides on digital marketing budgets, website development pricing in India, Google Business Profile optimization, local SEO, and AI automation."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog' },
        ]}
        anchors={[
          { label: 'All Guides', href: '/blog#articles' },
          { label: 'Pricing Guides', href: '/blog/category/pricing-guides' },
          { label: 'Local SEO', href: '/blog/category/local-seo' },
          { label: 'SEO Growth', href: '/blog/category/seo-growth' },
          { label: 'Web & Ecommerce', href: '/blog/category/web-and-ecommerce' },
        ]}
        ctaLabel="Get Free SEO Audit"
        ctaSource="Blog Page Hero"
      />
      <BlogSection />
      <BlogArchiveSection />
      <NewsletterSection />
    </main>
  );
}
