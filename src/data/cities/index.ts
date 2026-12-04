import type { CityPageData } from '@/types/site';
import { ALIGARH_PAGES } from './aligarh';
import { NOIDA_PAGES } from './noida';
import { DELHI_MUMBAI_PAGES } from './delhi-mumbai';

export const ALL_CITY_PAGES: CityPageData[] = [
  ...ALIGARH_PAGES,
  ...NOIDA_PAGES,
  ...DELHI_MUMBAI_PAGES,
];

export function getCityPageBySlug(slug: string): CityPageData | undefined {
  return ALL_CITY_PAGES.find((page) => page.slug === slug);
}

export function getAllCitySlugs(): string[] {
  return ALL_CITY_PAGES.map((page) => page.slug);
}
