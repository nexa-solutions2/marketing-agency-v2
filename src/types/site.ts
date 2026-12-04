export type ThemeMode = 'light' | 'dark';

export interface NavLinkItem {
  label: string;
  href: string;
  action?: 'theme-light' | 'theme-dark' | 'open-audit' | 'open-case' | 'open-article';
  targetId?: string;
}

export interface NavColumn {
  title: string;
  items: NavLinkItem[];
}

export interface NavMenuItem {
  label: string;
  href: string;
  isMegaMenu?: boolean;
  columns?: NavColumn[];
  items?: NavLinkItem[];
}

export interface ServiceItem {
  id: string;
  number: string;
  navTitle: string;
  headline: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  iconKey: 'paid-ads' | 'seo' | 'cro' | 'automation' | 'analytics';
}

export interface ExpandedServiceTrack {
  id: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  targetAudiences: string[];
  iconKey: 'paid-ads' | 'seo' | 'cro' | 'automation' | 'analytics';
}

export interface CityHubItem {
  id: string;
  city: string;
  regionLabel: string;
  headline: string;
  description: string;
  primaryServices: string[];
  idealFor: string[];
  keywords: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CaseStudyItem {
  id: string;
  slug?: string;
  title: string;
  category: string;
  metric: string;
  description: string;
  image: string;
  featured?: boolean;
  outcomes: string[];
  channels: string[];
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  specialties: string[];
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  avatar: string;
}

export interface BlogArticleItem {
  id: string;
  category: string;
  title: string;
  author: string;
  date: string;
  isoDate?: string;
  readTime: string;
  image: string;
  excerpt: string;
  keyTakeaways: string[];
  fullContent: string[];
  tags: string[];
}

export interface HeroAvatarItem {
  id: string;
  label: string;
  bg: string;
  fg: string;
}

export interface StatItem {
  prefix?: string;
  count: string;
  suffix: string;
  label: string;
}

export interface BrandLogoSlide {
  logo: string;
  src: string;
  name?: string;
}

export interface BrandTile {
  delay: string;
  hideOnMd?: boolean;
  slides: BrandLogoSlide[];
}

export type ActiveModalState =
  | { type: 'audit'; source?: string }
  | { type: 'case-study'; item: CaseStudyItem }
  | { type: 'article'; item: BlogArticleItem }
  | { type: 'team'; item: TeamMemberItem }
  | { type: 'legal'; title: 'Term & Conditions' | 'Privacy Policy' | 'Terms of Use' | 'Refund Policy' }
  | null;

export interface ServiceProblemItem {
  title: string;
  description: string;
}

export interface ServiceIncludedItem {
  title: string;
  description: string;
  bullets: string[];
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDeliverablePhase {
  phase: string;
  timeframe: string;
  items: string[];
}

export interface ServiceAudienceItem {
  segment: string;
  fit: string;
  outcome: string;
}

export interface ServiceDetailData {
  slug: string;
  navLabel: string;
  badge: string;
  primaryKeyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  valueProposition: string;
  introParagraphs: string[];
  heroImage: string;
  heroImageAlt: string;
  serviceType: string;
  startingPriceRef: string;
  problemsHeading: string;
  problemsIntro: string;
  problems: ServiceProblemItem[];
  includedHeading: string;
  includedIntro: string;
  included: ServiceIncludedItem[];
  processHeading: string;
  processIntro: string;
  process: ServiceProcessStep[];
  timelineHeading: string;
  timelineIntro: string;
  timeline: ServiceDeliverablePhase[];
  audienceHeading: string;
  audienceIntro: string;
  audiences: ServiceAudienceItem[];
  resultsHeading: string;
  trackedMetrics: string[];
  faqs: FaqItem[];
  relatedServiceSlugs: string[];
  relatedCitySlugs: Array<{ label: string; href: string }>;
}

export interface CityIndustryItem {
  sector: string;
  localContext: string;
  recommendedPlay: string;
}

export interface CityChallengeItem {
  title: string;
  detail: string;
}

export interface CityServiceOffering {
  title: string;
  description: string;
  serviceSlug: string;
}

export interface CityPageData {
  slug: string;
  city: string;
  region: string;
  badge: string;
  primaryKeyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  introLead: string;
  localIntroParagraphs: string[];
  marketSnapshotHeading: string;
  marketSnapshotBody: string;
  industriesHeading: string;
  industriesIntro: string;
  industries: CityIndustryItem[];
  challengesHeading: string;
  challengesIntro: string;
  challenges: CityChallengeItem[];
  servicesHeading: string;
  servicesIntro: string;
  servicesOffered: CityServiceOffering[];
  localProofNote: string;
  mapLabel: string;
  mapCoordinatesHint: string;
  faqs: FaqItem[];
  relatedCities: Array<{ label: string; href: string }>;
}

export interface BlogSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPostDetail {
  slug: string;
  category: string;
  categorySlug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  author: string;
  date: string;
  isoDate: string;
  readTime: string;
  image: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: BlogSectionBlock[];
  faqs: FaqItem[];
  internalLinks: Array<{ label: string; href: string }>;
  relatedSlugs: string[];
  tags: string[];
}
