import type { ServiceDetailData } from '@/types/site';

export const MOBILE_AND_SAAS_SERVICES: ServiceDetailData[] = [
  {
    slug: 'mobile-app-development',
    navLabel: 'Mobile App Development',
    badge: 'iOS & Android Apps',
    primaryKeyword: 'mobile app development company',
    metaTitle: 'Mobile App Development Company India | iOS & Android | Nexa',
    metaDescription:
      'Reliable mobile app development company in India. Cross-platform React Native, Flutter & native iOS/Android apps built to scale.',
    h1: 'Mobile App Development Company Engineering Reliable iOS & Android Apps',
    valueProposition:
      'Ship fast, intuitive customer and operations apps with clean API architecture, smooth offline-ready UX, and App Store / Play Store launch support.',
    introParagraphs: [
      'Launching a mobile app without clear product scope, reliable backend architecture, or App Store compliance burns runway quickly. Partnering with an experienced mobile app development company ensures your iOS and Android experience is fast, maintainable, and built around real user retention.',
      'At Nexa, we build cross-platform React Native and Flutter applications as well as native integrations for startups, D2C brands, healthcare clinics, and enterprise teams across Delhi, Noida, Mumbai, and Aligarh—covering product UX, scalable APIs, push notifications, UPI payments, and analytics.',
    ],
    heroImage: '/assets/imgs/services_img/conversion-rate-optimisation-dashboard.png',
    heroImageAlt: 'Mobile application UI and engagement analytics overview',
    serviceType: 'Mobile Application Development',
    startingPriceRef: 'ai-automation',
    problemsHeading: 'Why Mobile App Projects Stall or Lose Users After Launch',
    problemsIntro:
      'We prevent the architectural and UX mistakes that cause poor store ratings and budget overruns.',
    problems: [
      {
        title: 'Bloated MVP Scope Before Product Validation',
        description:
          'Building 30 nice-to-have screens before testing core user onboarding delays launch by months and drains capital.',
      },
      {
        title: 'Laggy Lists, Slow Cold Starts & Poor Network Handling',
        description:
          'Apps that freeze on mid-range Android devices or fail without clear feedback on patchy 4G networks get uninstalled within days.',
      },
      {
        title: 'Fragile Backend APIs & Missing Event Analytics',
        description:
          'Without structured authentication, pagination, crash logging, and screen funnel analytics, teams cannot diagnose drop-offs.',
      },
      {
        title: 'Play Store & App Store Rejection Surprises',
        description:
          'Missing privacy disclosures, account-deletion flows, or payment guideline compliance stalls releases right at the finish line.',
      },
    ],
    includedHeading: 'What Our Mobile App Development Company Delivers',
    includedIntro:
      'End-to-end mobile engineering from clickable prototypes to Play Store and App Store release.',
    included: [
      {
        title: 'Cross-Platform React Native & Flutter Apps',
        description:
          'Single-codebase iOS and Android builds with native-grade animations, clean navigation, and 30–40% faster iteration than maintaining two separate teams.',
        bullets: [
          'Smooth 60fps UI tailored to Android & iOS guidelines',
          'Offline caching, optimistic UI & graceful error states',
          'Push notifications, deep linking & biometric auth',
        ],
      },
      {
        title: 'Scalable Backend APIs & Cloud Infrastructure',
        description:
          'Clean TypeScript/Node.js or Python APIs with PostgreSQL, role-based access control, secure JWT/OAuth sessions, and automated backups.',
        bullets: [
          'REST or GraphQL APIs with strict schema validation',
          'Media upload pipelines & CDN delivery',
          'Admin dashboard for managing users, orders & content',
        ],
      },
      {
        title: 'Payments, Maps, OTP & WhatsApp Integrations',
        description:
          'Seamless integration with Indian mobile ecosystems—phone/OTP login, Razorpay/UPI SDKs, Google Maps location services, and WhatsApp notifications.',
        bullets: [
          'Razorpay / Cashfree mobile UPI & subscription billing',
          'OTP login & KYC/document verification flows',
          'Geolocation, delivery tracking & real-time updates',
        ],
      },
      {
        title: 'Mobile Product Analytics & Crash Monitoring',
        description:
          'Every app ships with crash reporting and funnel instrumentation so you see exactly where users sign up, engage, or drop off.',
        bullets: [
          'Sentry / Crashlytics error monitoring',
          'Firebase / Mixpanel / PostHog user journey events',
          'App Store Optimization (ASO) metadata checklist',
        ],
      },
      {
        title: 'Automated Testing & Device QA',
        description:
          'Rigorous QA across screen sizes, Android OS versions, low-bandwidth conditions, and edge-case permissions before submission.',
        bullets: [
          'Real-device testing across compact & large phones',
          'API load & auth security verification',
          'Staging builds via TestFlight & Play Internal Testing',
        ],
      },
      {
        title: 'Store Publishing & Post-Launch Sprints',
        description:
          'We guide Google Play Console and Apple App Store submissions, privacy questionnaires, and post-launch feature sprints.',
        bullets: [
          'Store listing assets, privacy policy & compliance checks',
          '100% source code & store account ownership',
          'Optional monthly maintenance & OS-update retainers',
        ],
      },
    ],
    processHeading: 'How We Take Your App From Concept to Store Launch',
    processIntro:
      'Milestone-driven engineering with weekly TestFlight/APK builds you can test on your own phone.',
    process: [
      {
        step: '01',
        title: 'MVP Scope, User Flows & Tech Spec',
        description:
          'We trim non-essential bloat, define core user journeys, and lock database and API specifications.',
      },
      {
        step: '02',
        title: 'Interactive Mobile UI/UX Prototype',
        description:
          'We design clean screens for onboarding, core workflows, and edge states before full engineering begins.',
      },
      {
        step: '03',
        title: 'Sprint Engineering & Weekly Device Builds',
        description:
          'Frontend app screens and backend APIs ship in 2-week sprints with testable builds on Android and iOS.',
      },
      {
        step: '04',
        title: 'Performance, Security & Store QA',
        description:
          'We test startup speed, payment edge cases, offline behavior, and store compliance requirements.',
      },
      {
        step: '05',
        title: 'App Store / Play Store Launch & Analytics',
        description:
          'We publish your app, verify crash/event telemetry, and support post-launch user feedback iterations.',
      },
    ],
    timelineHeading: 'Mobile App Delivery Timeline',
    timelineIntro:
      'Focused MVPs typically ship in 6–10 weeks; full multi-role platforms take 10–16 weeks.',
    timeline: [
      {
        phase: 'Weeks 1–2 · Product Spec & UI',
        timeframe: 'Discovery Sprint',
        items: [
          'Feature prioritization & technical architecture',
          'Screen wireframes & visual UI kit',
          'Database schema & API contract definition',
        ],
      },
      {
        phase: 'Weeks 3–7 · Core Engineering',
        timeframe: 'Build Sprints',
        items: [
          'React Native / Flutter screens & state management',
          'Backend APIs, auth, payments & admin portal',
          'Weekly staging builds for stakeholder testing',
        ],
      },
      {
        phase: 'Weeks 8–10 · QA & Store Release',
        timeframe: 'Launch Sprint',
        items: [
          'Cross-device testing, crash & speed tuning',
          'Play Store & App Store submission compliance',
          'Production monitoring & source code handover',
        ],
      },
    ],
    audienceHeading: 'Who We Build Mobile Apps For',
    audienceIntro:
      'Tailored for founders and operators launching customer-facing or internal field applications.',
    audiences: [
      {
        segment: 'Funded & Bootstrapped Startups',
        fit: 'Founders in Delhi, Noida & Mumbai launching consumer, marketplace, or fintech MVPs.',
        outcome: 'Clean, investor-ready iOS & Android apps built without dual-team burn.',
      },
      {
        segment: 'D2C & Retail Brands',
        fit: 'Ecommerce stores seeking higher repeat purchase rates via loyalty and push notifications.',
        outcome: 'Branded shopping app synced live with Shopify or custom store inventory.',
      },
      {
        segment: 'Healthcare, EdTech & Local Platforms',
        fit: 'Clinics, coaching institutes, and service marketplaces in Aligarh & NCR.',
        outcome: 'Reliable booking, video/content access, and instant notification experiences.',
      },
      {
        segment: 'Enterprise & Field Operations',
        fit: 'Logistics, sales, and distribution teams replacing paper checklists.',
        outcome: 'Offline-capable mobile workflows synced directly to central ERP/CRM.',
      },
    ],
    resultsHeading: 'Mobile Engineering Standards We Measure',
    trackedMetrics: [
      'Crash-free user sessions (> 99.5% target)',
      'App cold-start time & screen transition smoothness',
      'Onboarding completion & Day-7 / Day-30 retention',
      'Core action conversion (booking, checkout, or task completion)',
    ],
    faqs: [
      {
        id: 'app-faq-1',
        question: 'Should we build with React Native, Flutter, or native Swift/Kotlin?',
        answer:
          'For 90% of business and startup apps, React Native or Flutter delivers native performance across both iOS and Android from one codebase—cutting build cost and future maintenance significantly. We recommend pure native only for specialized hardware, AR, or heavy graphics.',
      },
      {
        id: 'app-faq-2',
        question: 'How much does mobile app development cost in India?',
        answer:
          'Focused single-role MVPs typically start around ₹1,20,000–₹2,50,000 depending on backend complexity, third-party integrations, and design scope. We break every module down transparently in a milestone proposal.',
      },
      {
        id: 'app-faq-3',
        question: 'Do you also build the backend API and web admin panel?',
        answer:
          'Yes. Most mobile apps need a secure backend API and web admin dashboard for managing users, orders, and notifications—we engineer both together cleanly.',
      },
      {
        id: 'app-faq-4',
        question: 'Do you handle Google Play Store and Apple App Store publishing?',
        answer:
          'Yes. We assist with developer account setup, build signing, store compliance checklists, privacy disclosures, and resolving any review feedback.',
      },
      {
        id: 'app-faq-5',
        question: 'Can you take over or fix an existing unfinished app?',
        answer:
          'Yes, after a short code audit. We inspect code quality, dependencies, and API stability first so we can give you an honest recommendation on refactoring vs rebuilding.',
      },
    ],
    relatedServiceSlugs: [
      'saas-development',
      'website-development',
      'ai-automation',
      'seo-services',
    ],
    relatedCitySlugs: [
      { label: 'Digital Marketing in Delhi', href: '/digital-marketing-agency-delhi' },
      { label: 'Digital Marketing in Mumbai', href: '/digital-marketing-agency-mumbai' },
      { label: 'Website Development in Noida', href: '/website-development-noida' },
      { label: 'Website Development in Aligarh', href: '/website-development-aligarh' },
    ],
  },
  {
    slug: 'saas-development',
    navLabel: 'SaaS Development',
    badge: 'SaaS Product Engineering',
    primaryKeyword: 'SaaS development company',
    metaTitle: 'SaaS Development Company India | MVP to Scale | Nexa',
    metaDescription:
      'Full-stack SaaS development company in India. Multi-tenant architecture, billing, role auth, APIs & AI features built cleanly.',
    h1: 'SaaS Development Company Engineering Scalable Web Products',
    valueProposition:
      'Go from product blueprint to a secure, multi-tenant SaaS application with subscription billing, clean APIs, and growth-ready marketing foundations.',
    introParagraphs: [
      'Building software-as-a-service requires far more than stitching together UI screens—it demands clean multi-tenant data isolation, reliable subscription billing, crisp onboarding UX, and maintainable code that your team can scale. Choosing the right SaaS development company protects both your launch timeline and long-term velocity.',
      'At Nexa, we partner with founders and product teams across Noida, Delhi, Mumbai, and global markets to architect and ship B2B SaaS platforms, client portals, and AI-powered web products using Next.js, TypeScript, Node.js, PostgreSQL, and modern cloud tooling.',
    ],
    heroImage: '/assets/imgs/our_work/SaaS-MRKT-—-B2B-SaaS-Marketplace-Platform-Software-Discovery-.png',
    heroImageAlt: 'B2B SaaS platform interface and product discovery architecture',
    serviceType: 'SaaS Application Development',
    startingPriceRef: 'ai-automation',
    problemsHeading: 'Why Early SaaS Builds Struggle to Scale',
    problemsIntro:
      'Clean architecture early avoids expensive rewrites right when customers start signing up.',
    problems: [
      {
        title: 'Leaky Multi-Tenancy & Fragile Auth Permissions',
        description:
          'Bolting workspace roles and organization isolation onto a prototype late leads to security bugs and brittle API endpoints.',
      },
      {
        title: 'Broken Subscription Billing & Webhook Edge Cases',
        description:
          'Failed renewals, plan upgrades/downgrades, GST invoicing, and trial expirations break easily without idempotent webhook handling.',
      },
      {
        title: 'Over-Engineered Microservices for an MVP',
        description:
          'Splitting a young product into unnecessary services slows shipping speed when a well-structured modular monolith ships 3x faster.',
      },
      {
        title: 'Zero Onboarding & Organic Acquisition Readiness',
        description:
          'Great SaaS products fail quietly when the public marketing site, docs, and activation flow are disconnected from product analytics.',
      },
    ],
    includedHeading: 'What Our SaaS Development Company Builds',
    includedIntro:
      'Production-ready web software engineered for security, maintainability, and fast product iteration.',
    included: [
      {
        title: 'Multi-Tenant Architecture & RBAC Auth',
        description:
          'Organization/workspace scoping, invite flows, SSO/OAuth, and granular role-based permissions built cleanly at the database and API layer.',
        bullets: [
          'Strict tenant data isolation & audit logging',
          'Team invites, roles (Admin, Member, Viewer) & sessions',
          'Clean TypeScript end-to-end type safety',
        ],
      },
      {
        title: 'Subscription Billing, Plans & Usage Metering',
        description:
          'Stripe or Razorpay subscriptions supporting monthly/annual billing, seat/usage limits, trials, coupons, and GST-compliant invoices.',
        bullets: [
          'Idempotent billing webhooks & plan gating',
          'Self-serve upgrade, downgrade & invoice portal',
          'Usage tracking & feature-flag infrastructure',
        ],
      },
      {
        title: 'Responsive Product Dashboards & UX',
        description:
          'Fast, uncluttered SaaS interfaces with keyboard-friendly tables, filters, saved views, empty-state onboarding, and instant feedback.',
        bullets: [
          'Accessible component system built in React / Next.js',
          'Guided onboarding checklists to boost activation',
          'Exportable reports & clean state management',
        ],
      },
      {
        title: 'AI Features & Third-Party API Integrations',
        description:
          'Embed LLM copilots, document summarization, smart search, or webhook/OAuth integrations with Slack, Google, HubSpot, and WhatsApp.',
        bullets: [
          'Streaming AI responses with cost & rate limits',
          'Background job queues for long-running tasks',
          'Customer-facing webhooks & REST APIs',
        ],
      },
      {
        title: 'Automated Tests, CI/CD & Cloud Deployment',
        description:
          'Clean Git workflows, staging environments, database migrations, automated smoke tests, and observability.',
        bullets: [
          'Structured error tracking & uptime monitoring',
          'Reproducible schema migrations & seed scripts',
          'Zero-downtime deployment pipelines',
        ],
      },
      {
        title: 'SEO-Ready Public Marketing Site & Pricing Pages',
        description:
          'Unlike pure dev shops, Nexa also ships your conversion-focused SaaS homepage, pricing page, comparison pages, and SEO blog architecture.',
        bullets: [
          'Unified brand design between marketing site and app',
          'GA4 & product signup attribution connected end-to-end',
          'Ready for paid acquisition and organic content growth',
        ],
      },
    ],
    processHeading: 'Our 5-Step SaaS Engineering Methodology',
    processIntro:
      'Transparent, sprint-based delivery with working staging deployments every two weeks.',
    process: [
      {
        step: '01',
        title: 'Product Discovery & Domain Data Modeling',
        description:
          'We define user personas, tenant hierarchy, MVP boundaries, and core database schema before coding.',
      },
      {
        step: '02',
        title: 'UX Flows & Design System Setup',
        description:
          'We map critical workflows—signup, workspace setup, core action, and billing—into clean UI prototypes.',
      },
      {
        step: '03',
        title: 'Full-Stack Iterative Sprints',
        description:
          'We build APIs, frontend dashboards, auth, and billing in focused 2-week sprints with live demos.',
      },
      {
        step: '04',
        title: 'Security, Billing & Performance QA',
        description:
          'We verify authorization boundaries, webhook edge cases, query performance, and error handling.',
      },
      {
        step: '05',
        title: 'Production Launch & Growth Alignment',
        description:
          'We deploy to production, verify telemetry, and help align your marketing site and acquisition funnels.',
      },
    ],
    timelineHeading: 'SaaS MVP & Scale Timeline',
    timelineIntro:
      'Lean SaaS MVPs ship in 6–8 weeks; full multi-integration platforms span 10–14 weeks.',
    timeline: [
      {
        phase: 'Weeks 1–2 · Blueprint & Schema',
        timeframe: 'Architecture',
        items: [
          'Product scope lock & multi-tenant data model',
          'Core UX wireframes & component design system',
          'Repo, CI/CD & staging environment setup',
        ],
      },
      {
        phase: 'Weeks 3–6 · Core Product Sprints',
        timeframe: 'Build',
        items: [
          'Auth, workspaces, roles & core SaaS workflows',
          'Subscription billing, notifications & admin tools',
          'Bi-weekly staging demos & feedback',
        ],
      },
      {
        phase: 'Weeks 7–8+ · QA, Docs & Launch',
        timeframe: 'Release',
        items: [
          'Security, billing & load QA checks',
          'Marketing site + signup funnel integration',
          'Production launch & codebase handover',
        ],
      },
    ],
    audienceHeading: 'Who Our SaaS Development Services Serve',
    audienceIntro:
      'Built for software founders and enterprises turning specialized domain expertise into recurring software.',
    audiences: [
      {
        segment: 'B2B & Micro-SaaS Founders',
        fit: 'Founders in Noida, Delhi, Mumbai & global markets launching a focused vertical SaaS MVP.',
        outcome: 'A fast, maintainable v1 ready for pilot customers and investor demos.',
      },
      {
        segment: 'Service Businesses Productizing Operations',
        fit: 'Agencies, consultancies, and logistics firms turning internal spreadsheets into client portals.',
        outcome: 'Automated client self-service and recurring software revenue.',
      },
      {
        segment: 'Enterprises Modernizing Legacy Tools',
        fit: 'Companies replacing outdated desktop or monolithic software with modern cloud web apps.',
        outcome: 'Cleaner UX, API integrations, and faster internal adoption.',
      },
      {
        segment: 'AI-Native Product Startups',
        fit: 'Teams embedding LLMs, RAG search, and workflow automation into specialized vertical tools.',
        outcome: 'Reliable AI UX with usage metering, guardrails, and cost controls.',
      },
    ],
    resultsHeading: 'SaaS Product & Activation Metrics We Design For',
    trackedMetrics: [
      'Visitor-to-trial / signup conversion rate',
      'Time-to-first-value & onboarding activation rate',
      'API p95 latency & error-free webhook processing',
      'Trial-to-paid conversion & feature adoption',
    ],
    faqs: [
      {
        id: 'saas-faq-1',
        question: 'What tech stack do you use for SaaS development?',
        answer:
          'Our default modern SaaS stack is Next.js, React, TypeScript, Node.js, PostgreSQL (with Prisma or Drizzle), Redis/queues where needed, and Tailwind—chosen for developer velocity, strong typing, and easy hiring.',
      },
      {
        id: 'saas-faq-2',
        question: 'How long does it take to build a SaaS MVP?',
        answer:
          'A focused SaaS MVP with authentication, workspaces, core product workflow, and subscription billing typically takes 6–8 weeks from approved scope.',
      },
      {
        id: 'saas-faq-3',
        question: 'Can you integrate Razorpay and Stripe together for Indian & global customers?',
        answer:
          'Yes. We can support Razorpay for Indian INR/UPI subscriptions alongside Stripe for international USD/EUR cards inside one clean billing layer.',
      },
      {
        id: 'saas-faq-4',
        question: 'Do we own 100% of the source code and IP?',
        answer:
          'Yes. Everything is committed directly to your organization’s Git repository, and you retain full intellectual property ownership.',
      },
      {
        id: 'saas-faq-5',
        question: 'Can you also help us market and acquire users after launch?',
        answer:
          'Yes. Because Nexa combines software engineering with SEO, Google Ads, and conversion optimization, we help you acquire your first organic and paid SaaS customers smoothly.',
      },
    ],
    relatedServiceSlugs: [
      'ai-automation',
      'website-development',
      'mobile-app-development',
      'seo-services',
    ],
    relatedCitySlugs: [
      { label: 'Website Development in Noida', href: '/website-development-noida' },
      { label: 'Digital Marketing in Noida', href: '/digital-marketing-agency-noida' },
      { label: 'Digital Marketing in Delhi', href: '/digital-marketing-agency-delhi' },
      { label: 'Digital Marketing in Mumbai', href: '/digital-marketing-agency-mumbai' },
    ],
  },
];
