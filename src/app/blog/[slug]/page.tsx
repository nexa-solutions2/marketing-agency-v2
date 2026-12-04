import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllBlogSlugs, getBlogPostBySlug } from '@/data/blog';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { BlogPostTemplate } from '@/components/templates/BlogPostTemplate';

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: 'Article Not Found | Nexa Blog',
      description: 'Read SEO, digital marketing, and website development guides from Nexa.',
      path: '/blog',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    ogType: 'article',
    image: post.image,
    publishedTime: post.isoDate,
    authors: [post.author],
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const path = `/blog/${post.slug}`;
  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.category, path: `/blog/category/${post.categorySlug}` },
      { name: post.title, path },
    ]),
    buildArticleSchema({
      title: post.title,
      description: post.metaDescription,
      path,
      image: post.image,
      datePublished: post.isoDate,
      author: post.author,
    }),
  ];

  if (post.faqs.length > 0) {
    schemas.push(buildFaqSchema(post.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <BlogPostTemplate post={post} />
    </>
  );
}
