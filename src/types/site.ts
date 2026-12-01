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
