import type { CaseStudyItem } from '@/types/site';
import { CASE_STUDIES } from '@/data/marketing-data';

export interface CaseStudyDetailData {
  slug: string;
  base: CaseStudyItem;
  metaTitle: string;
  metaDescription: string;
  clientOverview: string;
  challenge: string[];
  solution: string[];
  servicesUsed: Array<{ label: string; slug: string }>;
  deliverables: string[];
}

export const CASE_STUDY_DETAILS: CaseStudyDetailData[] = [
  {
    slug: 'saas-mrkt',
    base: CASE_STUDIES[0],
    metaTitle: 'SaaS MRKT Case Study | B2B SaaS Platform UI | Nexa',
    metaDescription:
      'How Nexa designed the SaaS MRKT B2B software discovery and comparison marketplace interface for conversion and clarity.',
    clientOverview:
      'SaaS MRKT is a B2B software discovery and cloud marketplace platform built to help teams evaluate, compare, and shortlist verified SaaS tools in one streamlined portal.',
    challenge: [
      'B2B software buyers struggle with fragmented product directories cluttered by popups, inconsistent feature tables, and confusing navigation.',
      'The platform needed a scannable product-comparison interface that highlighted key software attributes without overwhelming technical or non-technical decision-makers.',
    ],
    solution: [
      'Designed a clean, modular marketplace interface with clear category filtering, structured software cards, and side-by-side comparison cues.',
      'Engineered responsive layouts and conversion-oriented call-to-action placement to move visitors smoothly from discovery to vendor evaluation.',
    ],
    servicesUsed: [
      { label: 'SaaS Development', slug: 'saas-development' },
      { label: 'Website Development', slug: 'website-development' },
      { label: 'SEO Services India', slug: 'seo-services' },
    ],
    deliverables: [
      'B2B marketplace UI/UX system',
      'Product discovery & comparison layouts',
      'Responsive desktop & mobile component architecture',
    ],
  },
  {
    slug: 'tint-studio-ldn',
    base: CASE_STUDIES[1],
    metaTitle: 'Tint Studio LDN Case Study | Automotive Web | Nexa',
    metaDescription:
      'Website design and booking-focused service showcase for Tint Studio LDN, an automotive window tinting and wrapping studio.',
    clientOverview:
      'Tint Studio LDN is an automotive styling and detailing studio specializing in professional window tinting, vinyl wrapping, and paint protection packages.',
    challenge: [
      'Automotive styling clients compare craftsmanship visually and need immediate clarity on service packages before requesting a quote.',
      'Generic local garage templates failed to communicate premium detailing standards or streamline appointment enquiries on mobile.',
    ],
    solution: [
      'Built a high-contrast visual showcase highlighting package tiers, service craftsmanship, and crisp before/after automotive imagery.',
      'Structured direct enquiry and booking prompts across service cards so mobile visitors can request quotes with minimal friction.',
    ],
    servicesUsed: [
      { label: 'Website Development', slug: 'website-development' },
      { label: 'SEO Services India', slug: 'seo-services' },
      { label: 'Google Ads & PPC', slug: 'google-ads-ppc' },
    ],
    deliverables: [
      'Custom automotive studio website UI',
      'Service & package breakdown sections',
      'Mobile-first appointment enquiry flow',
    ],
  },
  {
    slug: 'binoy',
    base: CASE_STUDIES[2],
    metaTitle: 'BINOY Case Study | Ethnic Fashion Ecommerce | Nexa',
    metaDescription:
      'Editorial ecommerce website design and product discovery experience crafted for premium ethnic fashion label BINOY.',
    clientOverview:
      'BINOY is a premium ethnic fashion label combining traditional craftsmanship with contemporary silhouettes for festive and occasion shoppers.',
    challenge: [
      'Luxury ethnic apparel relies heavily on fabric detail, styling storytelling, and refined typography—elements often lost in crowded marketplace themes.',
      'Shoppers browsing on smartphones needed fast category discovery and smooth navigation from lookbook inspiration to product selection.',
    ],
    solution: [
      'Crafted an editorial-style ecommerce storefront pairing generous whitespace, expressive typography, and structured collection navigation.',
      'Designed product discovery flows that keep garment imagery front and center while preserving clean mobile browsing ergonomics.',
    ],
    servicesUsed: [
      { label: 'Ecommerce Development', slug: 'ecommerce-development' },
      { label: 'Social Media Marketing', slug: 'social-media-marketing' },
      { label: 'Website Development', slug: 'website-development' },
    ],
    deliverables: [
      'Editorial fashion ecommerce UI/UX',
      'Collection & product discovery layout',
      'Mobile-first shopping navigation',
    ],
  },
  {
    slug: 'blue-stars',
    base: CASE_STUDIES[3],
    metaTitle: 'Blue Stars Admissions Case Study | Education Web | Nexa',
    metaDescription:
      'Trust-focused corporate website and consultation funnel built for Blue Stars Admissions Consulting.',
    clientOverview:
      'Blue Stars Admissions is an education consulting practice guiding students and families through competitive college applications and admissions strategy.',
    challenge: [
      'Parents and applicants evaluating admissions counselors prioritize credibility, structured process clarity, and transparent consultation booking.',
      'A cluttered or overly salesy design undermines academic trust and reduces consultation bookings.',
    ],
    solution: [
      'Designed an authoritative, well-structured consulting website highlighting counselor expertise, mentorship process, and student guidance tracks.',
      'Positioned consultation booking CTAs naturally alongside program details so families can schedule discovery calls effortlessly.',
    ],
    servicesUsed: [
      { label: 'Website Development', slug: 'website-development' },
      { label: 'SEO Services India', slug: 'seo-services' },
      { label: 'Google Ads & PPC', slug: 'google-ads-ppc' },
    ],
    deliverables: [
      'Education consulting website design',
      'Structured program & mentorship showcase',
      'Consultation lead-capture architecture',
    ],
  },
  {
    slug: 'country-bee',
    base: CASE_STUDIES[4],
    metaTitle: 'Country Bee Case Study | Organic Honey Ecommerce | Nexa',
    metaDescription:
      'Product-led ecommerce storefront design for natural honey brand Country Bee focused on purity messaging and checkout flow.',
    clientOverview:
      'Country Bee is a natural food and beverage brand offering pure, unprocessed forest honey direct to health-conscious consumers.',
    challenge: [
      'In the crowded honey and natural-foods market, shoppers hesitate to buy online unless purity, sourcing origin, and product benefits are immediately clear.',
      'The storefront needed warm visual storytelling alongside simple variant selection and friction-free checkout.',
    ],
    solution: [
      'Built a warm, product-focused ecommerce experience highlighting sourcing transparency, nutritional benefits, and clean jar-size selection.',
      'Organized homepage trust signals and clear add-to-cart flows optimized for mobile shoppers.',
    ],
    servicesUsed: [
      { label: 'Ecommerce Development', slug: 'ecommerce-development' },
      { label: 'Social Media Marketing', slug: 'social-media-marketing' },
      { label: 'SEO Services India', slug: 'seo-services' },
    ],
    deliverables: [
      'D2C food & beverage storefront design',
      'Product benefit & trust architecture',
      'Conversion-oriented mobile product UI',
    ],
  },
  {
    slug: 'west-camp-jaisalmer',
    base: CASE_STUDIES[5],
    metaTitle: 'West Camp Jaisalmer Case Study | Hospitality Web | Nexa',
    metaDescription:
      'Destination-led hospitality website and desert camp booking discovery experience for West Camp Jaisalmer.',
    clientOverview:
      'West Camp Jaisalmer offers luxury desert camp stays, heritage hospitality, and curated Thar Desert experiences in Rajasthan.',
    challenge: [
      'Travelers planning Jaisalmer trips compare dozens of desert camps visually and want clear package inclusions—tents, safaris, dining, and dates—without endless phone calls.',
      'Slow image-heavy travel websites often stall on mobile data while guests are researching trips.',
    ],
    solution: [
      'Designed an immersive destination website showcasing tent categories, desert excursions, and curated stay packages with clear booking discovery.',
      'Balanced rich visual storytelling with clean section hierarchy so visitors quickly find accommodation specs and enquiry options.',
    ],
    servicesUsed: [
      { label: 'Website Development', slug: 'website-development' },
      { label: 'SEO Services India', slug: 'seo-services' },
      { label: 'Google Ads & PPC', slug: 'google-ads-ppc' },
    ],
    deliverables: [
      'Hospitality & travel website design',
      'Camp stay & package discovery UI',
      'Booking enquiry & itinerary structure',
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyDetailData | undefined {
  return CASE_STUDY_DETAILS.find((cs) => cs.slug === slug);
}

export function getAllCaseStudySlugs(): string[] {
  return CASE_STUDY_DETAILS.map((cs) => cs.slug);
}
