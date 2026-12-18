import { defineField, defineType } from "sanity";

export const serviceType = defineType({
  name: "service",
  title: "Services",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "shortSummary", title: "Short Summary", type: "text", rows: 2, validation: (r) => r.required() }),
    defineField({
      name: "iconName",
      title: "Icon",
      type: "string",
      options: {
        list: [
          "layout",
          "layers",
          "search",
          "sparkles",
          "globe",
          "code",
          "bar-chart",
          "shield",
          "cpu",
        ],
      },
      initialValue: "layout",
    }),
    defineField({ name: "deliverables", title: "Deliverables", type: "string" }),
    defineField({ name: "timeline", title: "Timeline", type: "string" }),
    defineField({ name: "startingPrice", title: "Starting Price", type: "string" }),
    defineField({ name: "overviewBody", title: "Overview Copy", type: "text", rows: 4 }),
    defineField({ name: "includedItems", title: "What's Included", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "goodFitItems", title: "Good Fit If", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "relatedProjectSlugs", title: "Related Project Slugs", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 10 }),
  ],
});
