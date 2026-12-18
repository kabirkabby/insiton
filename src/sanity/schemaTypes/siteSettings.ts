import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "studioName", title: "Studio Name", type: "string", initialValue: "Insiton" }),
    defineField({ name: "announcementEnabled", title: "Show Announcement Bar", type: "boolean", initialValue: true }),
    defineField({ name: "announcementBadge", title: "Announcement Badge", type: "string", initialValue: "New" }),
    defineField({
      name: "announcementText",
      title: "Announcement Text",
      type: "string",
      initialValue: "Have a product in mind? Book a free 30-min discovery call",
    }),
    defineField({ name: "announcementHref", title: "Announcement Link", type: "string", initialValue: "https://calendly.com/singhkabir77/30min" }),
    defineField({
      name: "studioStats",
      title: "Studio Stats",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "value", title: "Value", type: "string" },
            { name: "suffix", title: "Suffix", type: "string" },
            { name: "label", title: "Label", type: "string" },
            { name: "detail", title: "Detail", type: "string" },
          ],
        },
      ],
    }),
    defineField({
      name: "pricingPlans",
      title: "Pricing Plans",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "id", title: "ID", type: "string" },
            { name: "name", title: "Plan Name", type: "string" },
            { name: "description", title: "Description", type: "string" },
            { name: "monthlyPrice", title: "Monthly Price", type: "string" },
            { name: "quarterlyPrice", title: "Quarterly Price", type: "string" },
            { name: "isCustom", title: "Custom Pricing?", type: "boolean" },
            { name: "isPopular", title: "Most Popular?", type: "boolean" },
            { name: "features", title: "Features", type: "array", of: [{ type: "string" }] },
            { name: "ctaLabel", title: "CTA Label", type: "string" },
          ],
        },
      ],
    }),
    defineField({ name: "contactEmail", title: "Contact Email", type: "string", initialValue: "hello@insiton.com" }),
    defineField({ name: "contactPhone", title: "Contact Phone", type: "string", initialValue: "+91 99151 66650" }),
    defineField({
      name: "contactAddress",
      title: "Contact Address",
      type: "string",
      initialValue: "New Delhi, India",
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "platform",
              title: "Platform",
              type: "string",
              options: { list: ["x", "linkedin", "dribbble", "instagram"] },
            },
            { name: "url", title: "URL", type: "string" },
          ],
        },
      ],
    }),
  ],
});
