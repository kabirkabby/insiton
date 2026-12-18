/**
 * Seed script for populating a fresh Sanity dataset with Insiton starter content.
 *
 * Usage:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=your_id SANITY_API_WRITE_TOKEN=your_token npx tsx src/sanity/seed.ts
 */
import { createClient } from "next-sanity";
import {
  FALLBACK_FAQS,
  FALLBACK_JOURNAL,
  FALLBACK_PROJECTS,
  FALLBACK_REVIEWS,
  FALLBACK_SERVICES,
  FALLBACK_SITE_SETTINGS,
  FALLBACK_TEAM,
  FALLBACK_WEBSITES,
} from "../data/fallback";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in environment."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-02-01",
  token,
  useCdn: false,
});

async function seed() {
  const tx = client.transaction();

  tx.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    ...FALLBACK_SITE_SETTINGS,
  });

  for (const project of FALLBACK_PROJECTS) {
    tx.createOrReplace({
      _id: project._id,
      _type: "project",
      clientName: project.clientName,
      slug: { _type: "slug", current: project.slug },
      industry: project.industry,
      tagline: project.tagline,
      summary: project.summary,
      year: project.year,
      timeline: project.timeline,
      platform: project.platform,
      services: project.services,
      visualTheme: project.visualTheme,
      keyOutcomes: project.keyOutcomes,
      metrics: project.metrics,
      challengeTitle: project.challengeTitle,
      challengeBody: project.challengeBody,
      approachTitle: project.approachTitle,
      approachBody: project.approachBody,
      deliverablesHighlight: project.deliverablesHighlight,
      featuredOnHome: project.featuredOnHome,
      order: project.order,
    });
  }

  for (const service of FALLBACK_SERVICES) {
    tx.createOrReplace({
      _id: service._id,
      _type: "service",
      title: service.title,
      slug: { _type: "slug", current: service.slug },
      shortSummary: service.shortSummary,
      iconName: service.iconName,
      deliverables: service.deliverables,
      timeline: service.timeline,
      startingPrice: service.startingPrice,
      overviewBody: service.overviewBody,
      includedItems: service.includedItems,
      goodFitItems: service.goodFitItems,
      relatedProjectSlugs: service.relatedProjectSlugs,
      order: service.order,
    });
  }

  for (const article of FALLBACK_JOURNAL) {
    tx.createOrReplace({
      _id: article._id,
      _type: "journalArticle",
      title: article.title,
      slug: { _type: "slug", current: article.slug },
      category: article.category,
      publishedDate: article.publishedDate,
      readTime: article.readTime,
      excerpt: article.excerpt,
      authorName: article.authorName,
      authorRole: article.authorRole,
      coverTheme: article.coverTheme,
      bodySections: article.bodySections,
      featured: article.featured,
    });
  }

  for (const review of FALLBACK_REVIEWS) {
    tx.createOrReplace({
      _id: review._id,
      _type: "review",
      quote: review.quote,
      authorName: review.authorName,
      authorRole: review.authorRole,
      companyName: review.companyName,
      rating: review.rating,
      featured: review.featured,
      order: review.order,
    });
  }

  for (const faq of FALLBACK_FAQS) {
    tx.createOrReplace({
      _id: faq._id,
      _type: "faq",
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      order: faq.order,
    });
  }

  for (const member of FALLBACK_TEAM) {
    tx.createOrReplace({
      _id: member._id,
      _type: "teamMember",
      name: member.name,
      role: member.role,
      bio: member.bio,
      imageUrl: member.imageUrl,
      order: member.order,
    });
  }

  for (const site of FALLBACK_WEBSITES) {
    tx.createOrReplace({
      _id: site._id,
      _type: "websiteShowcase",
      name: site.name,
      location: site.location,
      industry: site.industry,
      summary: site.summary,
      liveUrl: site.liveUrl,
      screenshotUrl: site.screenshotUrl,
      tag: site.tag,
      order: site.order,
    });
  }

  await tx.commit();
  console.log("Seeded Insiton content into Sanity dataset:", dataset);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
