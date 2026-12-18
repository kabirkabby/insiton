import { defineField, defineType } from "sanity";

export const reviewType = defineType({
  name: "review",
  title: "Client Reviews",
  type: "document",
  fields: [
    defineField({ name: "quote", title: "Quote", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "authorName", title: "Author Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "authorRole", title: "Author Role", type: "string", validation: (r) => r.required() }),
    defineField({ name: "companyName", title: "Company Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "rating", title: "Rating (1-5)", type: "number", initialValue: 5 }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: true }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 10 }),
  ],
});

export const faqType = defineType({
  name: "faq",
  title: "FAQs",
  type: "document",
  fields: [
    defineField({ name: "question", title: "Question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", title: "Answer", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["home", "services", "pricing", "contact"] },
      initialValue: "home",
    }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 10 }),
  ],
});

export const teamMemberType = defineType({
  name: "teamMember",
  title: "Team Members",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role", type: "string", validation: (r) => r.required() }),
    defineField({ name: "bio", title: "Short Bio", type: "text", rows: 2 }),
    defineField({ name: "portrait", title: "Portrait", type: "image", options: { hotspot: true } }),
    defineField({ name: "imageUrl", title: "Fallback Image Path", type: "string" }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 10 }),
  ],
});
