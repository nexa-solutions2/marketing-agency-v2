import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllCitySlugs, getCityPageBySlug } from '@/data/cities';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildPageMetadata,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { CityPageTemplate } from '@/components/templates/CityPageTemplate';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cityData = getCityPageBySlug(slug);
  if (!cityData) {
    return buildPageMetadata({
      title: 'Page Not Found | Nexa',
      description: 'Explore digital marketing, SEO, and website development services across India.',
      path: '/',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: cityData.metaTitle,
    description: cityData.metaDescription,
    path: `/${cityData.slug}`,
  });
}

export default async function CityLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cityData = getCityPageBySlug(slug);
  if (!cityData) {
    notFound();
  }

  const path = `/${cityData.slug}`;

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: cityData.city, path },
          ]),
          buildLocalBusinessSchema({
            city: cityData.city,
            region: cityData.region,
            path,
            description: cityData.metaDescription,
          }),
          buildFaqSchema(cityData.faqs),
        ]}
      />
      <CityPageTemplate cityData={cityData} />
    </>
  );
}
