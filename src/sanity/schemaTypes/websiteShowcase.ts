import { defineField, defineType } from "sanity";

export const websiteShowcaseType = defineType({
  name: "websiteShowcase",
  title: "Websites Showcase",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Client / Website Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", title: "Region / Country", type: "string" }),
    defineField({ name: "industry", title: "Industry", type: "string" }),
    defineField({ name: "summary", title: "Short Description", type: "text", rows: 2, validation: (r) => r.required() }),
    defineField({ name: "liveUrl", title: "Live Website URL", type: "url", validation: (r) => r.required() }),
    defineField({ name: "screenshot", title: "Website Screenshot", type: "image", options: { hotspot: true } }),
    defineField({ name: "screenshotUrl", title: "Fallback Screenshot Path", type: "string" }),
    defineField({
      name: "visualTheme",
      title: "Frame Color Theme",
      type: "string",
      options: {
        list: ["gold", "charcoal", "blue", "emerald", "orange", "purple", "forest"],
      },
      initialValue: "charcoal",
    }),
    defineField({ name: "tag", title: "Tag Label", type: "string", initialValue: "Website" }),
    defineField({ name: "order", title: "Display Order", type: "number", initialValue: 10 }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
});
