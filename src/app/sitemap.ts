import type { MetadataRoute } from "next";
import {
  getJournalArticles,
  getProjects,
  getServices,
} from "@/sanity/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const [projects, services, articles] = await Promise.all([
    getProjects(),
    getServices(),
    getJournalArticles(),
  ]);

  const staticRoutes = [
    "",
    "/work",
    "/services",
    "/about",
    "/journal",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const dynamicRoutes = [
    ...projects.map((p) => ({
      url: `${baseUrl}/work/${p.slug}`,
      lastModified: new Date(),
    })),
    ...services.map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: new Date(),
    })),
    ...articles.map((a) => ({
      url: `${baseUrl}/journal/${a.slug}`,
      lastModified: new Date(),
    })),
  ];

  return [...staticRoutes, ...dynamicRoutes];
}
