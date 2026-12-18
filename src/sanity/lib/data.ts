import { cacheTag } from "next/cache";
import {
  FALLBACK_FAQS,
  FALLBACK_JOURNAL,
  FALLBACK_PROJECTS,
  FALLBACK_REVIEWS,
  FALLBACK_SERVICES,
  FALLBACK_SITE_SETTINGS,
  FALLBACK_TEAM,
  FALLBACK_WEBSITES,
} from "@/data/fallback";
import type {
  FaqCategory,
  FaqItem,
  JournalArticle,
  Project,
  ReviewItem,
  ServiceItem,
  SiteSettings,
  TeamMember,
  WebsiteShowcase,
} from "@/types/cms";
import { isSanityConfigured } from "../env";
import { sanityClient } from "./client";
import {
  FAQS_QUERY,
  JOURNAL_ARTICLE_BY_SLUG_QUERY,
  JOURNAL_ARTICLES_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECTS_QUERY,
  REVIEWS_QUERY,
  SERVICE_BY_SLUG_QUERY,
  SERVICES_QUERY,
  SITE_SETTINGS_QUERY,
  TEAM_MEMBERS_QUERY,
  WEBSITES_QUERY,
} from "./queries";

async function fetchOrFallback<T>(
  tag: string,
  query: string,
  fallback: T,
  params?: Record<string, string>
): Promise<T> {
  "use cache";
  cacheTag("sanity", tag);

  if (!isSanityConfigured || !sanityClient) {
    return fallback;
  }

  try {
    const result = await sanityClient.fetch<T>(query, params ?? {});
    if (
      !result ||
      (Array.isArray(result) && result.length === 0)
    ) {
      return fallback;
    }
    return result;
  } catch {
    return fallback;
  }
}

export async function getProjects(): Promise<Project[]> {
  return fetchOrFallback("projects", PROJECTS_QUERY, FALLBACK_PROJECTS);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const fallback =
    FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;

  return fetchOrFallback(
    `project-${slug}`,
    PROJECT_BY_SLUG_QUERY,
    fallback,
    { slug }
  );
}

export async function getServices(): Promise<ServiceItem[]> {
  return fetchOrFallback("services", SERVICES_QUERY, FALLBACK_SERVICES);
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItem | null> {
  const fallback =
    FALLBACK_SERVICES.find((s) => s.slug === slug) ?? null;

  return fetchOrFallback(
    `service-${slug}`,
    SERVICE_BY_SLUG_QUERY,
    fallback,
    { slug }
  );
}

export async function getJournalArticles(): Promise<JournalArticle[]> {
  return fetchOrFallback(
    "journal",
    JOURNAL_ARTICLES_QUERY,
    FALLBACK_JOURNAL
  );
}

export async function getJournalArticleBySlug(
  slug: string
): Promise<JournalArticle | null> {
  const fallback =
    FALLBACK_JOURNAL.find((a) => a.slug === slug) ?? null;

  return fetchOrFallback(
    `journal-${slug}`,
    JOURNAL_ARTICLE_BY_SLUG_QUERY,
    fallback,
    { slug }
  );
}

export async function getReviews(): Promise<ReviewItem[]> {
  return fetchOrFallback("reviews", REVIEWS_QUERY, FALLBACK_REVIEWS);
}

export async function getFaqs(category?: FaqCategory): Promise<FaqItem[]> {
  const all = await fetchOrFallback("faqs", FAQS_QUERY, FALLBACK_FAQS);
  if (!category) return all;
  return all.filter((f) => f.category === category);
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  return fetchOrFallback("team", TEAM_MEMBERS_QUERY, FALLBACK_TEAM);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return fetchOrFallback(
    "siteSettings",
    SITE_SETTINGS_QUERY,
    FALLBACK_SITE_SETTINGS
  );
}

export async function getWebsites(): Promise<WebsiteShowcase[]> {
  return fetchOrFallback("websites", WEBSITES_QUERY, FALLBACK_WEBSITES);
}
