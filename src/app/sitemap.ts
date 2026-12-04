import type { MetadataRoute } from 'next';
import { ALL_BLOG_POSTS, BLOG_POSTS_PER_PAGE, getAllBlogCategories } from '@/data/blog';
import { getAllCaseStudySlugs } from '@/data/case-studies';
import { getAllCitySlugs } from '@/data/cities';
import { getAllServiceSlugs } from '@/data/services';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const coreRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/services', changeFrequency: 'weekly', priority: 0.95 },
    ...getAllServiceSlugs().map((slug) => ({
      path: `/services/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...getAllCitySlugs().map((slug) => ({
      path: `/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { path: '/work', changeFrequency: 'monthly', priority: 0.9 },
    ...getAllCaseStudySlugs().map((slug) => ({
      path: `/work/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { path: '/pricing', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/free-seo-audit', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/faq', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.85 },
    ...ALL_BLOG_POSTS.map((post) => ({
      path: `/blog/${post.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...getAllBlogCategories().map((cat) => ({
      path: `/blog/category/${cat.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...Array.from(
      { length: Math.max(0, Math.ceil(ALL_BLOG_POSTS.length / BLOG_POSTS_PER_PAGE) - 1) },
      (_, idx) => ({
        path: `/blog/page/${idx + 2}`,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }),
    ),
    { path: '/contact', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/refund-policy', changeFrequency: 'yearly', priority: 0.4 },
  ];

  return coreRoutes.map((route) => ({
    url: route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
