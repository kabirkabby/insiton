import { groq } from "next-sanity";

export const PROJECTS_QUERY = groq`*[_type == "project"] | order(order asc) {
  _id,
  "slug": slug.current,
  clientName,
  industry,
  tagline,
  summary,
  year,
  timeline,
  platform,
  services,
  visualTheme,
  keyOutcomes,
  metrics,
  challengeTitle,
  challengeBody,
  approachTitle,
  approachBody,
  deliverablesHighlight,
  featuredOnHome,
  order,
  liveUrl,
  "heroImageUrl": heroImage.asset->url,
  "galleryImages": galleryImages[].asset->url
}`;

export const PROJECT_BY_SLUG_QUERY = groq`*[_type == "project" && slug.current == $slug][0] {
  _id,
  "slug": slug.current,
  clientName,
  industry,
  tagline,
  summary,
  year,
  timeline,
  platform,
  services,
  visualTheme,
  keyOutcomes,
  metrics,
  challengeTitle,
  challengeBody,
  approachTitle,
  approachBody,
  deliverablesHighlight,
  featuredOnHome,
  order,
  liveUrl,
  "heroImageUrl": heroImage.asset->url,
  "galleryImages": galleryImages[].asset->url
}`;

export const SERVICES_QUERY = groq`*[_type == "service"] | order(order asc) {
  _id,
  "slug": slug.current,
  title,
  shortSummary,
  iconName,
  deliverables,
  timeline,
  startingPrice,
  overviewBody,
  includedItems,
  goodFitItems,
  relatedProjectSlugs,
  order
}`;

export const SERVICE_BY_SLUG_QUERY = groq`*[_type == "service" && slug.current == $slug][0] {
  _id,
  "slug": slug.current,
  title,
  shortSummary,
  iconName,
  deliverables,
  timeline,
  startingPrice,
  overviewBody,
  includedItems,
  goodFitItems,
  relatedProjectSlugs,
  order
}`;

export const JOURNAL_ARTICLES_QUERY = groq`*[_type == "journalArticle"] | order(featured desc, publishedDate desc) {
  _id,
  "slug": slug.current,
  title,
  category,
  publishedDate,
  readTime,
  excerpt,
  authorName,
  authorRole,
  coverTheme,
  bodySections,
  body,
  featured
}`;

export const JOURNAL_ARTICLE_BY_SLUG_QUERY = groq`*[_type == "journalArticle" && slug.current == $slug][0] {
  _id,
  "slug": slug.current,
  title,
  category,
  publishedDate,
  readTime,
  excerpt,
  authorName,
  authorRole,
  coverTheme,
  bodySections,
  body,
  featured
}`;

export const REVIEWS_QUERY = groq`*[_type == "review"] | order(order asc) {
  _id,
  quote,
  authorName,
  authorRole,
  companyName,
  rating,
  featured,
  order
}`;

export const FAQS_QUERY = groq`*[_type == "faq"] | order(order asc) {
  _id,
  question,
  answer,
  category,
  order
}`;

export const TEAM_MEMBERS_QUERY = groq`*[_type == "teamMember"] | order(order asc) {
  _id,
  name,
  role,
  bio,
  "imageUrl": coalesce(portrait.asset->url, imageUrl),
  order
}`;

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0] {
  studioName,
  announcementEnabled,
  announcementBadge,
  announcementText,
  announcementHref,
  studioStats,
  pricingPlans,
  contactEmail,
  contactPhone,
  contactAddress,
  socialLinks
}`;

export const WEBSITES_QUERY = groq`*[_type == "websiteShowcase"] | order(order asc) {
  _id,
  name,
  location,
  industry,
  summary,
  liveUrl,
  "screenshotUrl": coalesce(screenshot.asset->url, screenshotUrl),
  visualTheme,
  tag,
  order
}`;
