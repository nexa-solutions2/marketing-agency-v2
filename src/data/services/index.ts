import type { ServiceDetailData } from '@/types/site';
import { SEO_AND_ADS_SERVICES } from './seo-google-ads';
import { SOCIAL_AND_WEB_SERVICES } from './social-web';
import { ECOMMERCE_AND_AI_SERVICES } from './ecommerce-ai';
import { MOBILE_AND_SAAS_SERVICES } from './mobile-saas';

export const ALL_SERVICES: ServiceDetailData[] = [
  SEO_AND_ADS_SERVICES[0], // seo-services
  SOCIAL_AND_WEB_SERVICES[0], // website-development
  SEO_AND_ADS_SERVICES[1], // google-ads-ppc
  SOCIAL_AND_WEB_SERVICES[1], // social-media-marketing
  ECOMMERCE_AND_AI_SERVICES[0], // ecommerce-development
  ECOMMERCE_AND_AI_SERVICES[1], // ai-automation
  MOBILE_AND_SAAS_SERVICES[0], // mobile-app-development
  MOBILE_AND_SAAS_SERVICES[1], // saas-development
];

export function getServiceBySlug(slug: string): ServiceDetailData | undefined {
  return ALL_SERVICES.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return ALL_SERVICES.map((service) => service.slug);
}
