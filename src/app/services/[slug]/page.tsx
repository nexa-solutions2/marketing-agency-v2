import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllServiceSlugs, getServiceBySlug } from '@/data/services';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
} from '@/lib/seo';
import { JsonLd } from '@/components/common/JsonLd';
import { ServicePageTemplate } from '@/components/templates/ServicePageTemplate';

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found | Nexa',
      description: 'Explore digital marketing, SEO, website development, and AI automation services from Nexa.',
      path: '/services',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    image: service.heroImage,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.navLabel, path },
          ]),
          buildServiceSchema({
            name: service.navLabel,
            description: service.metaDescription,
            path,
            serviceType: service.serviceType,
          }),
          buildFaqSchema(service.faqs),
        ]}
      />
      <ServicePageTemplate service={service} />
    </>
  );
}
