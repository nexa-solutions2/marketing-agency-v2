import type { StatItem, TeamMemberItem } from '@/types/site';

export interface SocialProfilesConfig {
  x?: string;
  facebook?: string;
  linkedin?: string;
  instagram?: string;
  youtube?: string;
}

export interface PricingTierConfig {
  id: string;
  serviceSlug: string;
  name: string;
  startingPriceInr: string;
  billingCycle: string;
  badge: string;
  summary: string;
  included: string[];
  turnaround: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  tagline: string;
  siteUrl: string;
  defaultOgImage: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  city: string;
  serviceCities: string[];
  address: {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    formatted: string;
  };
  businessHours: {
    schema: string;
    display: string;
  };
  gbpUrl: string;
  googleMapsEmbedUrl: string;
  socials: SocialProfilesConfig;
  defaultAuthor: string;
  /**
   * TODO: Populate with verified team members when ready.
   * Keep empty ([]) until real names, roles, photos, and bios are confirmed.
   */
  teamMembers: TeamMemberItem[];
  /**
   * TODO: Populate with verified agency metrics backed by real client data.
   * When empty, unverifiable stat counters stay hidden.
   */
  verifiedStats: StatItem[];
  /**
   * TODO: Populate with a verified client testimonial (quote, author, role, company).
   * When null, no placeholder quote is displayed.
   */
  featuredTestimonial: {
    quote: string;
    author: string;
    role: string;
    company?: string;
    image?: string;
  } | null;
  /**
   * TODO: Populate with verified per-service or per-case-study result metrics.
   */
  verifiedServiceResults: Record<
    string,
    Array<{ metric: string; label: string; context: string }>
  >;
  verifiedCaseStudyMetrics: Record<
    string,
    {
      clientName?: string;
      timeline?: string;
      metrics: Array<{ label: string; value: string }>;
      quote?: { text: string; author: string; role: string };
    }
  >;
  pricingTiers: PricingTierConfig[];
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nexa.agency';

export const siteConfig: SiteConfig = {
  name: 'Nexa',
  // TODO: Replace with your registered legal business name
  legalName: 'Nexa Digital Solutions',
  tagline: 'Digital Marketing, SEO, Web Development & AI Automation Agency',
  // TODO: Set NEXT_PUBLIC_SITE_URL in .env.local and production hosting env
  siteUrl: rawSiteUrl.replace(/\/+$/, ''),
  defaultOgImage: '/assets/imgs/pages/Polished_Marketing_Analytics_Dashboard.png',

  // TODO: Replace with your verified business phone number (India)
  phoneDisplay: 'TODO: +91-98XXX-XXXXX',
  phoneTel: '+910000000000',

  // TODO: Replace with your verified WhatsApp Business number (digits only, with country code 91)
  whatsappNumber: '910000000000',
  whatsappDefaultMessage:
    'Hi Nexa team, I would like to discuss SEO, digital marketing, or website development for my business.',

  // TODO: Replace with your verified business email address
  email: 'TODO-hello@nexa.agency',

  // TODO: Confirm your primary HQ city (Aligarh / Noida / Delhi / Mumbai)
  city: 'Aligarh',
  serviceCities: ['Aligarh', 'Noida', 'Delhi', 'Mumbai'],

  address: {
    // TODO: Replace with your real office street / building address
    street: 'TODO: Office Street & Building Name',
    locality: 'Aligarh',
    region: 'Uttar Pradesh',
    // TODO: Confirm office PIN code
    postalCode: '202001',
    country: 'IN',
    // TODO: Replace with full verified office address
    formatted: 'TODO: Office Address, Aligarh, Uttar Pradesh 202001, India',
  },

  businessHours: {
    // TODO: Confirm operating days and hours
    schema: 'Mo-Sa 10:00-19:00',
    display: 'Monday – Saturday · 10:00 AM – 7:00 PM IST',
  },

  // TODO: Replace with your verified Google Business Profile (GBP) URL
  gbpUrl: 'https://maps.google.com/?q=TODO-Google-Business-Profile',

  // TODO: Paste your verified Google Maps embed iframe URL for Contact and City pages
  googleMapsEmbedUrl: '',

  socials: {
    // TODO: Replace each URL below with your real official social profile URLs
    linkedin: 'https://www.linkedin.com/company/TODO-nexa',
    instagram: 'https://www.instagram.com/TODO_nexa',
    facebook: 'https://www.facebook.com/TODO.nexa',
    x: 'https://x.com/TODO_nexa',
    youtube: 'https://www.youtube.com/@TODO_nexa',
  },

  // TODO: Replace with real founder / author name for blog bylines
  defaultAuthor: 'Nexa Editorial Team',

  // TODO: Add verified team members here when ready
  teamMembers: [],

  // TODO: Add verified stats here when ready (e.g. [{ count: '45', suffix: '+', label: 'Websites shipped' }])
  verifiedStats: [],

  // TODO: Add a verified client testimonial here when ready
  featuredTestimonial: null,

  // TODO: Replace empty arrays with verified client metrics per service slug
  verifiedServiceResults: {},

  // TODO: Replace with verified case study metrics & timelines per project slug
  verifiedCaseStudyMetrics: {},

  // TODO: Confirm starting INR pricing ranges for your agency packages
  pricingTiers: [
    {
      id: 'seo-starter',
      serviceSlug: 'seo-services',
      name: 'Local & Technical SEO',
      startingPriceInr: '₹15,000',
      billingCycle: '/ month (TODO: confirm)',
      badge: 'Organic Search',
      summary:
        'Technical site health, Google Business Profile optimization, commercial landing pages, and monthly ranking reports.',
      included: [
        'Full technical SEO & Core Web Vitals audit',
        'Google Business Profile optimization (for local businesses)',
        'On-page optimization for up to 10 priority pages',
        'Schema markup (LocalBusiness, FAQPage, Service)',
        'Monthly search performance & lead tracking report',
      ],
      turnaround: 'Ongoing monthly retainer · 3–6 month compounding horizon',
    },
    {
      id: 'website-dev',
      serviceSlug: 'website-development',
      name: 'Business Website Development',
      startingPriceInr: '₹25,000',
      billingCycle: 'one-time (TODO: confirm)',
      badge: 'Web Engineering',
      summary:
        'Fast, mobile-first Next.js or custom business websites built for search visibility, accessibility, and lead conversion.',
      included: [
        'Custom responsive UI aligned to your brand',
        'SEO-ready architecture, clean URLs & metadata',
        'Contact & lead-capture forms with spam protection',
        'GA4, Search Console & conversion event setup',
        'Speed optimization targeting LCP < 2.5s & CLS < 0.1',
      ],
      turnaround: '2–4 weeks typical delivery',
    },
    {
      id: 'google-ads',
      serviceSlug: 'google-ads-ppc',
      name: 'Google Ads & PPC Management',
      startingPriceInr: '₹18,000',
      billingCycle: '/ month + ad spend (TODO: confirm)',
      badge: 'Paid Search',
      summary:
        'High-intent Search, Display, and Performance Max campaigns structured to cut wasted spend and track real enquiries.',
      included: [
        'Keyword intent clustering & negative keyword hygiene',
        'Ad copy & extension testing',
        'Conversion tracking (calls, WhatsApp, form leads)',
        'Landing page conversion recommendations',
        'Bi-weekly bid & budget pacing optimization',
      ],
      turnaround: 'Campaign launch within 5–7 business days',
    },
    {
      id: 'social-media',
      serviceSlug: 'social-media-marketing',
      name: 'Social Media & Meta Ads',
      startingPriceInr: '₹18,000',
      billingCycle: '/ month (TODO: confirm)',
      badge: 'Social Growth',
      summary:
        'Instagram, Facebook, and LinkedIn content calendars paired with targeted Meta lead generation or catalog campaigns.',
      included: [
        'Monthly content & Reels/carousel calendar',
        'Meta Ads setup, creative testing & retargeting',
        'Audience segmentation & lead form integration',
        'Brand visual consistency & copywriting',
        'Monthly engagement & lead cost reporting',
      ],
      turnaround: 'First campaign & calendar live in 7–10 days',
    },
    {
      id: 'ecommerce-dev',
      serviceSlug: 'ecommerce-development',
      name: 'Ecommerce Website Development',
      startingPriceInr: '₹45,000',
      billingCycle: 'one-time (TODO: confirm)',
      badge: 'Online Store',
      summary:
        'Conversion-focused Shopify or custom ecommerce storefronts with Indian payment gateways, shipping, and product SEO.',
      included: [
        'Mobile-first storefront & product catalog setup',
        'Razorpay / PayU / UPI checkout & Shiprocket integration',
        'Product schema, clean category URLs & speed tuning',
        'Cart recovery & WhatsApp/email notification hooks',
        'Admin training & post-launch handover support',
      ],
      turnaround: '3–6 weeks depending on catalog & integrations',
    },
    {
      id: 'ai-automation',
      serviceSlug: 'ai-automation',
      name: 'AI Automation, SaaS & Mobile Apps',
      startingPriceInr: '₹40,000',
      billingCycle: 'per scope (TODO: confirm)',
      badge: 'Engineering & AI',
      summary:
        'Custom CRM/WhatsApp lead workflows, AI support triage, SaaS MVPs, and cross-platform mobile applications.',
      included: [
        'Workflow discovery & architecture blueprint',
        'AI lead qualification & WhatsApp/CRM automation',
        'Custom APIs, dashboards & third-party integrations',
        'Role-based access, testing & deployment',
        'Documentation & team onboarding',
      ],
      turnaround: '2–8 weeks depending on scope',
    },
  ],
};

export function getActiveSocialUrls(): string[] {
  return Object.values(siteConfig.socials).filter(
    (url): url is string => Boolean(url && !url.includes('TODO')),
  );
}

export function getWhatsAppHref(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage ?? siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`;
}
