import type { BlogPostDetail } from '@/types/site';
import { EXISTING_BLOG_POSTS } from './existing-guides';
import { PRICING_AND_LOCAL_BLOG_POSTS } from './pricing-and-local-guides';
import { SEO_AND_ECOMMERCE_BLOG_POSTS } from './seo-and-ecommerce-guides';

export const ALL_BLOG_POSTS: BlogPostDetail[] = [
  ...PRICING_AND_LOCAL_BLOG_POSTS,
  ...SEO_AND_ECOMMERCE_BLOG_POSTS,
  ...EXISTING_BLOG_POSTS,
];

export interface BlogCategoryInfo {
  slug: string;
  name: string;
  description: string;
  count: number;
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'pricing-guides':
    'Transparent 2026 pricing guides for digital marketing, SEO retainers, and website development in India.',
  'local-seo':
    'Google Business Profile checklists and practical local growth guides for Aligarh, Noida, Delhi & Mumbai businesses.',
  'seo-growth':
    'Technical SEO timelines, commercial search-intent mapping, and organic pipeline strategies.',
  'web-and-ecommerce':
    'Platform comparisons, Core Web Vitals engineering, Shopify vs custom storefronts, and conversion design.',
  'paid-media':
    'Google Ads PPC structure, Meta Ads creative testing, and conversion tracking playbooks.',
  'cro-and-automation':
    'Landing page friction fixes, lead forms, WhatsApp routing, and conversion optimization.',
};

export function getAllBlogCategories(): BlogCategoryInfo[] {
  const map = new Map<string, BlogCategoryInfo>();
  for (const post of ALL_BLOG_POSTS) {
    const existing = map.get(post.categorySlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(post.categorySlug, {
        slug: post.categorySlug,
        name: post.category,
        description:
          CATEGORY_DESCRIPTIONS[post.categorySlug] ??
          `Guides and insights in ${post.category}.`,
        count: 1,
      });
    }
  }
  return Array.from(map.values());
}

export function getBlogPostBySlug(slug: string): BlogPostDetail | undefined {
  return ALL_BLOG_POSTS.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return ALL_BLOG_POSTS.map((p) => p.slug);
}

export function getBlogPostsByCategorySlug(categorySlug: string): BlogPostDetail[] {
  return ALL_BLOG_POSTS.filter((p) => p.categorySlug === categorySlug);
}

export const BLOG_POSTS_PER_PAGE = 6;

export function getPaginatedBlogPosts(page: number) {
  const totalPages = Math.max(1, Math.ceil(ALL_BLOG_POSTS.length / BLOG_POSTS_PER_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * BLOG_POSTS_PER_PAGE;
  return {
    posts: ALL_BLOG_POSTS.slice(start, start + BLOG_POSTS_PER_PAGE),
    currentPage: safePage,
    totalPages,
  };
}
