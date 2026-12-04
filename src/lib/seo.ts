import type { Metadata } from 'next';
import { getActiveSocialUrls, siteConfig } from '@/config/site.config';
import type { BlogArticleItem, CaseStudyItem, FaqItem } from '@/types/site';

export const SITE_URL = siteConfig.siteUrl;
export const SITE_NAME = siteConfig.name;
export const DEFAULT_OG_IMAGE = siteConfig.defaultOgImage;

function clampLength(value: string, max: number): string {
  const clean = value.trim().replace(/\s+/g, ' ');
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  image?: string;
  noIndex?: boolean;
  publishedTime?: string;
  authors?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogType = 'website',
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  publishedTime,
  authors,
}: PageSeoInput): Metadata {
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = normalizedPath === '/' ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  const safeTitle = clampLength(title, 60);
  const safeDescription = clampLength(description, 155);

  return {
    title: { absolute: safeTitle },
    description: safeDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: ogType,
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: safeTitle,
      description: safeDescription,
      ...(ogType === 'article' && publishedTime ? { publishedTime } : {}),
      ...(ogType === 'article' && authors?.length ? { authors } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: safeTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: safeTitle,
      description: safeDescription,
      images: [image],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large',
            'max-video-preview': -1,
          },
        },
  };
}

export function buildOrganizationSchema() {
  const sameAs = getActiveSocialUrls();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/imgs/template/logo/favicon.svg`,
    description:
      'Digital marketing, technical & local SEO, custom website & ecommerce development, mobile apps, SaaS engineering, and AI business automation agency in India.',
    email: siteConfig.email,
    telephone: siteConfig.phoneTel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    areaServed: siteConfig.serviceCities.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: SITE_URL,
    inLanguage: 'en-IN',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildLocalBusinessSchema(opts?: {
  city?: string;
  region?: string;
  path?: string;
  description?: string;
}) {
  const city = opts?.city ?? siteConfig.city;
  const url = opts?.path ? `${SITE_URL}${opts.path}` : SITE_URL;
  const sameAs = getActiveSocialUrls();

  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    name: opts?.city ? `${siteConfig.name} — ${opts.city}` : siteConfig.legalName,
    url,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    logo: `${SITE_URL}/assets/imgs/template/logo/favicon.svg`,
    description:
      opts?.description ??
      `Digital marketing, SEO, website development, and AI business automation services serving ${city} and India.`,
    telephone: siteConfig.phoneTel,
    email: siteConfig.email,
    openingHours: siteConfig.businessHours.schema,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: opts?.city ?? siteConfig.address.locality,
      addressRegion: opts?.region ?? siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    areaServed: {
      '@type': 'City',
      name: city,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildServiceSchema(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    provider: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: SITE_URL,
    },
    areaServed: siteConfig.serviceCities.map((city) => ({
      '@type': 'City',
      name: city,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(opts: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    image: `${SITE_URL}${opts.image}`,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: {
      '@type': 'Organization',
      name: opts.author ?? siteConfig.defaultAuthor,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/imgs/template/logo/favicon.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}${opts.path}`,
    },
  };
}

export function buildCreativeWorkSchema(opts: {
  title: string;
  description: string;
  path: string;
  image: string;
  category: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: opts.title,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    image: `${SITE_URL}${opts.image}`,
    genre: opts.category,
    creator: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: SITE_URL,
    },
  };
}

export function buildCaseStudiesCollectionSchema(studies: CaseStudyItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${siteConfig.name} Portfolio & Case Studies`,
    url: `${SITE_URL}/work`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: studies.map((cs, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${cs.title} — ${cs.metric}`,
        url: `${SITE_URL}/work/${cs.slug ?? cs.id}`,
      })),
    },
  };
}

export function buildBlogCollectionSchema(articles: BlogArticleItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${siteConfig.name} Growth Blog`,
    url: `${SITE_URL}/blog`,
    blogPost: articles.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.id}`,
      author: {
        '@type': 'Organization',
        name: post.author || siteConfig.defaultAuthor,
      },
      datePublished: post.isoDate ?? post.date,
      image: `${SITE_URL}${post.image}`,
    })),
  };
}
