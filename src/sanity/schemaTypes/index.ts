import type { SchemaTypeDefinition } from "sanity";
import { projectType } from "./project";
import { serviceType } from "./service";
import { journalArticleType } from "./journalArticle";
import { faqType, reviewType, teamMemberType } from "./otherTypes";
import { siteSettingsType } from "./siteSettings";
import { websiteShowcaseType } from "./websiteShowcase";

export const schemaTypes: SchemaTypeDefinition[] = [
  projectType,
  serviceType,
  journalArticleType,
  reviewType,
  faqType,
  teamMemberType,
  siteSettingsType,
  websiteShowcaseType,
];
