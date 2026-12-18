export type VisualTheme =
  | "terracotta"
  | "cobalt"
  | "lilac"
  | "emerald"
  | "amber"
  | "slate"
  | "charcoal"
  | "gold"
  | "blue"
  | "orange"
  | "purple"
  | "forest";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  _id: string;
  slug: string;
  clientName: string;
  industry: string;
  tagline: string;
  summary: string;
  year: string;
  timeline: string;
  platform: string;
  services: string[];
  visualTheme: VisualTheme;
  keyOutcomes: string[];
  metrics: ProjectMetric[];
  challengeTitle: string;
  challengeBody: string;
  approachTitle: string;
  approachBody: string;
  deliverablesHighlight: string[];
  featuredOnHome: boolean;
  order: number;
  liveUrl?: string;
  heroImageUrl?: string;
  galleryImages?: string[];
  galleryCaptions?: string[];
}

export interface ServiceItem {
  _id: string;
  slug: string;
  title: string;
  shortSummary: string;
  iconName:
    | "layout"
    | "layers"
    | "search"
    | "sparkles"
    | "globe"
    | "code"
    | "bar-chart"
    | "shield"
    | "cpu";
  deliverables: string;
  timeline: string;
  startingPrice: string;
  overviewBody: string;
  includedItems: string[];
  goodFitItems: string[];
  relatedProjectSlugs: string[];
  order: number;
}

export interface JournalSection {
  heading: string;
  paragraphs: string[];
}

export interface JournalArticle {
  _id: string;
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  authorName: string;
  authorRole: string;
  authorImageUrl?: string;
  coverTheme: VisualTheme;
  bodySections: JournalSection[];
  body?: unknown[];
  featured: boolean;
}

export interface ReviewItem {
  _id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  companyName: string;
  rating: number;
  featured: boolean;
  order: number;
}

export type FaqCategory = "home" | "services" | "pricing" | "contact";

export interface FaqItem {
  _id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  order: number;
}

export interface TeamMember {
  _id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  order: number;
  specialties?: string[];
  accentTone?: "lilac" | "cobalt" | "amber" | "emerald";
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: string;
  quarterlyPrice: string;
  isCustom?: boolean;
  isPopular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface StudioStat {
  value: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface SocialLink {
  platform: "x" | "linkedin" | "dribbble" | "instagram";
  url: string;
}

export interface SiteSettings {
  studioName: string;
  announcementEnabled: boolean;
  announcementBadge: string;
  announcementText: string;
  announcementHref: string;
  studioStats: StudioStat[];
  pricingPlans: PricingPlan[];
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  socialLinks: SocialLink[];
}

export interface WebsiteShowcase {
  _id: string;
  name: string;
  location: string;
  industry: string;
  summary: string;
  liveUrl: string;
  screenshotUrl: string;
  visualTheme?: VisualTheme;
  tag: string;
  order: number;
}
