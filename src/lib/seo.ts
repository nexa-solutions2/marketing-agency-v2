import type { Metadata } from 'next';
import {
  BLOG_ARTICLES,
  CASE_STUDIES,
  CITY_HUBS,
  FAQ_ITEMS,
  SERVICES,
  TEAM_MEMBERS,
} from '@/data/marketing-data';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nexa.agency';
export const SITE_NAME = 'Nexa';
export const DEFAULT_OG_IMAGE = '/assets/imgs/pages/Polished_Marketing_Analytics_Dashboard.png';

export const ALL_CITY_SEO_KEYWORDS: string[] = [
  'Best digital marketing agency for small businesses in Delhi',
  'Affordable digital marketing company in Noida',
  'Professional website development company in Mumbai',
  'Best SEO agency for local businesses in Aligarh',
  'Affordable website design services in Delhi',
  'Ecommerce website development agency in Noida',
  'Best web development company for startups in Mumbai',
  'Digital marketing solutions for startups in Delhi',
  'Website development services for small businesses',
  'Best IT company for business automation in Noida',
];

export const DIGITAL_MARKETING_KEYWORDS: string[] = [
  'Best Digital Marketing Agency in Aligarh',
  'Digital Marketing Company in Aligarh',
  'Digital Marketing Services in Aligarh',
  'Affordable Digital Marketing Agency in Aligarh',
  'Digital Marketing Agency for Small Businesses in Aligarh',
  'Best Digital Marketing Agency in Delhi',
  'Digital Marketing Company in Delhi',
  'Digital Marketing Services in Delhi',
  'Affordable Digital Marketing Agency in Delhi',
  'Digital Marketing Agency for Startups in Delhi',
  'Best Digital Marketing Agency in Noida',
  'Digital Marketing Company in Noida',
  'Digital Marketing Services in Noida',
  'Affordable Digital Marketing Agency in Noida',
  'Digital Marketing Agency for Small Businesses in Noida',
  'Best Digital Marketing Agency in Mumbai',
  'Digital Marketing Company in Mumbai',
  'Digital Marketing Services in Mumbai',
  'Affordable Digital Marketing Agency in Mumbai',
  'Digital Marketing Agency for Startups in Mumbai',
];

export const WEB_DEVELOPMENT_KEYWORDS: string[] = [
  'Website Development Company in Aligarh',
  'Web Design Company in Aligarh',
  'Website Development Company in Delhi',
  'Web Development Agency in Delhi',
  'Ecommerce Website Development in Delhi',
  'Website Development Company in Noida',
  'Custom Website Development in Noida',
  'Web Design Agency in Noida',
  'Website Development Company in Mumbai',
  'Ecommerce Website Development in Mumbai',
  'Affordable website design services in Delhi',
  'Ecommerce website development agency in Noida',
  'Best web development company for startups in Mumbai',
  'Website development services for small businesses',
];

export const SEO_SERVICE_KEYWORDS: string[] = [
  'Best SEO Company in Aligarh',
  'SEO Services in Aligarh',
  'Local SEO Agency in Aligarh',
  'Best SEO Agency for local businesses in Aligarh',
  'Best SEO Company in Delhi',
  'SEO Services in Delhi',
  'Local SEO Company in Delhi',
  'Best SEO Company in Noida',
  'SEO Services in Noida',
  'Technical SEO Agency in Noida',
  'Best SEO Company in Mumbai',
  'SEO Services in Mumbai',
  'Local SEO Agency in Mumbai',
];

export const SPECIALIZED_IT_ADS_KEYWORDS: string[] = [
  'Social Media Marketing Agency in Delhi',
  'Google Ads Agency in Delhi',
  'PPC Management Company in Noida',
  'Facebook Ads Agency in Mumbai',
  'Instagram Marketing Agency in Aligarh',
  'Software Development Company in Delhi',
  'SaaS Development Company in Noida',
  'AI Automation Agency in Mumbai',
  'Mobile App Development Company in Delhi',
  'Custom Software Development Company in Mumbai',
  'Best IT company for business automation in Noida',
];

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  ogType?: 'website' | 'article';
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = 'website',
  image = DEFAULT_OG_IMAGE,
}: PageSeoInput): Metadata {
  const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: ogType,
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: {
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
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Nexa Performance Marketing & Digital Engineering Agency',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/imgs/template/logo/favicon.svg`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description:
      'Full-stack digital marketing, SEO, custom website & ecommerce development, mobile apps, SaaS engineering, and AI business automation agency serving Delhi, Noida, Mumbai, Aligarh, and global brands.',
    telephone: '+212-555-7398',
    email: 'hello@nexa.agency',
    openingHours: 'Mo-Sa 09:00-17:00',
    areaServed: [
      { '@type': 'City', name: 'Delhi' },
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Aligarh' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '245 Fifth Avenue, Suite 1800',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10016',
      addressCountry: 'US',
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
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

export function buildServicesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Nexa Digital Marketing, SEO, Web & AI Automation Services',
    itemListElement: SERVICES.map((svc, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: svc.navTitle,
        description: `${svc.headline}. ${svc.bullets.join(', ')}.`,
        provider: {
          '@type': 'Organization',
          name: 'Nexa',
        },
        areaServed: CITY_HUBS.map((c) => c.city),
      },
    })),
  };
}

export function buildFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildCaseStudiesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Nexa Portfolio & Growth Case Studies',
    url: `${SITE_URL}/work`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: CASE_STUDIES.map((cs, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${cs.title} — ${cs.metric}`,
        description: cs.description,
      })),
    },
  };
}

export function buildAboutSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Nexa — Team, Process & Approach',
    url: `${SITE_URL}/about`,
    mainEntity: {
      '@type': 'Organization',
      name: 'Nexa',
      employee: TEAM_MEMBERS.map((member) => ({
        '@type': 'Person',
        name: member.name,
        jobTitle: member.role,
        description: member.bio,
      })),
    },
  };
}

export function buildBlogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Nexa Growth Blog — Digital Marketing, SEO & Tech Insights',
    url: `${SITE_URL}/blog`,
    blogPost: BLOG_ARTICLES.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      author: {
        '@type': 'Person',
        name: post.author,
      },
      datePublished: post.date,
      image: `${SITE_URL}${post.image}`,
      keywords: post.tags.join(', '),
    })),
  };
}
