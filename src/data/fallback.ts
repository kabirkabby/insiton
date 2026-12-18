import type {
  FaqItem,
  JournalArticle,
  Project,
  ReviewItem,
  ServiceItem,
  SiteSettings,
  TeamMember,
  WebsiteShowcase,
} from "@/types/cms";

export const FALLBACK_PROJECTS: Project[] = [
  {
    _id: "project-rexruiters",
    slug: "rexruiters",
    clientName: "ReXruiters",
    industry: "HR Tech · Recruitment Technology",
    tagline:
      "AI-powered recruitment platform prioritising verified skills and job readiness over resumes.",
    summary:
      "Reimagining recruitment through an AI-powered platform that prioritises skills, capabilities, and job readiness over traditional resume-based hiring.",
    year: "2026",
    timeline: "0-to-1 brand & product",
    platform: "Web Application / SaaS",
    services: [
      "Brand Strategy & Rebranding",
      "Product Research & Planning",
      "Product Design (UI/UX) & Design Systems",
      "Mascot Design & Development",
      "Motion Design & Launch Video",
      "Investor Pitch Deck Design",
    ],
    visualTheme: "lilac",
    heroImageUrl: "/images/projects/rexruiters/cover.webp",
    keyOutcomes: [
      "End-to-end 0-to-1 brand rebranding, custom mascot system, and SaaS product architecture",
      "Skills-first AI evaluation flows built around verified capabilities and job readiness",
      "Complete go-to-market collateral spanning motion launch video and investor pitch deck",
    ],
    metrics: [],
    challengeTitle:
      "Replacing keyword-heavy resume screening with signal-rich skills evaluation.",
    challengeBody:
      "Hiring teams were buried under near-identical resumes that masked actual capability and job readiness, while ReXruiters needed a cohesive visual identity, flagship product UX, and investor-ready launch storytelling from the ground up.",
    approachTitle:
      "From foundational research and mascot-led branding to an AI-native SaaS system.",
    approachBody:
      "We partnered with ReXruiters across strategy, rebranding, product planning, and UI/UX, creating a scalable design system for skills-first hiring workflows alongside custom mascot design, motion launch video production, and investor pitch presentations.",
    deliverablesHighlight: [
      "Brand strategy, visual rebranding, custom mascot design & scalable component design system",
      "Product research, capability-matching UX flows & full-stack SaaS web application design",
      "Motion design launch video production & investor pitch deck design",
    ],
    galleryImages: [
      "/images/projects/rexruiters/slide-01.webp",
      "/images/projects/rexruiters/slide-02.webp",
      "/images/projects/rexruiters/slide-03.webp",
      "/images/projects/rexruiters/slide-04.webp",
      "/images/projects/rexruiters/slide-05.webp",
      "/images/projects/rexruiters/slide-06.webp",
      "/images/projects/rexruiters/slide-07.webp",
      "/images/projects/rexruiters/slide-08.webp",
      "/images/projects/rexruiters/slide-09.webp",
      "/images/projects/rexruiters/slide-10.webp",
      "/images/projects/rexruiters/slide-11.webp",
      "/images/projects/rexruiters/slide-12.webp",
      "/images/projects/rexruiters/slide-13.webp",
    ],
    galleryCaptions: [
      "01 · Brand Direction: Hiring today demands speed, clarity, and personality",
      "02 · Primary Wordmark: ReXruiters logo mark uniting bold geometry and forward motion",
      "03 · Logo Concept: Custom X mark symbolizing acceleration, search precision & talent intersection",
      "04 · Brand Color System: Off Red (#FF0015), Eerie Black (#202020), Tropical Indigo (#A695FF) & Yellow (#FFF70A)",
      "05 · Voice & Tone: Confident, expert, human & modern brand communication pillars",
      "06 · Meet Rex: Custom brand mascot bringing warmth and purpose to AI-driven hiring",
      "07 · Mascot Exploration: Iterative character concept directions & expression studies",
      "08 · 3D Mascot Turnaround: Full 360° character sheet, facial expressions & hoodie detailing",
      "09 · Two Paths & AI Companion: Candidate and recruiter workspaces guided by Rex AI",
      "10 · Curated Jobs & Skill Assessments: Role discovery & in-depth candidate evaluation breakdowns",
      "11 · AI Job Descriptions & Interview Management: Prompt-to-JD generation & unified interview scheduling",
      "12 · Recruiter Command Center: Active roles, AI match alerts, interview pipeline & Rex candidate recommendations",
      "13 · Complete Product Suite: Role onboarding, AI job creation, candidate discovery & interview scheduling",
    ],
    featuredOnHome: true,
    order: 0,
  },
  {
    _id: "project-aurex-privy-estate",
    slug: "aurex-privy-estate",
    clientName: "Aurex Privy Estate",
    industry: "Luxury Real Estate · PropTech",
    tagline:
      "Digital growth platform & custom CRM for a Gulf News–partnered Dubai luxury real estate advisory.",
    summary:
      "A RERA-licensed Dubai luxury real estate advisory brand and strategic partner with Gulf News, built to showcase premier waterfront and off-plan developments while converting private buyers, investors, and event attendees through a unified digital ecosystem.",
    year: "2026",
    timeline: "End-to-end build",
    platform: "WordPress · JetEngine · Custom CRM · Webhooks",
    services: [
      "Branding & Design System",
      "Product & UI/UX Design",
      "Luxury Web Platform",
      "Custom CRM & Automations",
      "Event Funnels & SEO",
    ],
    visualTheme: "charcoal",
    liveUrl: "https://aurexprivy.com/",
    heroImageUrl: "/images/projects/aurex-privy-estate/cover.webp",
    keyOutcomes: [
      "Editorial luxury web platform with dynamic JetEngine property filtering & buying flows",
      "Custom CRM centralizing 1,023+ target companies, 6 live inbound webhooks & email automation",
      "SheOwns | The Property Show 2026 visitor & exhibitor registration funnels with Gulf News",
    ],
    metrics: [
      { value: "1,023", label: "Companies tracked in custom CRM" },
      { value: "6", label: "Live webhook & autoresponder pipelines" },
      { value: "11.85%", label: "Cold outreach campaign reply rate" },
    ],
    challengeTitle:
      "Turning luxury real estate demand and flagship events into one measurable pipeline.",
    challengeBody:
      "As a RERA-licensed Dubai advisory partnering with Gulf News on SheOwns | The Property Show, Aurex Privy Estate needed more than a brochure site. They needed an editorial digital presence worthy of AED 18M+ waterfront residences alongside structured off-plan property filtering, event registration funnels, and a single CRM to capture, route, and nurture every buyer, investor, and sponsor inquiry.",
    approachTitle:
      "Editorial luxury on the surface, automated CRM & webhook infrastructure underneath.",
    approachBody:
      "We crafted their brand digitalization and engineered a high-contrast WordPress, Elementor, and JetEngine platform with dynamic community and developer filtering, callback and brochure capture, and Rank Math SEO. Everything connects via custom webhooks and Google Apps Script into a bespoke CRM powering multi-table lead capture, outreach across 1,023+ organizations, and automated email sequences.",
    deliverablesHighlight: [
      "Brand digitalization, luxury editorial UI/UX & dynamic property buying system (WordPress, Elementor, JetEngine, Astra)",
      "Custom CRM with 6 live inbound webhook forms, instant autoresponders, company directory & automated email campaigns",
      "SheOwns | The Property Show 2026 visitor & exhibitor funnels plus Rank Math SEO, Meta Pixel & Google Analytics",
    ],
    galleryImages: [
      "/images/projects/aurex-privy-estate/slide-01.webp",
      "/images/projects/aurex-privy-estate/slide-02.webp",
      "/images/projects/aurex-privy-estate/slide-03.webp",
      "/images/projects/aurex-privy-estate/slide-04.webp",
      "/images/projects/aurex-privy-estate/slide-05.webp",
      "/images/projects/aurex-privy-estate/slide-06.webp",
      "/images/projects/aurex-privy-estate/slide-07.webp",
    ],
    galleryCaptions: [
      "01 · Editorial luxury homepage co-branded with Gulf News & inline property search",
      "02 · Curated Dubai & Abu Dhabi properties with dynamic JetEngine community, developer & price filtering",
      "03 · SheOwns | The Property Show 2026: dedicated visitor & exhibitor registration funnel",
      "04 · Premier Dubai developer network (Emaar, Nakheel, Meraas, Aldar, Dubai Properties, LEOS)",
      "05 · Custom CRM: 6 live inbound webhook pipelines & instant autoresponders (/call, /meta, /brochure, /consultation, /developers, RSVP)",
      "06 · Custom CRM: Unified leads & 1,023+ companies directory tracking developer & sponsor outreach",
      "07 · Custom CRM: Automated email campaign manager with live delivery & reply analytics (11.85% reply rate)",
    ],
    featuredOnHome: true,
    order: 1,
  },
  {
    _id: "project-keyston",
    slug: "keyston",
    clientName: "Keyston",
    industry: "PropTech · Real Estate SaaS",
    tagline:
      "Real Estate Operating System for Dubai developers and brokerages.",
    summary:
      "Keyston is an all-in-one PropTech SaaS platform built for Dubai property developers and real estate sales teams, bringing project inventory, multi-channel outreach, automated lead routing, client proposals, and bilingual RERA compliance into one fast, unified workspace.",
    year: "2026",
    timeline: "End-to-end build",
    platform: "Web Application (Responsive SaaS)",
    services: [
      "Product Strategy & UX Architecture",
      "Product Design (UI/UX)",
      "Design System & Component Library",
      "Full-Stack Web Engineering",
      "API & Webhook Integrations",
    ],
    visualTheme: "blue",
    heroImageUrl: "/images/projects/keyston/cover.webp",
    keyOutcomes: [
      "Live Dubai project inventory, payment plans, brochures & below-market distress deal catalog",
      "Instant lead routing from Bayut, Property Finder, Meta Ads & QR forms with Hot/Warm/Pool scoring",
      "1-click tracked branded proposals, omnichannel inbox & bilingual EN/AR RERA digital signing",
    ],
    metrics: [],
    challengeTitle:
      "Developers and sales teams juggled 6–8 disconnected tools across inventory, follow-ups, and RERA compliance.",
    challengeBody:
      "Real estate sales teams and developers typically juggle 6 to 8 disconnected tools: spreadsheets for unit availability, scattered PDFs for brochures, separate email and WhatsApp tools for follow-ups, manual portal lead entry, and slow back-and-forth for RERA forms. Leads slip through the cracks, response times lag, and managers lack real-time visibility into pipeline performance.",
    approachTitle:
      "Connecting the entire property sales lifecycle into one fast revenue engine.",
    approachBody:
      "We designed and engineered Keyston from the ground up to unify the full property sales lifecycle. The platform combines a live off-plan & distress inventory catalog, automatic lead capture and Hot/Warm/Pool routing from Bayut, Property Finder, Meta Ads, and QR forms, 1-click tracked branded proposals with instant open alerts, multi-channel outreach across WhatsApp, Email, LinkedIn, and Calls, auto-filled bilingual EN/AR RERA Forms A/B/F with secure e-signing, and an executive AED pipeline & agent leaderboard dashboard.",
    deliverablesHighlight: [
      "Live Inventory & Distress Catalog: off-plan developer projects, floor-by-floor availability, payment plans & brochure vault",
      "Instant Lead Capture & 1-Click Proposals: Bayut, Property Finder, Meta Ads & QR webhook routing with live view alerts",
      "Multi-Channel Outreach, EN/AR RERA Forms A/B/F E-Signing & Executive AED Commission Dashboard",
    ],
    galleryImages: [
      "/images/projects/keyston/slide-01.webp",
      "/images/projects/keyston/slide-02.webp",
      "/images/projects/keyston/slide-03.webp",
      "/images/projects/keyston/slide-04.webp",
      "/images/projects/keyston/slide-05.webp",
      "/images/projects/keyston/slide-06.webp",
      "/images/projects/keyston/slide-07.webp",
      "/images/projects/keyston/slide-08.webp",
    ],
    galleryCaptions: [
      "01 · Brand Mark & Product Identity: Keyston emblem & desktop product system",
      "02 · Core Platform Ecosystem: Smart Lead Routing, QR & Dynamic Forms, Multi-Channel Outreach, Portal Webhooks & 1-Click Branded Proposals",
      "03 · Executive Dashboard: AED pipeline metrics, est. commissions, today's viewing calendar & real-time lead notifications",
      "04 · Deals & Lead Routing: Hot/Warm/Pool temperature scoring, claimable lead pool & round-robin distribution",
      "05 · Dubai Projects & Unit Inventory: Developer catalog (Emaar, DAMAC, Nakheel, Sobha), payment plans & handover tracking",
      "06 · 1-Click Branded Proposals: Shareable waterfront offer decks with live client open rate & WhatsApp delivery",
      "07 · RERA & UAE Document Templates: Bilingual EN/AR RERA Forms A, B, F, Ejari & MOUs with built-in client e-signing",
      "08 · Workspace Sign-In & AI Reply Inbox: Unified LinkedIn, Email & WhatsApp classification with instant reply drafting",
    ],
    featuredOnHome: true,
    order: 2,
  },
  {
    _id: "project-nextgen-healthtech-academy",
    slug: "nextgen-healthtech-academy",
    clientName: "NextGen HealthTech Academy",
    industry: "Healthcare EduTech",
    tagline:
      "Digital-first healthcare education ecosystem bridging academic learning and industry employability.",
    summary:
      "Building a digital-first healthcare education and workforce readiness platform that bridges the gap between academic learning and industry employability.",
    year: "2026",
    timeline: "Full ecosystem build",
    platform: "Web · LMS · CRM & Operations",
    services: [
      "Website Design & Development",
      "UI/UX Design",
      "LMS Implementation",
      "CRM Integration",
      "Lead Management Systems",
      "Business Process & Workflow Systems",
    ],
    visualTheme: "emerald",
    liveUrl: "https://nextgenhealthtechacademy.com/",
    heroImageUrl: "/images/projects/nextgen-healthtech-academy/cover.webp",
    keyOutcomes: [
      "Winner at ELEVATE SHAKTI 2026, supported through the Atal Incubation Centre and backed by the Government of India and NITI Aayog",
      "Recognised through ELEVATE SHAKTI 2026, a Government of Karnataka innovation initiative",
      "Official sponsor of the Bengaluru AI Skill Summit, powered by a unified website, LMS, CRM & lead operations stack",
    ],
    metrics: [],
    challengeTitle:
      "Uniting healthcare learner journeys, institutional enrollments, and backend operations.",
    challengeBody:
      "NextGen HealthTech Academy needed a credible digital-first academy experience capable of converting students and academic partners on the front end while seamlessly coordinating LMS coursework, admissions leads, CRM records, and internal operations behind the scenes.",
    approachTitle:
      "Connected academy storefront, LMS learning workflows, and CRM automation backed by national recognition.",
    approachBody:
      "We designed and engineered their complete web ecosystem, combining conversion-focused UX and responsive marketing pages with LMS implementation, integrated CRM and lead management pipelines, and streamlined business process workflows built to scale. Alongside this launch, NextGen became a sponsor of the Bengaluru AI Skill Summit and earned recognition as a winner at ELEVATE SHAKTI 2026 (a Government of Karnataka initiative) with support through the Atal Incubation Centre backed by the Government of India and NITI Aayog.",
    deliverablesHighlight: [
      "Responsive academy website design, UI/UX architecture & full-stack web engineering",
      "LMS implementation tailored for healthcare workforce readiness and student cohorts",
      "End-to-end CRM integration, automated lead management & internal workflow systems supporting growth across ELEVATE SHAKTI 2026 (Govt. of Karnataka & Atal Incubation Centre / NITI Aayog) and Bengaluru AI Skill Summit sponsorship",
    ],
    galleryImages: [
      "/images/projects/nextgen-healthtech-academy/slide-01.webp",
      "/images/projects/nextgen-healthtech-academy/slide-02.webp",
    ],
    galleryCaptions: [
      "01 · LMS Executive Dashboard: Live courses, student enrollment trends, revenue analytics & top instructors",
      "02 · LMS Course Management: Healthcare certification catalog (CareerReady 360°, AI for Healthcare Professionals) with AI course authoring",
    ],
    featuredOnHome: true,
    order: 3,
  },
  {
    _id: "project-and-investments",
    slug: "and-investments",
    clientName: "AND Investments",
    industry: "Wealth Management & Advisory",
    tagline:
      "Distinctive brand identity and digital advisory platform built around personalised wealth management.",
    summary:
      "A boutique wealth management and financial advisory firm built around a simple belief: wealth should be as individual as the people who create it. We partnered with AND Investments from the ground up on brand strategy, logo design, visual guidelines, collateral, and a fully developed website.",
    year: "2025",
    timeline: "Brand & web build",
    platform: "Brand & Responsive Web",
    services: [
      "Brand Strategy & Positioning",
      "Brand Identity & Logo Design",
      "Visual Identity & Guidelines",
      "Brand Collateral & Assets",
      "Marketing Website & Calculators",
    ],
    visualTheme: "charcoal",
    liveUrl: "https://www.andinvestments.in/",
    heroImageUrl: "/images/projects/and-investments/cover.webp",
    keyOutcomes: [
      "End-to-end brand strategy, geometric logo mark, and visual identity guidelines",
      "Bespoke brand pattern language and cohesive executive collateral suite",
      "Responsive advisory website engineered with interactive financial calculators",
    ],
    metrics: [],
    challengeTitle:
      "Translating personal, disciplined wealth stewardship into a modern institutional brand.",
    challengeBody:
      "AND Investments helps individuals, families, and business owners navigate long-term wealth creation and legacy planning. They needed a ground-up identity and digital platform that communicated credibility and sophistication without feeling cold or transactional.",
    approachTitle:
      "A cohesive brand foundation paired with practical interactive planning tools.",
    approachBody:
      "We crafted their positioning, bespoke monogram, brand pattern language, and comprehensive identity guidelines, then translated the system into executive collateral and a fast, responsive marketing website featuring interactive financial calculators.",
    deliverablesHighlight: [
      "Brand strategy, positioning, logo design, pattern language & brand guidelines",
      "Executive stationery, presentations & unified brand collateral assets",
      "Full responsive website development with custom interactive financial calculators",
    ],
    galleryImages: [
      "/images/projects/and-investments/slide-01.webp",
      "/images/projects/and-investments/slide-02.webp",
      "/images/projects/and-investments/slide-03.webp",
      "/images/projects/and-investments/slide-04.webp",
      "/images/projects/and-investments/slide-05.webp",
      "/images/projects/and-investments/slide-06.webp",
    ],
    galleryCaptions: [
      "01 · Brand Identity Hero: Gold interlocking AND wordmark & striding leopard emblem over architectural slate",
      "02 · Brand Philosophy: Advice-first wealth management positioning & sculptural leopard line art",
      "03 · Logo Marks: Circular institutional seal & primary horizontal wordmark lockup",
      "04 · Logo Construction: Geometric grid architecture balancing interlocking serif typography and leopard form",
      "05 · Out-of-Home & Digital: Wealth, Guided by Purpose campaign billboard & mobile advisory experience",
      "06 · Executive Collateral: Bespoke letterhead, business cards & navy brand folder",
    ],
    featuredOnHome: false,
    order: 4,
  },
  {
    _id: "project-kreative-konnections",
    slug: "kreative-konnections",
    clientName: "Kreative Konnections",
    industry: "Expat Services",
    tagline: "B2B relocation and business advisory brand & web identity for UAE expats.",
    summary:
      "Kreative Konnections helps expatriates and international founders establish businesses and settle smoothly in the UAE. We led their full rebrand, designing a new geometric mark, brand guidelines, corporate stationery, and responsive website.",
    year: "2023",
    timeline: "6 weeks",
    platform: "Brand & Web",
    services: ["Brand identity", "Logo & guidelines", "Brand assets", "Website redesign"],
    visualTheme: "charcoal",
    heroImageUrl: "/images/projects/kreative-konnections/cover.jpg",
    keyOutcomes: [
      "New geometric K mark and modular brand guidelines",
      "Complete corporate stationery and business proposal templates",
      "Responsive desktop and mobile website redesign",
    ],
    metrics: [],
    challengeTitle: "Standing out in a crowded UAE corporate advisory market.",
    challengeBody:
      "Kreative Konnections needed a cohesive, executive-grade identity that communicated trust to international founders relocating to Dubai, replacing fragmented touchpoints across proposals, stationery, and web.",
    approachTitle: "A cohesive geometric identity built for both print and web.",
    approachBody:
      "We built a distinctive layered K mark and crimson-neutral visual system documented in a full brand manual, then extended it seamlessly across business proposals, letterheads, mobile UI, and their redesigned corporate website.",
    deliverablesHighlight: [
      "Logo mark, grid specifications, and 23-page brand guidelines",
      "Business proposals, letterheads, and executive stationery suite",
      "Responsive desktop and mobile website UI/UX redesign",
    ],
    galleryImages: [
      "/images/projects/kreative-konnections/slide-01.webp",
      "/images/projects/kreative-konnections/slide-02.webp",
      "/images/projects/kreative-konnections/slide-03.webp",
      "/images/projects/kreative-konnections/slide-04.webp",
      "/images/projects/kreative-konnections/slide-05.webp",
      "/images/projects/kreative-konnections/slide-06.webp",
      "/images/projects/kreative-konnections/slide-07.webp",
      "/images/projects/kreative-konnections/slide-08.webp",
      "/images/projects/kreative-konnections/slide-09.webp",
      "/images/projects/kreative-konnections/slide-10.webp",
      "/images/projects/kreative-konnections/slide-11.webp",
      "/images/projects/kreative-konnections/slide-12.webp",
      "/images/projects/kreative-konnections/slide-13.webp",
      "/images/projects/kreative-konnections/slide-14.webp",
      "/images/projects/kreative-konnections/slide-15.webp",
      "/images/projects/kreative-konnections/slide-16.webp",
      "/images/projects/kreative-konnections/slide-17.webp",
      "/images/projects/kreative-konnections/slide-18.webp",
    ],
    featuredOnHome: false,
    order: 5,
  },
  {
    _id: "project-norbu-homes",
    slug: "norbu-homes",
    clientName: "Norbu Homes",
    industry: "Hospitality",
    tagline: "Holiday homes in Dubai designed to feel like your own.",
    summary:
      "Norbu Homes leases, furnishes, and manages curated vacation homestays across Dubai. We designed their complete brand identity, including architectural monogram, visual language, print & guest collateral, and website.",
    year: "2022",
    timeline: "6 weeks",
    platform: "Brand & Web",
    services: ["Brand identity", "Logo design", "Brand assets", "Website"],
    visualTheme: "charcoal",
    liveUrl: "https://norbuhomes.com/",
    heroImageUrl: "/images/projects/norbu-homes/cover.jpg",
    keyOutcomes: [
      "Architectural NH monogram and clean minimal brand identity",
      "Company profile, welcome booklets, and property stationery suite",
      "Custom Dubai skyline illustrations and holiday-home website",
    ],
    metrics: [],
    challengeTitle: "Blending five-star Dubai hospitality with the warmth of home.",
    challengeBody:
      "Norbu Homes manages end-to-end furnishing, housekeeping, and guest stays for Dubai property owners and travelers. They needed a minimal, trustworthy brand that felt refined enough for luxury residences without feeling cold or corporate.",
    approachTitle: "An architectural NH monogram and cohesive royal-indigo system.",
    approachBody:
      "We fused the letters 'n' and 'H' into a clean geometric roofline monogram, paired it with custom Dubai skyline line art and a calm deep-indigo palette, and rolled the identity across company profiles, welcome booklets, stationery, and norbuhomes.com.",
    deliverablesHighlight: [
      "Architectural NH monogram, wordmark, and logo grid system",
      "Company profile, welcome booklets, envelopes, and executive stationery",
      "Custom Dubai skyline illustrations and responsive holiday-home website",
    ],
    galleryImages: [
      "/images/projects/norbu-homes/slide-01.webp",
      "/images/projects/norbu-homes/slide-02.webp",
      "/images/projects/norbu-homes/slide-03.webp",
      "/images/projects/norbu-homes/slide-04.webp",
      "/images/projects/norbu-homes/slide-05.webp",
      "/images/projects/norbu-homes/slide-06.webp",
      "/images/projects/norbu-homes/slide-07.webp",
      "/images/projects/norbu-homes/slide-08.webp",
      "/images/projects/norbu-homes/slide-09.webp",
      "/images/projects/norbu-homes/slide-10.webp",
      "/images/projects/norbu-homes/slide-11.webp",
      "/images/projects/norbu-homes/slide-12.webp",
      "/images/projects/norbu-homes/slide-13.webp",
    ],
    featuredOnHome: false,
    order: 6,
  },
  {
    _id: "project-loomline",
    slug: "loomline",
    clientName: "LoomLine",
    industry: "Fashion & D2C Operations",
    tagline:
      "Apparel brand operating system built to run garment sourcing, SKU catalogs, and smart inventory in one workspace.",
    summary:
      "An end-to-end clothing brand command center built for emerging fashion founders to manage garment sourcing, product development, inventory forecasting, and team execution from day one to launch.",
    year: "2026",
    timeline: "End-to-end build",
    platform: "Web & Mobile · Next.js · TypeScript · Supabase",
    services: [
      "Product Design",
      "UI/UX & Design Systems",
      "Full-Stack Web Development",
      "Database & Cloud Architecture",
    ],
    visualTheme: "amber",
    heroImageUrl: "/images/projects/loomline/cover.webp",
    keyOutcomes: [
      "Unified sourcing-to-production pipeline for factories & trim suppliers with custom stages, MOQ/costing specs & multi-channel conversation logs",
      "Smart inventory & reorder engine calculating factory-MOQ-aware purchase orders from size-level stock and 7-day order velocity",
      "Bento editorial workspace with split-screen SKU inspectors, mobile bottom nav, real-time Supabase persistence & Phase 2 Shopify sync readiness",
    ],
    metrics: [],
    challengeTitle:
      "Emerging apparel founders were running launches across scattered spreadsheets and WhatsApp threads.",
    challengeBody:
      "Tracking garment factories, fabric mills, MOQ pricing tiers, sample revisions, size-level inventory, and launch tasks across disconnected sheets meant critical follow-ups slipped and bestsellers stocked out weeks before factory lead times could recover.",
    approachTitle:
      "A calm, bento-inspired brand operating system backed by Next.js and Supabase.",
    approachBody:
      "We designed and engineered a unified desktop-and-mobile workspace connecting seasonal collection SKUs, 6-stage manufacturer & supplier pipelines, automated follow-up reminders, MOQ-aware reorder intelligence, and launch calendars, complete with Shopify CSV/webhook readiness for Phase 2 scaling.",
    deliverablesHighlight: [
      "Unified Manufacturer & Material Supplier CRM with 6 custom stages, FOB/MOQ tracking, multi-channel conversation logs & follow-up reminders",
      "Collections & SKU Catalog with split-screen specs, COGS/retail/margin tracking, and automated size-matrix Smart Reorder Engine",
      "Bento Command Center, Kanban Brand Tasks, unified Launch Calendar, Team workspace & Next.js + Supabase cloud architecture",
    ],
    galleryImages: [
      "/images/projects/loomline/slide-01.webp",
      "/images/projects/loomline/slide-02.webp",
      "/images/projects/loomline/slide-03.webp",
      "/images/projects/loomline/slide-04.webp",
      "/images/projects/loomline/slide-05.webp",
    ],
    galleryCaptions: [
      "01 · Brand Command Center: Smart reorder alerts, launch to-dos, overdue follow-up reminders & team pulse",
      "02 · Collections & Product SKUs: Pastel seasonal drop cards with split-screen COGS, retail & gross margin inspector",
      "03 · Manufacturers & Factories: 6-stage sourcing pipeline, FOB/MOQ lead-time tracking & multi-channel conversation logs",
      "04 · Inventory & Smart Reorder Engine: Size-level stock matrix & factory-MOQ-aware purchase order recommendations",
      "05 · Brand Tasks: Team execution board for sampling reviews, factory deposits, lookbook shoots & launch operations",
    ],
    featuredOnHome: false,
    order: 7,
  },
  {
    _id: "project-filmylog",
    slug: "filmylog",
    clientName: "Filmylog",
    industry: "Entertainment · Film & Talent",
    tagline:
      "End-to-end mobile networking and talent discovery ecosystem for filmmakers, artists, and production houses.",
    summary:
      "A professional networking and talent discovery platform built for the creative industry, bringing artists, filmmakers, production houses, and recruiters together through searchable professional profiles, portfolios, and industry-specific connections.",
    year: "2025",
    timeline: "Mobile UX & design system",
    platform: "Mobile Application (iOS & Android)",
    services: [
      "Product Strategy & UX Research",
      "Information Architecture & Flows",
      "UI/UX Design & Design Systems",
      "Interactive Prototyping",
      "Developer Handoff",
    ],
    visualTheme: "purple",
    heroImageUrl: "/images/projects/filmylog/cover.webp",
    keyOutcomes: [
      "Structured mobile UX ecosystem connecting film artists, production houses, and casting recruiters",
      "Research-backed information architecture, user personas, and journey mapping across discovery and hiring",
      "High-fidelity iOS & Android design system with interactive prototypes and clean developer handoff",
    ],
    metrics: [],
    challengeTitle:
      "Bringing structure to creative talent discovery across a fragmented entertainment industry.",
    challengeBody:
      "Artists, crew specialists, production houses, and recruiters relied on scattered word-of-mouth referrals and unsearchable social feeds, making it difficult to evaluate verified film credits, showreels, and crew availability on mobile.",
    approachTitle:
      "Research-led mobile architecture built for fast portfolio discovery and casting workflows.",
    approachBody:
      "We conducted user research, surveys, persona modeling, and journey mapping before structuring the full information architecture and user flows, delivering wireframes, a scalable mobile design system, interactive prototypes, and production-ready developer handoff specs for iOS and Android.",
    deliverablesHighlight: [
      "UX research, surveys, personas, journey maps & complete mobile information architecture",
      "End-to-end iOS & Android UI/UX design system, wireframes & searchable talent portfolio flows",
      "High-fidelity interactive prototypes & engineering handoff specifications",
    ],
    galleryImages: [
      "/images/projects/filmylog/slide-01.webp",
      "/images/projects/filmylog/slide-02.webp",
      "/images/projects/filmylog/slide-03.webp",
      "/images/projects/filmylog/slide-04.webp",
    ],
    galleryCaptions: [
      "01 · Mobile Onboarding: Brand storytelling screens welcoming directors, crew, and recruiters onto Filmylog",
      "02 · Core Mobile Experience: Community Floor feed, verified filmmaker profile & searchable Your Circle networking",
      "03 · Information Architecture & User Flows: Complete mobile flow map spanning onboarding, profile setup, feed, search, jobs & messages",
      "04 · Filmylog Design System: Primary purple & gold color palette, Geist & Urbanist typography, interactive controls & post card components",
    ],
    featuredOnHome: false,
    order: 8,
  },
];

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    _id: "service-product-design",
    slug: "product-design",
    title: "Product design",
    shortSummary:
      "Research, UX architecture, design systems, and weekly tested prototypes for complex web and mobile products.",
    iconName: "layout",
    deliverables: "Research synthesis, flows, clickable prototypes, Figma systems",
    timeline: "4 to 12 weeks",
    startingPrice: "Sprint or retainer",
    overviewBody:
      "Every engagement starts with understanding the real workflow and user friction. We map complex journeys, validate concepts with weekly clickable prototypes, and establish clean design systems that scale effortlessly into production.",
    includedItems: [
      "Discovery research, user interviews, and analytics diagnostics",
      "Weekly clickable prototypes validated before engineering starts",
      "Responsive web, iOS, and Android interface systems",
      "Semantic light & dark tokens synced to code naming",
      "Edge cases, empty states, permissions, and error recovery",
      "Full ownership of every Figma file and specification",
    ],
    goodFitItems: [
      "You are launching a 0-to-1 product or untangling a legacy core app",
      "You want engineering squads building from validated flows, not guesswork",
      "You need senior product thinkers working directly in your cadence",
    ],
    relatedProjectSlugs: ["rexruiters", "keyston"],
    order: 1,
  },
  {
    _id: "service-product-development",
    slug: "product-development",
    title: "Product development",
    shortSummary:
      "Full-stack web, mobile, and backend engineering built for speed, reliability, and clean scale.",
    iconName: "code",
    deliverables: "Production web & mobile apps, cloud APIs, CI/CD, tests",
    timeline: "6 to 16 weeks",
    startingPrice: "End-to-end build",
    overviewBody:
      "We don't stop at Figma handoff. Our product engineers build modern, high-throughput web applications, concurrent backend services and APIs, and native mobile experiences, shipping clean, maintainable repositories you own completely.",
    includedItems: [
      "Production web applications built for speed, SEO, and resilience",
      "High-throughput backend services, cloud infrastructure, and REST/gRPC APIs",
      "Native iOS and cross-platform mobile applications",
      "Relational & time-series data modeling, caching, and auth",
      "Automated test suites, observability, and zero-downtime deployment",
    ],
    goodFitItems: [
      "You want one cohesive team to design, architect, and ship the entire product",
      "Performance, reliability, and clean system boundaries matter from day one",
      "You prefer direct GitHub PR velocity over fragmented agency handoffs",
    ],
    relatedProjectSlugs: ["aurex-privy-estate", "keyston"],
    order: 2,
  },
  {
    _id: "service-ai-automation",
    slug: "ai-automation",
    title: "Private AI & local automations",
    shortSummary:
      "In-house AI agents, workflow automations, and internal tools deployed locally on your own servers for complete data privacy.",
    iconName: "cpu",
    deliverables: "On-prem AI workflows, internal tools, private model hosting",
    timeline: "4 to 10 weeks",
    startingPrice: "Private deployment",
    overviewBody:
      "Your sensitive company records, customer data, and proprietary IP should not have to leave your infrastructure to benefit from AI. We design and engineer custom AI automations and in-house operational tools that run directly on your local servers or private VPC, giving your business speed and automation with zero third-party model lock-in or external data leakage.",
    includedItems: [
      "Local & private-server deployment of open-weights LLMs, RAG search, and document pipelines",
      "Custom internal tools built for support, ops, sales, finance, and reporting",
      "Event-driven workflow automations wired into your existing CRM, ERP, and databases",
      "Strict role-based access control, audit logging, and zero external telemetry",
      "Model evaluation, latency tuning, and clean developer handoff documentation",
    ],
    goodFitItems: [
      "You want AI automation without sending sensitive customer or legal data to third-party APIs",
      "Your team relies on repetitive manual triage across sheets, PDFs, emails, and internal DBs",
      "Full data residency, security, and infrastructure ownership matter to your leadership",
    ],
    relatedProjectSlugs: ["aurex-privy-estate", "loomline"],
    order: 3,
  },
  {
    _id: "service-data-analytics",
    slug: "data-analytics",
    title: "Data analytics & reporting",
    shortSummary:
      "Full-fledged product, funnel, and business data analysis turning raw telemetry into clear executive performance reports.",
    iconName: "bar-chart",
    deliverables: "Executive reports, BI dashboards, funnel & cohort diagnostics",
    timeline: "2 to 8 weeks",
    startingPrice: "Audit or ongoing",
    overviewBody:
      "Led by our Chief Analyser, we turn fragmented product telemetry, revenue logs, marketing funnels, and operational spreadsheets into decision-ready intelligence. Whether you need a deep-dive diagnostic report on how your product is performing or an automated reporting layer your leadership checks every Monday, we bring clarity to the numbers.",
    includedItems: [
      "Comprehensive product, funnel, retention, cohort, and unit-economics analysis",
      "Clear executive performance reports highlighting bottlenecks, drop-offs, and growth levers",
      "Clean event taxonomy, telemetry instrumentation, and single-source-of-truth warehouses",
      "Custom KPI dashboards built for founders, product managers, and operations teams",
      "Marketing attribution, conversion experiments, and automated weekly reporting pipelines",
    ],
    goodFitItems: [
      "You have data scattered across analytics, databases, and ad accounts without clear answers",
      "You want structured, actionable performance reports on how your product is actually performing",
      "You are preparing for scale, board reviews, or product optimization driven by evidence",
    ],
    relatedProjectSlugs: ["aurex-privy-estate", "keyston"],
    order: 4,
  },
  {
    _id: "service-dpdp-compliance",
    slug: "dpdp-compliance",
    title: "DPDP Act compliance",
    shortSummary:
      "Chief Legal Officer + engineering advisory to audit data flows and make your product compliant with India's DPDP Act.",
    iconName: "shield",
    deliverables: "DPDPA gap audit, consent UX flows, notices, legal & tech roadmap",
    timeline: "3 to 6 weeks",
    startingPrice: "Legal + engineering",
    overviewBody:
      "Complying with India's Digital Personal Data Protection Act (DPDPA) requires more than copying a generic privacy policy. With a dedicated Chief Legal Officer working alongside our product engineers, we audit every personal data touchpoint across your apps, APIs, and vendors, then ship compliant consent notices, preference centers, grievance workflows, and technical safeguards directly into your product.",
    includedItems: [
      "End-to-end DPDP Act gap assessment across web, mobile apps, databases, and third-party processors",
      "Clear itemized consent notices, purpose limitation mapping, and multi-language readiness",
      "Consent withdrawal, data access, correction, and erasure workflows designed into your UI",
      "Breach notification SOPs, retention policies, and vendor DPA review led by our CLO",
      "Practical engineering implementation tickets covering encryption, logging, and minimal collection",
    ],
    goodFitItems: [
      "You handle Indian users' personal data and want unambiguous DPDP Act compliance",
      "You want legal counsel and product engineers translating law into working UI and backend flows together",
      "Enterprise buyers or regulators are asking for proof of data protection governance",
    ],
    relatedProjectSlugs: ["nextgen-healthtech-academy", "and-investments"],
    order: 5,
  },
  {
    _id: "service-system-architecture",
    slug: "system-architecture",
    title: "System design & automations",
    shortSummary:
      "Complex distributed architectures, third-party integrations, internal tooling, and workflow automations.",
    iconName: "layers",
    deliverables: "Architecture specs, event pipelines, integrations, automations",
    timeline: "4 to 10 weeks",
    startingPrice: "Scoped build",
    overviewBody:
      "When off-the-shelf glue breaks down, we design resilient backend topologies, webhook pipelines, and custom automations that connect your product, CRM, billing, and operational data without manual intervention.",
    includedItems: [
      "End-to-end system design & bottleneck diagnostics",
      "Asynchronous queues, webhooks, and fault-tolerant background workers",
      "Custom internal ops consoles and admin workflows",
      "Multi-system data sync and automated reporting pipelines",
      "Load testing, rate-limiting, and security hardening",
    ],
    goodFitItems: [
      "Your team is bottlenecked by brittle manual operations or slow APIs",
      "You need complex multi-tenant or high-concurrency backend architecture",
      "You are scaling beyond early MVP shortcuts into enterprise reliability",
    ],
    relatedProjectSlugs: ["aurex-privy-estate", "nextgen-healthtech-academy"],
    order: 6,
  },
  {
    _id: "service-brand-and-website",
    slug: "brand-and-website",
    title: "Brand & website",
    shortSummary:
      "Visual identity, editorial typography, custom product storytelling, and CMS-powered marketing websites.",
    iconName: "globe",
    deliverables: "Identity system, custom UI visuals, CMS-powered marketing website",
    timeline: "4 to 8 weeks",
    startingPrice: "Project-based",
    overviewBody:
      "Your website and visual identity shape first-impression trust before a prospect ever opens your app. We craft authoritative brand systems and fast CMS-powered marketing sites your team can update effortlessly.",
    includedItems: [
      "Brand identity, wordmark, typography, and color token system",
      "Positioning structure and high-clarity product copy hierarchy",
      "Custom interactive product UI showcases and motion choreography",
      "Sanity CMS integration for case studies, pages, and journal",
      "Core Web Vitals, accessibility, and technical SEO optimization",
    ],
    goodFitItems: [
      "Your product has outgrown an early template brand or website",
      "Prospects struggle to understand what you build within 5 seconds",
      "You want marketing pages that convert enterprise and startup buyers alike",
    ],
    relatedProjectSlugs: ["nextgen-healthtech-academy", "and-investments"],
    order: 7,
  },
  {
    _id: "service-launch-assets",
    slug: "launch-assets",
    title: "Pitch decks & launch videos",
    shortSummary:
      "Investor pitch decks, executive brand presentations, and crisp product launch videos built to go to market.",
    iconName: "sparkles",
    deliverables: "Pitch deck, brand presentation, scripted launch video",
    timeline: "2 to 4 weeks",
    startingPrice: "Launch package",
    overviewBody:
      "Shipping the product is half the launch. We pair directly with founders to distill your story into sharp investor pitch decks, enterprise sales presentations, and high-craft product launch videos that make people pay attention on day one.",
    includedItems: [
      "Narrative structuring and copy refinement for seed to Series B decks",
      "Custom diagrams, product visuals, and editable Figma/Keynote slides",
      "60–90s scripted product launch & social teaser videos",
      "Enterprise sales presentation templates for your GTM team",
      "Social launch graphics and Product Hunt / press kit assets",
    ],
    goodFitItems: [
      "You are gearing up for a fundraising round or major product launch",
      "You want launch videos and decks that match the craft of your software",
      "You prefer one team handling product, brand, and launch collateral together",
    ],
    relatedProjectSlugs: ["rexruiters", "aurex-privy-estate"],
    order: 8,
  },
];

export const FALLBACK_JOURNAL: JournalArticle[] = [
  {
    _id: "journal-400-interviews",
    slug: "what-we-learned-from-400-customer-interviews",
    title: "What we learned from 400 customer interviews across 18 SaaS products",
    category: "Research",
    publishedDate: "2026-10-18",
    readTime: "7 min read",
    excerpt:
      "Patterns from eight years of moderated discovery calls: why users rarely want the feature they ask for first, and how five-minute context setting transforms product decisions.",
    authorName: "Marc Vidal",
    authorRole: "Founding Partner",
    coverTheme: "terracotta",
    featured: true,
    bodySections: [
      {
        heading: "Stop asking customers what they want built",
        paragraphs: [
          "Across more than 400 interviews for logistics, fintech, and healthcare software teams, the single biggest mistake founders make is asking users to design the solution. When someone asks for 'a CSV export button,' they are usually telling you that your reporting view doesn't answer the question they need to bring to Monday's meeting.",
          "Instead of logging feature requests verbatim, we ask participants to share their screen and walk through the last time they completed the task in the wild, spreadsheets, sticky notes, and Slack pings included.",
        ],
      },
      {
        heading: "Watch the workarounds, not the wishlists",
        paragraphs: [
          "Every mature SaaS category has shadow workflows living beside the product. At Halyard, dispatchers had invented a color-coded emoji convention in WhatsApp because the dashboard couldn't distinguish a five-minute traffic delay from a missed dock slot.",
          "Fixing the underlying signal cut inbound broker phone calls by a third within six weeks of launch, something no feature survey would have uncovered cleanly.",
        ],
      },
      {
        heading: "Synthesize within 24 hours while memory is warm",
        paragraphs: [
          "Research loses half its value when recordings sit in a folder for three weeks. We publish a one-page synthesis after every third call and bring real customer clips into Thursday's prototype review so engineers and designers build shared conviction together.",
        ],
      },
    ],
  },
  {
    _id: "journal-week-one",
    slug: "running-week-one-our-discovery-playbook",
    title: "Running week one: our discovery playbook for new SaaS engagements",
    category: "Process",
    publishedDate: "2026-09-24",
    readTime: "6 min read",
    excerpt:
      "How we go from kickoff call on Monday to aligned scope, live analytics audit, and first clickable directions by Friday afternoon.",
    authorName: "Inés Navarro",
    authorRole: "Principal Product Designer",
    coverTheme: "cobalt",
    featured: false,
    bodySections: [
      {
        heading: "Monday: align on constraints before pixels",
        paragraphs: [
          "Day one isn't a moodboard workshop. We review your current telemetry, support tickets, engineering constraints, and the single commercial metric that defines success over the next 90 days.",
        ],
      },
      {
        heading: "Tuesday to Thursday: talk to real users and map the friction",
        paragraphs: [
          "We interview 8 to 12 active customers or churned trials while auditing every step of the core flow. By Thursday afternoon we present an annotated friction map alongside two low-fidelity architectural directions.",
        ],
      },
      {
        heading: "Friday: lock the sprint cadence",
        paragraphs: [
          "Week one ends with a clear backlog of weekly prototype milestones. Every Thursday after that, your team gets a clickable build to test with real users.",
        ],
      },
    ],
  },
  {
    _id: "journal-design-systems",
    slug: "design-systems-that-small-teams-can-keep-alive",
    title: "Design systems that 10-person teams can actually keep alive",
    category: "Systems",
    publishedDate: "2026-08-30",
    readTime: "5 min read",
    excerpt:
      "Why most early-stage startups overbuild Figma libraries too soon, and the lean 28-component core that scales cleanly to Series B.",
    authorName: "Henrik Lind",
    authorRole: "Design Systems Lead",
    coverTheme: "lilac",
    featured: false,
    bodySections: [
      {
        heading: "Treat tokens as your contract, not 150 variants",
        paragraphs: [
          "Small teams don't fail because they lack six button sizes; they fail because colors, spacing, and typography drift across pages. Locking 15 semantic color tokens and a strict type scale solves 80% of visual inconsistency in week one.",
        ],
      },
      {
        heading: "Mirror React prop names directly in Figma",
        paragraphs: [
          "When Figma variants use the exact same prop names (`variant`, `size`, `status`) as the TypeScript component, engineers stop guessing and handoff comments drop to near zero.",
        ],
      },
    ],
  },
  {
    _id: "journal-handoff-file",
    slug: "writing-the-handoff-file-engineers-want",
    title: "Writing the handoff file engineers actually want to open",
    category: "Engineering",
    publishedDate: "2026-08-05",
    readTime: "5 min read",
    excerpt:
      "Happy-path screens are the easy 20%. Here is the checklist we attach to every shipped flow so frontend PRs fly through review.",
    authorName: "Sora Takahashi",
    authorRole: "Staff Design Engineer",
    coverTheme: "emerald",
    featured: false,
    bodySections: [
      {
        heading: "Design the boring states before the hero shot",
        paragraphs: [
          "Every shipped feature in Insiton includes empty states, skeleton loaders, long-string truncation rules, keyboard focus rings, and validation copy. Engineers never have to invent an error state at 6 PM before release.",
        ],
      },
      {
        heading: "Review pull requests, not just Figma frames",
        paragraphs: [
          "Even the sharpest spec misses browser font smoothing or scroll jitter. Pairing on staging PRs catches the final 10% of craft in ten minutes.",
        ],
      },
    ],
  },
  {
    _id: "journal-pricing-sprint",
    slug: "how-we-price-a-design-sprint",
    title: "Why we charge one flat monthly fee instead of hourly estimates",
    category: "Studio",
    publishedDate: "2026-07-12",
    readTime: "4 min read",
    excerpt:
      "Hourly billing punishes speed and rewards ambiguity. Transparent monthly retainers align everyone around shipping great software.",
    authorName: "Marc Vidal",
    authorRole: "Founding Partner",
    coverTheme: "amber",
    featured: false,
    bodySections: [
      {
        heading: "Predictable burn beats surprise change orders",
        paragraphs: [
          "Founders hate wondering if a quick Slack question triggers a €400 invoice line item. A flat monthly cadence lets your team explore two directions, test with users, and iterate cleanly without friction.",
        ],
      },
    ],
  },
  {
    _id: "journal-design-reviews",
    slug: "remote-design-reviews-that-stay-short",
    title: "Remote design reviews that stay under 25 minutes",
    category: "Process",
    publishedDate: "2026-06-19",
    readTime: "4 min read",
    excerpt:
      "Async Loom context before the call turns meandering feedback meetings into crisp, decisive product sessions.",
    authorName: "Nadia Okafor",
    authorRole: "Senior UX Researcher",
    coverTheme: "slate",
    featured: false,
    bodySections: [
      {
        heading: "Send the 4-minute Loom six hours ahead",
        paragraphs: [
          "Nobody should spend the first fifteen minutes of a live call explaining what screen we are looking at. Pre-briefing async lets live time focus purely on trade-offs and decisions.",
        ],
      },
    ],
  },
];

export const FALLBACK_REVIEWS: ReviewItem[] = [
  {
    _id: "review-rexruiters",
    quote:
      "Insiton helped shape ReXruiters from the ground up. They nailed our rebrand, custom Rex mascot, product experience, launch video, and investor deck without needing hand-holding at any stage.",
    authorName: "Aakash Singh",
    authorRole: "CEO",
    companyName: "ReXruiters",
    rating: 5,
    featured: true,
    order: 1,
  },
  {
    _id: "review-aurex-privy-estate",
    quote:
      "They built more than a luxury real estate website for us. Having our property listings, event funnels, and custom CRM wired together transformed how fast our advisors respond to Dubai buyers.",
    authorName: "Gaurav Sharma",
    authorRole: "Co-Founder",
    companyName: "Aurex Privy Estate",
    rating: 5,
    featured: true,
    order: 2,
  },
  {
    _id: "review-nextgen-healthtech-academy",
    quote:
      "Insiton connected our academy website, LMS, CRM, and lead operations into one dependable setup. That foundation helped us scale cohorts smoothly and support milestones like ELEVATE SHAKTI 2026.",
    authorName: "Gayatri Rao",
    authorRole: "",
    companyName: "NextGen HealthTech Academy",
    rating: 5,
    featured: true,
    order: 3,
  },
  {
    _id: "review-acru",
    quote:
      "Instead of pushing us into a rigid template, Insiton engineered a custom-coded ecommerce storefront tailored to our Mumbai clothing brand. Pages load fast, checkout feels effortless, and managing drops is simple.",
    authorName: "Umang Gala",
    authorRole: "Founder",
    companyName: "Acru",
    rating: 5,
    featured: true,
    order: 4,
  },
  {
    _id: "review-sarivon-capital",
    quote:
      "Working with Insiton gave Sarivon Capital a sharp, credible web presence built for decision-makers. Their team understood our financial advisory positioning quickly and delivered cleanly on schedule.",
    authorName: "Rahul Chhabra",
    authorRole: "",
    companyName: "Sarivon Capital",
    rating: 5,
    featured: true,
    order: 5,
  },
];

export const FALLBACK_FAQS: FaqItem[] = [
  // Home (6)
  {
    _id: "faq-home-1",
    question: "How do engagements and scoping work?",
    answer:
      "We tailor engagements around what you need shipped, from end-to-end product design and engineering to private on-premise AI automations, deep-dive data analytics reports, or DPDP Act compliance. After a 25-minute intro call, we send a clear scope and timeline within two days.",
    category: "home",
    order: 1,
  },
  {
    _id: "faq-home-2",
    question: "How soon can you start?",
    answer:
      "We keep capacity focused on a small number of active launches at any time. Most projects kick off within 5 to 10 business days of signing, beginning immediately with research, architecture, and sprint planning.",
    category: "home",
    order: 2,
  },
  {
    _id: "faq-home-3",
    question: "Can you deploy AI tools on our own servers and ensure compliance?",
    answer:
      "Yes. Alongside full-stack web, mobile, and backend engineering, we build in-house AI automations that run locally on your private servers for complete data control, and our Chief Legal Officer audits product data flows for DPDP Act readiness.",
    category: "home",
    order: 3,
  },
  {
    _id: "faq-home-4",
    question: "Do you also help with pitch decks and launch materials?",
    answer:
      "Yes. Alongside designing and engineering the product, we craft brand presentations, investor pitch decks, launch videos, and marketing websites so your team has everything needed to go to market cleanly.",
    category: "home",
    order: 4,
  },
  {
    _id: "faq-home-5",
    question: "Can you work across global time zones?",
    answer:
      "Our team is based in New Delhi and works daily with founders and enterprise businesses across India, the UAE, Europe, and the US, combining overlapping live working hours with crisp async Loom updates.",
    category: "home",
    order: 5,
  },
  {
    _id: "faq-home-6",
    question: "Who owns the code, designs, and assets?",
    answer:
      "You own 100% of every repository, Figma system, architecture document, pitch deck, and video asset we create from day one, with clean documentation so your team can scale without lock-in.",
    category: "home",
    order: 6,
  },
  // Services (3)
  {
    _id: "faq-services-1",
    question: "Can we combine Product design and full-stack development?",
    answer:
      "Yes. Most clients engage Insiton as one unified business partner covering research, UI/UX, full-stack engineering, and launch collateral so nothing gets lost in handoff.",
    category: "services",
    order: 1,
  },
  {
    _id: "faq-services-2",
    question: "What kind of backend and mobile engineering do you handle?",
    answer:
      "We engineer modern web applications, high-concurrency backend APIs and automations, native mobile apps, and scalable distributed system architectures tailored to your product.",
    category: "services",
    order: 2,
  },
  {
    _id: "faq-services-3",
    question: "Can you deliver pitch decks and launch videos without a full product build?",
    answer:
      "Yes. We regularly partner with teams ahead of fundraising or product launches to craft investor decks, brand presentations, marketing websites, and launch videos.",
    category: "services",
    order: 3,
  },
  // Pricing (3)
  {
    _id: "faq-pricing-1",
    question: "What is the difference between Part-time and Studio?",
    answer:
      "Part-time gives you one senior designer three days a week, ideal for post-launch iteration, design systems, or steady feature work. Studio pairs two senior specialists five days a week for full product redesigns or 0-to-1 launches.",
    category: "pricing",
    order: 1,
  },
  {
    _id: "faq-pricing-2",
    question: "How does pausing or canceling work?",
    answer:
      "Monthly plans can be paused or canceled any time with 30 days' written notice. Quarterly engagements save 10% and lock in dedicated team capacity for a full 12-week quarter.",
    category: "pricing",
    order: 2,
  },
  {
    _id: "faq-pricing-3",
    question: "Are there any extra fees for software or stock assets?",
    answer:
      "No. Standard Figma, research tooling, and custom studio UI assets are included. Only optional paid user-testing participant incentives (if needed) are passed through at cost with your approval.",
    category: "pricing",
    order: 3,
  },
  // Contact (3)
  {
    _id: "faq-contact-1",
    question: "How fast will we hear back after sending a message?",
    answer:
      "A founding partner replies within one business day, usually the same afternoon, with two suggested times for a 25-minute intro call.",
    category: "contact",
    order: 1,
  },
  {
    _id: "faq-contact-2",
    question: "Do we need a finished PRD or brief before reaching out?",
    answer:
      "Not at all. A rough outline of your product, timeline, and the problem you're trying to solve is plenty for an initial conversation.",
    category: "contact",
    order: 2,
  },
  {
    _id: "faq-contact-3",
    question: "Can you sign a mutual NDA before we share our product?",
    answer:
      "Of course. We are happy to sign your standard mutual NDA or send over our straightforward one-page version before viewing staging environments or decks.",
    category: "contact",
    order: 3,
  },
];

export const FALLBACK_TEAM: TeamMember[] = [
  {
    _id: "team-1",
    name: "Kabir Singh",
    role: "Chief Creative Head",
    bio: "Leads creative direction, product UX, brand identity systems, and launch storytelling across Insiton's flagship engagements.",
    imageUrl: "/images/team/kabir.png",
    order: 1,
    specialties: ["Creative Direction", "Product UX", "Brand & Launch"],
    accentTone: "lilac",
  },
  {
    _id: "team-2",
    name: "Sukrit Singh",
    role: "Chief Analyser",
    bio: "Turns raw product telemetry, funnel behaviour, and business metrics into crisp executive performance reports and actionable growth levers.",
    imageUrl: "/images/team/sukrit.png",
    order: 2,
    specialties: ["Data Analytics", "Performance Reports", "Product Diagnostics"],
    accentTone: "cobalt",
  },
  {
    _id: "team-3",
    name: "Manrai Singh",
    role: "Sr. Builder",
    bio: "Architects production web, mobile, and cloud systems alongside private AI automations deployed locally on client servers.",
    imageUrl: "/images/team/manrai.png",
    order: 3,
    specialties: ["Full-Stack Systems", "Local AI Tools", "Cloud & APIs"],
    accentTone: "amber",
  },
  {
    _id: "team-4",
    name: "Shaina",
    role: "Chief Legal Officer",
    bio: "Guides companies through India's DPDP Act, privacy-by-design data flows, consent UX architecture, and regulatory readiness.",
    imageUrl: "/images/team/shaina.png",
    order: 4,
    specialties: ["DPDP Act Compliance", "Privacy Governance", "Product Legal"],
    accentTone: "emerald",
  },
];

export const FALLBACK_SITE_SETTINGS: SiteSettings = {
  studioName: "Insiton",
  announcementEnabled: true,
  announcementBadge: "New",
  announcementText: "Now booking new projects for January",
  announcementHref: "/contact",
  studioStats: [
    {
      value: "2021",
      label: "Year founded",
      detail: "Five years designing, engineering, and launching software",
    },
    {
      value: "75+",
      label: "Projects shipped",
      detail: "Across media, healthcare, govtech, conservation, and SaaS",
    },
    {
      value: "5+",
      label: "Years building",
      detail: "From zero-to-one MVPs to complex distributed systems",
    },
    {
      value: "4",
      label: "Core disciplines",
      detail: "Strategy, design, full-stack engineering, and launch",
    },
  ],
  pricingPlans: [
    {
      id: "part-time",
      name: "Part-time",
      description: "Steady senior design support for growing businesses.",
      monthlyPrice: "€7,800",
      quarterlyPrice: "€7,020",
      isPopular: false,
      isCustom: false,
      features: [
        "1 senior product designer (3 days/week)",
        "Tested Figma deliverables every Thursday",
        "Direct Slack & Linear collaboration",
        "Design system updates & PR reviews",
      ],
      ctaLabel: "Book a call",
    },
    {
      id: "studio",
      name: "Studio",
      description: "A full senior pod built to ship major launches in 8–16 weeks.",
      monthlyPrice: "€14,500",
      quarterlyPrice: "€13,050",
      isPopular: true,
      isCustom: false,
      features: [
        "2 senior specialists (5 days/week)",
        "Week-one discovery & customer interviews",
        "Clickable prototypes + full design system",
        "Engineering handoff & live PR reviews",
      ],
      ctaLabel: "Book a call",
    },
    {
      id: "embedded",
      name: "Embedded",
      description: "Multi-squad design, research, and design engineering capacity.",
      monthlyPrice: "Custom",
      quarterlyPrice: "Custom",
      isPopular: false,
      isCustom: true,
      features: [
        "Dedicated 3–4 person product & code pod",
        "Production React & Motion PRs in your repo",
        "Ongoing user research & usability sprints",
        "Custom SLA and quarterly roadmap planning",
      ],
      ctaLabel: "Book a call",
    },
  ],
  contactEmail: "hello@insiton.com",
  contactPhone: "+91 99151 66650",
  contactAddress: "New Delhi, India",
  socialLinks: [
    { platform: "x", url: "https://x.com" },
    { platform: "linkedin", url: "https://linkedin.com" },
    { platform: "dribbble", url: "https://dribbble.com" },
    { platform: "instagram", url: "https://instagram.com" },
  ],
};

export const PRICING_COMPARISON_ROWS = [
  {
    feature: "Designers on your project",
    partTime: "1 senior designer",
    studio: "2 senior specialists",
    embedded: "3–4 specialists",
  },
  {
    feature: "Weekly cadence",
    partTime: "3 days / week",
    studio: "5 days / week",
    embedded: "Full-time embedded",
  },
  {
    feature: "Weekly Thursday prototype",
    partTime: "Included",
    studio: "Included",
    embedded: "Included",
  },
  {
    feature: "User research & interviews",
    partTime: "Light usability checks",
    studio: "8–12 moderated calls",
    embedded: "Continuous research",
  },
  {
    feature: "Design system & tokens",
    partTime: "Incremental updates",
    studio: "Full system build",
    embedded: "Multi-product governance",
  },
  {
    feature: "Frontend PR reviews",
    partTime: "Included",
    studio: "Included",
    embedded: "Direct React / Motion PRs",
  },
  {
    feature: "Slack & Linear integration",
    partTime: "Included",
    studio: "Included",
    embedded: "Included",
  },
  {
    feature: "File & IP ownership",
    partTime: "100% yours",
    studio: "100% yours",
    embedded: "100% yours",
  },
];

export const FALLBACK_WEBSITES: WebsiteShowcase[] = [
  {
    _id: "website-beingshe",
    name: "BeingShe",
    location: "Dubai, UAE",
    industry: "Leadership & Ecosystem",
    summary:
      "Invitation-led membership ecosystem and flagship awards platform empowering women founders, executives, and creators to connect, elevate visibility, and shape industries.",
    liveUrl: "https://beingshe.com/",
    screenshotUrl: "/images/websites/beingshe.webp",
    visualTheme: "gold",
    tag: "Website",
    order: 0,
  },
  {
    _id: "website-km-accounts",
    name: "KM Accounts",
    location: "United States",
    industry: "Offshore Accounting",
    summary:
      "Lead-generation landing platform for a US offshore accounting partner helping firms build trained, secure remote bookkeeping and tax teams.",
    liveUrl: "https://landing.kmaccounts.com/",
    screenshotUrl: "/images/websites/km-accounts.webp",
    visualTheme: "charcoal",
    tag: "Website",
    order: 1,
  },
  {
    _id: "website-sarivon-capital",
    name: "Sarivon Capital",
    location: "India",
    industry: "Financial Advisory · FP&A",
    summary:
      "Strategic corporate website for an Indian FP&A and financial advisory firm helping growing businesses turn financial data into clear executive decisions.",
    liveUrl: "https://sarivoncapital.com/",
    screenshotUrl: "/images/websites/sarivon-capital.webp",
    visualTheme: "blue",
    tag: "Website",
    order: 2,
  },
  {
    _id: "website-solar-uv-solutions",
    name: "Solar UV Solutions",
    location: "United States",
    industry: "CleanTech & Industrial Energy",
    summary:
      "B2B industrial website showcasing 94%-efficient solar thermal systems engineered to slash commercial boiler heating and steam costs.",
    liveUrl: "https://solaruvsolutions.com/",
    screenshotUrl: "/images/websites/solar-uv-solutions.webp",
    visualTheme: "forest",
    tag: "Website",
    order: 3,
  },
  {
    _id: "website-cleanity",
    name: "Cleanity",
    location: "New Zealand",
    industry: "Eco Commercial Services",
    summary:
      "Service-led website for an Auckland sustainable residential, commercial, and specialized exterior cleaning company.",
    liveUrl: "https://cleanity.co.nz/",
    screenshotUrl: "/images/websites/cleanity.webp",
    visualTheme: "emerald",
    tag: "Website",
    order: 4,
  },
  {
    _id: "website-whiz-ads-bay",
    name: "Whiz Ads Bay",
    location: "Global",
    industry: "AdTech & Performance Marketing",
    summary:
      "Two-sided conversion website for a global mobile and web performance marketing network connecting advertisers and high-scale publishers.",
    liveUrl: "https://whizadsbay.com/",
    screenshotUrl: "/images/websites/whiz-ads-bay.webp",
    visualTheme: "orange",
    tag: "Website",
    order: 5,
  },
  {
    _id: "website-bikedilwado",
    name: "BikeDilwado",
    location: "India",
    industry: "Automotive Marketplace",
    summary:
      "E-commerce storefront and hub finder for a certified pre-owned two-wheeler marketplace across Delhi NCR and Gurgaon with 107-point inspections and warranty.",
    liveUrl: "https://bikedilwado.in/",
    screenshotUrl: "/images/websites/bikedilwado.webp",
    visualTheme: "purple",
    tag: "Website",
    order: 6,
  },
];
