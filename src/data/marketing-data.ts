import type {
  BlogArticleItem,
  BrandTile,
  CaseStudyItem,
  CityHubItem,
  ExpandedServiceTrack,
  FaqItem,
  HeroAvatarItem,
  NavMenuItem,
  ProcessStepItem,
  ServiceItem,
  StatItem,
  TeamMemberItem,
} from '@/types/site';

export const HERO_PILLARS: string[] = [
  '[ Conversion-focused ]',
  '[ Data-driven ]',
  '[ Built for scale ]',
  '[ User-centric ]',
  '[Future-proof]',
];

export const HERO_AVATARS: HeroAvatarItem[] = [
  {
    id: 'client-1',
    label: 'Startup Founder',
    bg: 'linear-gradient(135deg, #1D1D1D 0%, #3A3A3D 100%)',
    fg: '#FEFEFE',
  },
  {
    id: 'client-2',
    label: 'Ecommerce Brand Lead',
    bg: 'linear-gradient(135deg, #F0460E 0%, #FF6B35 100%)',
    fg: '#FEFEFE',
  },
  {
    id: 'client-3',
    label: 'SaaS Product Director',
    bg: 'linear-gradient(135deg, #27272A 0%, #52525B 100%)',
    fg: '#FEFEFE',
  },
  {
    id: 'client-4',
    label: 'Growth Marketing Head',
    bg: 'linear-gradient(135deg, #D93807 0%, #F0460E 100%)',
    fg: '#FEFEFE',
  },
  {
    id: 'client-5',
    label: 'Enterprise Partner',
    bg: 'linear-gradient(135deg, #0F0F0F 0%, #262626 100%)',
    fg: '#FEFEFE',
  },
];

export const OFFCANVAS_AVATARS: string[] = [
  '/assets/imgs/template/avatar/avatar-10.webp',
  '/assets/imgs/template/avatar/avatar-11.webp',
  '/assets/imgs/template/avatar/avatar-12.webp',
  '/assets/imgs/template/avatar/avatar-13.webp',
  '/assets/imgs/template/avatar/avatar-14.webp',
];

export const MARQUEE_TOPICS: string[] = [
  'Digital Strategy',
  'SEO Optimization',
  'Paid Advertising',
  'Website & Ecommerce Dev',
  'Social Media Marketing',
  'AI Business Automation',
  'Lead Generation',
  'Conversion Optimization',
  'SaaS & Software Dev',
  'Brand Growth',
];

export const BRAND_TILES: BrandTile[] = [
  {
    delay: '.4',
    slides: [
      { logo: '01', name: 'Google Ads', src: '/assets/imgs/Trusted_sec/01_google_ads.png' },
      { logo: '02', name: 'Meta', src: '/assets/imgs/Trusted_sec/02_meta.png' },
      { logo: '03', name: 'HubSpot', src: '/assets/imgs/Trusted_sec/03_hubspot.png' },
    ],
  },
  {
    delay: '.4',
    slides: [
      { logo: '05', name: 'Semrush', src: '/assets/imgs/Trusted_sec/05_semrush.png' },
      { logo: '06', name: 'Ahrefs', src: '/assets/imgs/Trusted_sec/06_ahrefs.png' },
      { logo: '07', name: 'Mailchimp', src: '/assets/imgs/Trusted_sec/07_mailchimp.png' },
    ],
  },
  {
    delay: '.6',
    slides: [
      { logo: '03', name: 'HubSpot', src: '/assets/imgs/Trusted_sec/03_hubspot.png' },
      { logo: '04', name: 'Shopify', src: '/assets/imgs/Trusted_sec/04_shopify.png' },
      { logo: '05', name: 'Semrush', src: '/assets/imgs/Trusted_sec/05_semrush.png' },
    ],
  },
  {
    delay: '.7',
    slides: [
      { logo: '04', name: 'Shopify', src: '/assets/imgs/Trusted_sec/04_shopify.png' },
      { logo: '05', name: 'Semrush', src: '/assets/imgs/Trusted_sec/05_semrush.png' },
      { logo: '06', name: 'Ahrefs', src: '/assets/imgs/Trusted_sec/06_ahrefs.png' },
    ],
  },
  {
    delay: '.5',
    slides: [
      { logo: '06', name: 'Ahrefs', src: '/assets/imgs/Trusted_sec/06_ahrefs.png' },
      { logo: '07', name: 'Mailchimp', src: '/assets/imgs/Trusted_sec/07_mailchimp.png' },
      { logo: '08', name: 'Canva', src: '/assets/imgs/Trusted_sec/08_canva.png' },
    ],
  },
  {
    delay: '.6',
    slides: [
      { logo: '07', name: 'Mailchimp', src: '/assets/imgs/Trusted_sec/07_mailchimp.png' },
      { logo: '08', name: 'Canva', src: '/assets/imgs/Trusted_sec/08_canva.png' },
      { logo: '09', name: 'Amazon', src: '/assets/imgs/Trusted_sec/09_amazon.png' },
    ],
  },
  {
    delay: '.7',
    slides: [
      { logo: '08', name: 'Canva', src: '/assets/imgs/Trusted_sec/08_canva.png' },
      { logo: '09', name: 'Amazon', src: '/assets/imgs/Trusted_sec/09_amazon.png' },
      { logo: '10', name: 'Adobe', src: '/assets/imgs/Trusted_sec/10_adobe.png' },
    ],
  },
  {
    delay: '.5',
    slides: [
      { logo: '02', name: 'Meta', src: '/assets/imgs/Trusted_sec/02_meta.png' },
      { logo: '03', name: 'HubSpot', src: '/assets/imgs/Trusted_sec/03_hubspot.png' },
      { logo: '04', name: 'Shopify', src: '/assets/imgs/Trusted_sec/04_shopify.png' },
    ],
  },
];

export const BRAND_TILES_AFTER_REVENUE: BrandTile[] = [
  {
    delay: '.6',
    slides: [
      { logo: '09', name: 'Amazon', src: '/assets/imgs/Trusted_sec/09_amazon.png' },
      { logo: '10', name: 'Adobe', src: '/assets/imgs/Trusted_sec/10_adobe.png' },
      { logo: '01', name: 'Google Ads', src: '/assets/imgs/Trusted_sec/01_google_ads.png' },
    ],
  },
  {
    delay: '.7',
    hideOnMd: true,
    slides: [
      { logo: '10', name: 'Adobe', src: '/assets/imgs/Trusted_sec/10_adobe.png' },
      { logo: '01', name: 'Google Ads', src: '/assets/imgs/Trusted_sec/01_google_ads.png' },
      { logo: '02', name: 'Meta', src: '/assets/imgs/Trusted_sec/02_meta.png' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'performance-marketing',
    number: '[01]',
    navTitle: 'Performance Marketing',
    headline: 'Turn paid campaigns into measurable business growth',
    bullets: [
      'Google, Meta & LinkedIn advertising',
      'Campaign strategy & creative development',
      'Audience targeting & retargeting',
      'Ad budget optimization & scaling',
      'ROAS, CPA & conversion tracking',
    ],
    image: '/assets/imgs/services_img/performance-marketing-dashboard.png',
    imageAlt: 'Performance Marketing Dashboard for Google Ads and PPC campaigns',
    iconKey: 'paid-ads',
  },
  {
    id: 'seo-content-growth',
    number: '[02]',
    navTitle: 'SEO & Content Growth',
    headline: 'Build search visibility that drives consistent organic growth',
    bullets: [
      'Keyword research & search intent',
      'On-page and technical SEO',
      'SEO-focused content strategy',
      'High-quality link building',
      'Organic traffic & ranking growth',
    ],
    image: '/assets/imgs/services_img/seo-and-content-growth-dashboard.png',
    imageAlt: 'SEO and Content Growth Dashboard showing local and technical rankings',
    iconKey: 'seo',
  },
  {
    id: 'rate-optimization',
    number: '[03]',
    navTitle: 'Conversion Rate Optimization',
    headline: 'Turn more visitors into customers with smarter conversion optimization',
    bullets: [
      'Funnel analysis & user behavior tracking',
      'Landing page optimization',
      'A/B testing & experimentation',
      'UX and messaging improvements',
      'Conversion tracking & performance insights',
    ],
    image: '/assets/imgs/services_img/conversion-rate-optimisation-dashboard.png',
    imageAlt: 'Conversion Rate Optimisation Dashboard',
    iconKey: 'cro',
  },
  {
    id: 'marketing-automation',
    number: '[04]',
    navTitle: 'Marketing Automation',
    headline: 'Automate customer journeys with intelligent marketing workflows',
    bullets: [
      'Email & customer lifecycle automation',
      'CRM integration & management',
      'Lead scoring & audience segmentation',
      'Automated lead nurturing campaigns',
      'Workflow optimization & tracking',
    ],
    image: '/assets/imgs/services_img/marketing-automation-workflow-dashboard.png',
    imageAlt: 'Marketing Automation Workflow Dashboard',
    iconKey: 'automation',
  },
  {
    id: 'analytics-attribution',
    number: '[05]',
    navTitle: 'Analytics & Attribution',
    headline: 'Track, measure and optimize marketing performance with data-driven insights',
    bullets: [
      'Campaign & event tracking setup',
      'Multi-touch attribution modeling',
      'Custom dashboards & reporting',
      'Funnel & customer journey analysis',
      'Data-driven optimization & ROI insights',
    ],
    image: '/assets/imgs/services_img/dark-analytics-dashboard-with-growth-metrics.png',
    imageAlt: 'Analytics and Attribution Growth Metrics Dashboard',
    iconKey: 'analytics',
  },
];

export const EXPANDED_SERVICE_TRACKS: ExpandedServiceTrack[] = [
  {
    id: 'digital-marketing',
    badge: 'Performance & Paid Growth',
    title: 'Full-Funnel Digital Marketing & Social Ads',
    summary:
      'Tailored digital marketing solutions for startups and small businesses across Delhi, Noida, Mumbai, and Aligarh—built to generate qualified leads and predictable ROAS.',
    highlights: [
      'Google Ads & High-Intent Search PPC Management',
      'Meta, Facebook Ads & Instagram Marketing Funnels',
      'Social Media Marketing & Creative Production',
      'Affordable Startup & Small Business Growth Retainers',
    ],
    targetAudiences: ['Startups in Delhi & Mumbai', 'Small Businesses in Noida & Aligarh', 'D2C & B2B Teams'],
    iconKey: 'paid-ads',
  },
  {
    id: 'web-development',
    badge: 'Web & Ecommerce Engineering',
    title: 'Website Design, Custom Web & Ecommerce Development',
    summary:
      'High-speed, mobile-first websites and scalable online stores engineered for search engines, effortless navigation, and higher checkout conversion rates.',
    highlights: [
      'Affordable Website Design Services for Small Businesses',
      'Custom Website Development & Startup Web Platforms',
      'Ecommerce Website Development (Shopify, Headless & Custom)',
      'Core Web Vitals Speed Optimization & Responsive UI/UX',
    ],
    targetAudiences: ['Growing Startups in Mumbai', 'Ecommerce Brands in Noida & Delhi', 'Local Businesses in Aligarh'],
    iconKey: 'cro',
  },
  {
    id: 'seo-services',
    badge: 'Local & Technical Search',
    title: 'Technical SEO, Local SEO & Organic Revenue',
    summary:
      'Capture high-intent search demand with clean site architecture, Google Business Profile authority, schema markup, and city-targeted content strategies.',
    highlights: [
      'Local SEO & Map Pack Optimization for Regional Growth',
      'Technical SEO Audits, Schema & Core Web Vitals Fixes',
      'Commercial-Intent Landing Pages & Content Clusters',
      'Transparent Organic Pipeline & Keyword Reporting',
    ],
    targetAudiences: ['Local Businesses in Aligarh', 'B2B Firms in Noida', 'Brands in Delhi & Mumbai'],
    iconKey: 'seo',
  },
  {
    id: 'ai-automation',
    badge: 'Software, SaaS & AI Systems',
    title: 'Custom Software, Mobile Apps, SaaS & AI Automation',
    summary:
      'End-to-end IT engineering that eliminates repetitive workflows—spanning AI business automation, SaaS platforms, mobile apps, and custom internal software.',
    highlights: [
      'AI Workflow & Business Process Automation',
      'Multi-Tenant SaaS Product Architecture & Development',
      'iOS, Android & Cross-Platform Mobile App Development',
      'Custom Software Development & CRM / ERP Integrations',
    ],
    targetAudiences: ['Enterprises in Mumbai', 'Tech Teams in Noida', 'Scaleups in Delhi'],
    iconKey: 'automation',
  },
];

export const CITY_HUBS: CityHubItem[] = [
  {
    id: 'delhi',
    city: 'Delhi',
    regionLabel: 'National Capital Region',
    headline: 'Best Digital Marketing, SEO & Software Partner in Delhi',
    description:
      'We help ambitious startups and small businesses in Delhi win market share with affordable website design services, high-ROI Google Ads & social media marketing, local SEO, and full-stack software & mobile app development.',
    primaryServices: [
      'Best digital marketing agency for small businesses in Delhi',
      'Digital marketing solutions for startups in Delhi',
      'Affordable website design services in Delhi & Ecommerce dev',
      'Social Media Marketing & Google Ads Agency in Delhi',
      'Software & Mobile App Development Company in Delhi',
    ],
    idealFor: ['D2C & Retail Brands', 'Funded Startups', 'Local Service Providers', 'SaaS & B2B Teams'],
    keywords: [
      'Best Digital Marketing Agency in Delhi',
      'Digital Marketing Agency for Startups in Delhi',
      'Website Development Company in Delhi',
      'Ecommerce Website Development in Delhi',
      'Best SEO Company in Delhi',
      'Social Media Marketing Agency in Delhi',
      'Google Ads Agency in Delhi',
      'Mobile App Development Company in Delhi',
    ],
  },
  {
    id: 'noida',
    city: 'Noida',
    regionLabel: 'Delhi NCR Tech Corridor',
    headline: 'Affordable Digital Marketing, Ecommerce & AI Automation in Noida',
    description:
      'From Sector 62 tech hubs to fast-scaling commerce brands, Nexa delivers affordable digital marketing, custom website & ecommerce development, technical SEO, PPC management, SaaS engineering, and AI business automation in Noida.',
    primaryServices: [
      'Affordable digital marketing company in Noida',
      'Ecommerce website development agency in Noida',
      'Best IT company for business automation in Noida',
      'Custom Website Development & Technical SEO Agency in Noida',
      'PPC Management & SaaS Development Company in Noida',
    ],
    idealFor: ['IT & SaaS Companies', 'Ecommerce Storefronts', 'Small Businesses', 'Growth Enterprises'],
    keywords: [
      'Affordable Digital Marketing Agency in Noida',
      'Digital Marketing Agency for Small Businesses in Noida',
      'Website Development Company in Noida',
      'Custom Website Development in Noida',
      'Technical SEO Agency in Noida',
      'PPC Management Company in Noida',
      'SaaS Development Company in Noida',
    ],
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    regionLabel: 'Commercial & Startup Capital',
    headline: 'Web Development, AI Automation & Performance Growth in Mumbai',
    description:
      'Supporting Mumbai startups and enterprises with high-converting web platforms, ecommerce stores, Facebook Ads & paid acquisition, local SEO, custom software engineering, and AI automation pipelines.',
    primaryServices: [
      'Professional website development company in Mumbai',
      'Best web development company for startups in Mumbai',
      'Ecommerce Website Development & Local SEO Agency in Mumbai',
      'Facebook Ads & Digital Marketing Agency in Mumbai',
      'AI Automation & Custom Software Development Company in Mumbai',
    ],
    idealFor: ['Venture-Backed Startups', 'Fashion & D2C Ecommerce', 'Fintech & B2B Brands', 'Enterprise Teams'],
    keywords: [
      'Best Digital Marketing Agency in Mumbai',
      'Digital Marketing Agency for Startups in Mumbai',
      'Website Development Company in Mumbai',
      'Ecommerce Website Development in Mumbai',
      'Best SEO Company in Mumbai',
      'Facebook Ads Agency in Mumbai',
      'AI Automation Agency in Mumbai',
      'Custom Software Development Company in Mumbai',
    ],
  },
  {
    id: 'aligarh',
    city: 'Aligarh',
    regionLabel: 'Regional Growth & Local SEO Hub',
    headline: 'Best Local SEO, Web Design & Digital Marketing Agency in Aligarh',
    description:
      'Empowering local businesses, educational institutions, manufacturers, and emerging brands in Aligarh with top-ranking local SEO, responsive website design, Instagram marketing, and affordable digital marketing services.',
    primaryServices: [
      'Best SEO agency for local businesses in Aligarh',
      'Affordable Digital Marketing Agency for Small Businesses in Aligarh',
      'Website Development & Web Design Company in Aligarh',
      'Local SEO Services & Google Map Pack Growth in Aligarh',
      'Instagram Marketing Agency in Aligarh',
    ],
    idealFor: ['Local Retail & Clinics', 'Manufacturing & Exports', 'Education & Institutes', 'Small Businesses'],
    keywords: [
      'Best Digital Marketing Agency in Aligarh',
      'Digital Marketing Agency for Small Businesses in Aligarh',
      'Website Development Company in Aligarh',
      'Web Design Company in Aligarh',
      'Best SEO Company in Aligarh',
      'Local SEO Agency in Aligarh',
      'Instagram Marketing Agency in Aligarh',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'small-business-packages',
    question: 'Do you offer affordable digital marketing and website packages for small businesses and startups?',
    answer:
      'Yes. We structure modular growth retainers and fixed-scope website design sprints tailored for small businesses in Aligarh, Noida, and Delhi as well as fast-scaling startups in Mumbai—focusing on high-impact channels first so every rupee drives measurable ROI.',
  },
  {
    id: 'website-ecommerce-timeline',
    question: 'How fast can Nexa launch a custom website or ecommerce store?',
    answer:
      'High-converting business websites typically launch in 2 to 4 weeks, while full custom ecommerce storefronts and startup SaaS web apps take 4 to 8 weeks—complete with technical SEO foundations, responsive design, and analytics tracking.',
  },
  {
    id: 'seo-results-timeline',
    question: 'How does your Local SEO and Technical SEO work for cities like Aligarh, Delhi, Noida, and Mumbai?',
    answer:
      'We combine Google Business Profile optimization, city-specific service pages, schema markup, fast Core Web Vitals performance, and high-intent content clusters so local customers find and contact your business first.',
  },
  {
    id: 'ai-automation-software',
    question: 'What kind of AI automation and custom software solutions do you build?',
    answer:
      'Our engineering team automates lead capture, CRM workflows, WhatsApp/email nurturing, reporting dashboards, custom SaaS products, and mobile apps—connecting your marketing funnel directly to sales operations.',
  },
];

export const STATS_STRIP: StatItem[] = [
  { count: '120', suffix: '%', label: 'ROI increase' },
  { prefix: '$', count: '25', suffix: 'M+', label: 'Ad spend managed' },
  { count: '300', suffix: '+', label: 'Campaigns launched' },
  { count: '18', suffix: 'K+', label: 'Audience reached' },
  { count: '500', suffix: 'K+', label: 'Leads generated' },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'saas-marketplace',
    title: 'SaaS MRKT',
    category: 'B2B SaaS Marketplace',
    metric: 'B2B SaaS & Cloud Marketplace Platform',
    description:
      'Designed a modern B2B SaaS marketplace that helps businesses discover, compare, and acquire verified software solutions through a clean interface, intuitive navigation, and conversion-focused user experience.',
    image: '/assets/imgs/our_work/SaaS-MRKT-—-B2B-SaaS-Marketplace-Platform-Software-Discovery-.png',
    featured: true,
    outcomes: [
      'Modern SaaS Marketplace Experience',
      'Product Discovery & Comparison',
      'Conversion-Focused Interface',
    ],
    channels: [
      'UI/UX Design',
      'SaaS Marketplace',
      'Responsive Web Design',
    ],
  },
  {
    id: 'tint-studio',
    title: 'Tint Studio LDN',
    category: 'Automotive',
    metric: 'Premium Automotive Detailing Website',
    description:
      'Created a bold digital presence for an automotive detailing studio, highlighting professional vehicle services, premium packages, appointment booking, and high-quality visual storytelling.',
    image: '/assets/imgs/our_work/Tint-Studio-specialises-in-professional-window-tinting-vinyl-wrapping.png',
    outcomes: [
      'Premium Automotive Brand Identity',
      'Service & Package Showcase',
      'Appointment-Focused Experience',
    ],
    channels: [
      'Website Design',
      'Service Presentation',
      'Booking Experience',
    ],
  },
  {
    id: 'binoy-fashion',
    title: 'BINOY',
    category: 'Fashion & Ecommerce',
    metric: 'Premium Ethnic Fashion Ecommerce',
    description:
      'Developed an elegant ecommerce experience for a premium ethnic fashion brand, combining editorial-style visuals, sophisticated typography, product storytelling, and seamless shopping navigation.',
    image: '/assets/imgs/our_work/BINOY-Tradition-in-Style-Premium-Ethnic-.png',
    featured: true,
    outcomes: [
      'Premium Fashion Presentation',
      'Elegant Product Discovery',
      'Modern Shopping Experience',
    ],
    channels: [
      'Ecommerce Design',
      'Fashion Branding',
      'Product Experience',
    ],
  },
  {
    id: 'blue-stars',
    title: 'Blue Stars Admissions',
    category: 'Education & Consulting',
    metric: 'College Admissions Consulting Platform',
    description:
      'Designed a professional website for an admissions consulting firm, communicating expertise, personalized student guidance, success stories, and consultation services through a trustworthy digital experience.',
    image: '/assets/imgs/our_work/Blue-Stars-Admissions-Consulting-College-Admissions-Counselors.png',
    outcomes: [
      'Professional Brand Presentation',
      'Consultation-Focused Layout',
      'Student Success Story Showcase',
    ],
    channels: [
      'Corporate Web Design',
      'Education Branding',
      'Lead Generation',
    ],
  },
  {
    id: 'country-bee',
    title: 'Country Bee',
    category: 'Food & Beverage',
    metric: 'Natural & Organic Honey Ecommerce',
    description:
      'Built a vibrant ecommerce brand experience for a natural honey business, using warm product visuals, nature-inspired styling, clear product benefits, and customer-focused shopping sections.',
    image: '/assets/imgs/our_work/Country-Bee-100-Pure-Natural-Forest-Honey-.png',
    outcomes: [
      'Nature-Inspired Brand Experience',
      'Product-Focused Homepage',
      'Trust & Quality Messaging',
    ],
    channels: [
      'Ecommerce Design',
      'Product Branding',
      'Conversion-Focused UI',
    ],
  },
  {
    id: 'west-camp-jaisalmer',
    title: 'West Camp Jaisalmer',
    category: 'Travel & Hospitality',
    metric: 'Luxury Desert Travel & Experiences',
    description:
      'Designed an immersive travel website showcasing Jaisalmer heritage stays, luxury desert camps, guided tours, and curated travel packages with an integrated booking discovery experience.',
    image: '/assets/imgs/our_work/Jaisalmer-Travel-Experiences-A-Land-of-Golden-Stories.png',
    outcomes: [
      'Destination-Focused Visual Storytelling',
      'Hotel & Desert Camp Discovery',
      'Travel Package Search Experience',
    ],
    channels: [
      'Travel Website Design',
      'Booking Experience',
      'Hospitality Branding',
    ],
  },
];

export const SOLUTION_PILLARS: string[] = [
  'Strategy-led digital marketing built around your goals',
  'Creative campaigns that capture attention and drive action',
  'Data-driven decisions for measurable business growth',
  'Long-term partnerships focused on sustainable results',
];

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'darrell-steward',
    name: 'Darrell Steward',
    role: 'UI/UX Designer',
    image: '/assets/imgs/pages/img-17.webp',
    bio: 'Designs high-converting landing systems and brand experiences focused on clarity, velocity, and measurable customer action.',
    specialties: ['Conversion UI Systems', 'Design Architecture', 'Rapid Prototyping'],
  },
  {
    id: 'amelia-courtney',
    name: 'Amelia Courtney',
    role: 'Project Manager',
    image: '/assets/imgs/pages/img-18.webp',
    bio: 'Leads cross-channel campaign delivery, experimentation sprints, and transparent client reporting across growth engagements.',
    specialties: ['Growth Operations', 'Experimentation Sprints', 'Client Delivery'],
  },
  {
    id: 'esther-howard',
    name: 'Esther Howard',
    role: 'Software Developer',
    image: '/assets/imgs/pages/img-19.webp',
    bio: 'Builds fast web experiences, server-side tracking pipelines, and automated CRM integrations that power attribution accuracy.',
    specialties: ['Performance Engineering', 'GA4 & Event Tracking', 'CRM Integrations'],
  },
  {
    id: 'jacob-jones',
    name: 'Jacob Jones',
    role: 'Marketing CEO',
    image: '/assets/imgs/pages/img-20.webp',
    bio: 'Guides full-funnel media strategy and revenue architecture for high-growth SaaS, ecommerce, and enterprise brands.',
    specialties: ['Full-Funnel Strategy', 'Capital Allocation', 'Executive Advisory'],
  },
];

export const GROWTH_PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Research & Discover',
    description:
      'We understand your business, target audience, competitors, and market to identify the best opportunities for growth.',
    avatar: '/assets/imgs/template/avatar/avatar-10.webp',
  },
  {
    number: '02',
    title: 'Strategy & Planning',
    description:
      'We build a tailored marketing strategy with the right channels, clear goals, and measurable performance targets.',
    avatar: '/assets/imgs/template/avatar/avatar-11.webp',
  },
  {
    number: '03',
    title: 'Create & Launch',
    description:
      'From compelling creatives to targeted campaigns, we launch marketing experiences designed to attract and convert.',
    avatar: '/assets/imgs/template/avatar/avatar-12.webp',
  },
  {
    number: '04',
    title: 'Optimize & Scale',
    description:
      'We analyze campaign performance, test new opportunities, and optimize every channel to maximize your return on investment.',
    avatar: '/assets/imgs/template/avatar/avatar-13.webp',
  },
  {
    number: '05',
    title: 'Track & Grow',
    description:
      'We measure real results, share actionable insights, and continuously improve your marketing for sustainable business growth.',
    avatar: '/assets/imgs/template/avatar/avatar-14.webp',
  },
];

export const BLOG_ARTICLES: BlogArticleItem[] = [
  {
    id: 'scaling-paid-ads-roas',
    category: 'Paid Media',
    title: 'Scaling Meta & Google Ads Without Losing ROAS Efficiency',
    author: 'Jacob Jones',
    date: 'Nov 18, 2026',
    readTime: '5 min read',
    image: '/assets/imgs/pages/img-71.webp',
    excerpt:
      'How structured creative testing, budget pacing, and audience consolidation keep acquisition costs predictable as spend scales.',
    keyTakeaways: [
      'Separate high-intent capture campaigns from broad prospecting tests.',
      'Rotate fresh creative hooks every two weeks to prevent ad fatigue.',
      'Optimize bidding around qualified pipeline value rather than raw clicks.',
    ],
    fullContent: [
      'Scaling paid acquisition on Google Ads and Meta rarely fails because of targeting alone—it breaks when creative velocity and landing-page conversion rate fail to keep pace with higher daily spend.',
      'High-performing agencies separate bottom-of-funnel search capture from broad social prospecting, allowing algorithms to learn cleanly without cannibalizing branded queries.',
      'By feeding first-party CRM conversions back into Google Ads and Facebook Ads via server-side APIs, startups and ecommerce brands across Delhi, Noida, and Mumbai scale volume while protecting ROAS.',
    ],
    tags: ['Google Ads', 'Facebook Ads', 'PPC Management', 'ROAS'],
  },
  {
    id: 'search-intent-organic-pipeline',
    category: 'SEO Growth',
    title: 'Search Intent Mapping: Turning Organic Traffic Into Pipeline',
    author: 'Amelia Courtney',
    date: 'Nov 11, 2026',
    readTime: '6 min read',
    image: '/assets/imgs/pages/img-72.webp',
    excerpt:
      'A practical framework for prioritizing commercial-intent keywords, comparison pages, and technical SEO wins that convert.',
    keyTakeaways: [
      'Prioritize bottom-of-funnel solution and comparison queries first.',
      'Align internal linking and CTAs with the visitor’s buying stage.',
      'Track organic assisted conversions alongside keyword rankings.',
    ],
    fullContent: [
      'Traffic without buyer intent inflates analytics dashboards without moving revenue. Modern SEO starts by mapping commercial-intent queries directly to dedicated service and city landing pages.',
      'Whether a user searches for technical SEO services in Noida or a local SEO company in Delhi or Aligarh, matching headline clarity, structured schema, and proof immediately lifts lead conversion.',
      'Pair clean internal links with fast Core Web Vitals so crawlers index every priority service page effortlessly.',
    ],
    tags: ['Technical SEO', 'Local SEO', 'Organic Growth'],
  },
  {
    id: 'landing-page-cro-fixes',
    category: 'CRO',
    title: 'Landing Page Psychology: 5 Friction Fixes That Lift Conversions',
    author: 'Darrell Steward',
    date: 'Nov 4, 2026',
    readTime: '4 min read',
    image: '/assets/imgs/pages/img-73.webp',
    excerpt:
      'Small hierarchy, messaging, and form-flow improvements that turn existing ad clicks into measurable revenue gains.',
    keyTakeaways: [
      'Match above-the-fold headlines directly to the referring campaign promise.',
      'Place verifiable proof and client metrics right before primary CTAs.',
      'Simplify lead forms to capture high-intent inquiries without drop-off.',
    ],
    fullContent: [
      'Most websites leak over half of their paid traffic because the hero section speaks vaguely instead of confirming the visitor is in the exact right place.',
      'By tightening visual hierarchy, surfacing real case study outcomes above the fold, and trimming multi-field forms down to high-signal inputs, small businesses see immediate conversion lifts without increasing ad spend.',
    ],
    tags: ['Website Design', 'CRO', 'Landing Pages'],
  },
  {
    id: 'server-side-attribution-funnels',
    category: 'Attribution',
    title: 'Server-Side Tracking & Multi-Touch Attribution for Modern Funnels',
    author: 'Esther Howard',
    date: 'Oct 26, 2026',
    readTime: '7 min read',
    image: '/assets/imgs/pages/img-51.webp',
    excerpt:
      'Closing signal gaps across GA4, Meta CAPI, and CRM events so marketing teams allocate spend with complete clarity.',
    keyTakeaways: [
      'Pair browser pixels with first-party server-side conversion events.',
      'Connect CRM deal stages back to ad platforms for smarter bidding.',
      'Evaluate channel contribution across first-touch and assisted journeys.',
    ],
    fullContent: [
      'Browser privacy updates and third-party cookie restrictions cause standard pixel setups to undercount up to 30% of real customer conversions.',
      'Server-side tracking pipelines unify GA4, Meta Conversions API, Google Enhanced Conversions, and CRM revenue stages—giving founders true visibility into channel payback.',
    ],
    tags: ['Analytics', 'Attribution', 'GA4'],
  },
  {
    id: 'lifecycle-email-automation',
    category: 'Automation',
    title: 'Lifecycle Email Workflows That Recover Lost Leads Automatically',
    author: 'Amelia Courtney',
    date: 'Oct 18, 2026',
    readTime: '5 min read',
    image: '/assets/imgs/pages/img-52.webp',
    excerpt:
      'Building behavior-triggered nurture sequences that re-engage prospects, shorten sales cycles, and increase customer LTV.',
    keyTakeaways: [
      'Trigger personalized follow-ups from page depth and form abandonment.',
      'Score leads by engagement signals before routing to sales teams.',
      'Test plain-text founder notes alongside visual product proof.',
    ],
    fullContent: [
      'Acquiring a click is expensive—letting high-intent leads go cold after one visit leaves significant revenue on the table.',
      'Automated lifecycle workflows segment leads by service interest, deliver targeted case studies, and alert sales teams the moment a prospect returns to pricing or audit pages.',
    ],
    tags: ['Marketing Automation', 'AI Automation', 'CRM'],
  },
  {
    id: 'high-converting-ad-creative',
    category: 'Creative',
    title: 'Why High-Converting Ad Creative Starts With Positioning Clarity',
    author: 'Jacob Jones',
    date: 'Oct 9, 2026',
    readTime: '5 min read',
    image: '/assets/imgs/pages/img-53.webp',
    excerpt:
      'How sharp value framing, contrast-led art direction, and clear proof points lower blended acquisition costs in crowded feeds.',
    keyTakeaways: [
      'Hook viewers in the first three seconds with a concrete outcome.',
      'Keep visual tone consistent from paid social ads to landing pages.',
      'Build modular creative templates for rapid weekly A/B iteration.',
    ],
    fullContent: [
      'In modern Instagram and Facebook feeds, creative IS targeting. Clear contrast, benefit-led hooks, and authentic social proof immediately separate high-growth brands from generic agency templates.',
    ],
    tags: ['Instagram Marketing', 'Social Media', 'Ad Creative'],
  },
  {
    id: 'local-seo-small-business-aligarh-delhi',
    category: 'SEO Growth',
    title: 'Local SEO Playbook for Small Businesses in Aligarh & Delhi NCR',
    author: 'Amelia Courtney',
    date: 'Oct 2, 2026',
    readTime: '6 min read',
    image: '/assets/imgs/pages/img-72.webp',
    excerpt:
      'How small businesses in Aligarh, Noida, and Delhi outrank larger competitors in Google Search and Maps using hyper-local SEO.',
    keyTakeaways: [
      'Optimize Google Business Profile categories, photos, and weekly updates.',
      'Publish dedicated city + service landing pages with LocalBusiness schema.',
      'Build consistent local citations and verified customer review velocity.',
    ],
    fullContent: [
      'For small businesses in Aligarh and neighborhood brands across Delhi NCR, appearing in the top three Google Map Pack positions generates higher-converting calls than expensive broad ads.',
      'By pairing fast responsive web design with structured LocalBusiness JSON-LD and genuine customer review workflows, local companies dominate high-intent "near me" and city-specific searches.',
    ],
    tags: ['Local SEO Aligarh', 'Small Business Delhi', 'Google Maps SEO'],
  },
  {
    id: 'ecommerce-saas-ai-automation-noida-mumbai',
    category: 'Web & Tech',
    title: 'Ecommerce, SaaS & AI Automation Stack for Startups in Noida & Mumbai',
    author: 'Esther Howard',
    date: 'Sep 24, 2026',
    readTime: '7 min read',
    image: '/assets/imgs/pages/img-51.webp',
    excerpt:
      'Designing fast custom websites, scalable ecommerce checkouts, and AI business automation workflows built for startup velocity.',
    keyTakeaways: [
      'Choose clean modular web architecture that hits sub-second Core Web Vitals.',
      'Automate repetitive lead qualification, support triage, and order updates with AI.',
      'Unify web, mobile app, and marketing attribution data from day one.',
    ],
    fullContent: [
      'Fast-growing startups in Mumbai and IT-driven teams in Noida need more than static brochure sites—they need custom web platforms, ecommerce stores, and AI automation that multiply team output.',
      'Connecting custom Next.js storefronts, SaaS portals, and mobile apps directly to automated CRM and analytics pipelines ensures every marketing dollar compounds efficiently.',
    ],
    tags: ['Ecommerce Noida', 'Web Development Mumbai', 'AI Automation', 'SaaS'],
  },
];

export const POPULAR_SEARCHES: string[] = [
  'Digital Marketing Delhi',
  'SEO Services Aligarh',
  'Website Development Mumbai',
  'Ecommerce Noida',
  'AI Automation',
  'Google Ads & PPC',
  'SaaS Development',
  'Instagram Marketing',
  'Mobile App Development',
  'Conversion Optimization',
  'Custom Software',
  'Small Business Growth',
];

export const HEADER_MENU_ITEMS: NavMenuItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Services',
    href: '/services',
    isMegaMenu: true,
    columns: [
      {
        title: 'Digital & SEO Growth',
        items: [
          { label: 'All Services Overview', href: '/services' },
          { label: 'Performance & Google Ads', href: '/services#digital-marketing' },
          { label: 'Local & Technical SEO', href: '/services#seo-services' },
          { label: 'Social Media & Instagram Ads', href: '/services#digital-marketing' },
          { label: 'CRO & Analytics Attribution', href: '/services#core-services' },
        ],
      },
      {
        title: 'Web, Software & AI',
        items: [
          { label: 'Website & Web Design', href: '/services#web-development' },
          { label: 'Ecommerce Development', href: '/services#web-development' },
          { label: 'SaaS & Custom Software', href: '/services#ai-automation' },
          { label: 'Mobile App & AI Automation', href: '/services#ai-automation' },
          { label: 'Free Growth Audit', href: '/contact', action: 'open-audit' },
        ],
      },
    ],
  },
  {
    label: 'Work',
    href: '/work',
    isMegaMenu: true,
    columns: [
      {
        title: 'Featured Case Studies',
        items: [
          { label: 'All Client Work & Results', href: '/work' },
          { label: 'SaaS MRKT — B2B Marketplace', href: '/work#saas-marketplace', action: 'open-case', targetId: 'saas-marketplace' },
          { label: 'Tint Studio LDN — Automotive', href: '/work#tint-studio', action: 'open-case', targetId: 'tint-studio' },
          { label: 'BINOY — Fashion Ecommerce', href: '/work#binoy-fashion', action: 'open-case', targetId: 'binoy-fashion' },
        ],
      },
      {
        title: 'Industry Success',
        items: [
          { label: 'Blue Stars — Education', href: '/work#blue-stars', action: 'open-case', targetId: 'blue-stars' },
          { label: 'Country Bee — Organic D2C', href: '/work#country-bee', action: 'open-case', targetId: 'country-bee' },
          { label: 'West Camp — Hospitality', href: '/work#west-camp-jaisalmer', action: 'open-case', targetId: 'west-camp-jaisalmer' },
        ],
      },
    ],
  },
  {
    label: 'About',
    href: '/about',
    items: [
      { label: 'About Nexa Agency', href: '/about' },
      { label: 'Our Approach & Pillars', href: '/about#solutions' },
      { label: '5-Step Growth Process', href: '/about#process' },
      { label: 'Leadership Team', href: '/about#team' },
      { label: 'Trusted Platforms', href: '/about#brands' },
    ],
  },
  {
    label: 'Blog',
    href: '/blog',
    items: [
      { label: 'All Growth Blog Posts', href: '/blog' },
      { label: 'Scaling Paid Ads & ROAS', href: '/blog#scaling-paid-ads-roas', action: 'open-article', targetId: 'scaling-paid-ads-roas' },
      { label: 'Local SEO for Aligarh & Delhi', href: '/blog#local-seo-small-business-aligarh-delhi', action: 'open-article', targetId: 'local-seo-small-business-aligarh-delhi' },
      { label: 'Ecommerce, SaaS & AI Stack', href: '/blog#ecommerce-saas-ai-automation-noida-mumbai', action: 'open-article', targetId: 'ecommerce-saas-ai-automation-noida-mumbai' },
      { label: 'Monthly Newsletter', href: '/blog#newsletter' },
    ],
  },
  {
    label: 'Contact',
    href: '/contact',
    items: [
      { label: 'Contact & Free Audit', href: '/contact' },
      { label: 'Marketing Solutions', href: '/contact#marketing-solutions' },
      { label: 'FAQs & Timelines', href: '/contact#faqs' },
    ],
  },
];


export const BUDGET_OPTIONS: string[] = [
  '₹15,000 - ₹35,000 / mo (Small Business / Starter)',
  '₹35,000 - ₹75,000 / mo (Startup Growth)',
  '₹75,000 - ₹1,50,000 / mo (Scaling / Ecommerce)',
  '₹1,50,000 - ₹3,00,000 / mo (Full-Funnel & Tech)',
  '₹3,00,000+ / mo (Enterprise / AI Automation)',
];
