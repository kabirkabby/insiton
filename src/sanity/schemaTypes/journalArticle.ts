import { defineField, defineType } from "sanity";

export const journalArticleType = defineType({
  name: "journalArticle",
  title: "Journal Articles",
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
    defineField({ name: "category", title: "Category", type: "string", validation: (r) => r.required() }),
    defineField({ name: "publishedDate", title: "Published Date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "readTime", title: "Read Time", type: "string", initialValue: "6 min read" }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "authorName", title: "Author Name", type: "string", initialValue: "Marc Vidal" }),
    defineField({ name: "authorRole", title: "Author Role", type: "string", initialValue: "Design Partner" }),
    defineField({
      name: "coverTheme",
      title: "Cover Gradient Theme",
      type: "string",
      options: { list: ["terracotta", "cobalt", "lilac", "emerald", "amber", "slate"] },
      initialValue: "cobalt",
    }),
    defineField({
      name: "bodySections",
      title: "Structured Sections",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "heading", title: "Section Heading", type: "string" },
            { name: "paragraphs", title: "Paragraphs", type: "array", of: [{ type: "text" }] },
          ],
        },
      ],
    }),
    defineField({
      name: "body",
      title: "Rich Body (Portable Text)",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({ name: "featured", title: "Featured Article", type: "boolean", initialValue: false }),
  ],
});
