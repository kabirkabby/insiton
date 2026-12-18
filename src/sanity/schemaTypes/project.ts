import { defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Projects (Case Studies)",
  type: "document",
  fields: [
    defineField({ name: "clientName", title: "Client Name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "clientName", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "industry", title: "Industry", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tagline", title: "Headline / Tagline", type: "string", validation: (r) => r.required() }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "year", title: "Year", type: "string", initialValue: "2025" }),
    defineField({ name: "timeline", title: "Timeline", type: "string", initialValue: "12 weeks" }),
    defineField({ name: "platform", title: "Platform", type: "string", initialValue: "Web & Mobile" }),
    defineField({ name: "services", title: "Services", type: "array", of: [{ type: "string" }] }),
    defineField({
      name: "visualTheme",
      title: "Fluted Glass Theme",
      type: "string",
      options: {
        list: ["terracotta", "cobalt", "lilac", "emerald", "amber", "slate", "charcoal"],
      },
      initialValue: "terracotta",
    }),
    defineField({ name: "liveUrl", title: "Live Website URL (optional)", type: "url" }),
    defineField({ name: "heroImage", title: "Custom Hero Mockup Image (optional)", type: "image", options: { hotspot: true } }),
    defineField({
      name: "galleryImages",
      title: "Case Study Gallery Slides (Behance-style)",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({ name: "keyOutcomes", title: "Key Outcomes (3 bullets)", type: "array", of: [{ type: "string" }] }),
    defineField({
      name: "metrics",
      title: "KPI Metrics",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "value", title: "Value", type: "string" },
            { name: "label", title: "Label", type: "string" },
          ],
        },
      ],
    }),
    defineField({ name: "challengeTitle", title: "Challenge Heading", type: "string" }),
    defineField({ name: "challengeBody", title: "Challenge Description", type: "text", rows: 5 }),
    defineField({ name: "approachTitle", title: "Approach Heading", type: "string" }),
    defineField({ name: "approachBody", title: "Approach Description", type: "text", rows: 5 }),
    defineField({ name: "deliverablesHighlight", title: "Deliverables Highlight", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "featuredOnHome", title: "Featured in Home Work Tabs", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 10 }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
});
