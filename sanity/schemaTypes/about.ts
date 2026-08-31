import { defineType, defineField } from "sanity";

export const about = defineType({
  name: "about",
  title: "About",
  type: "document",
  fields: [
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
    }),
    defineField({
      name: "philosophy",
      title: "Philosophy / Bio",
      type: "text",
    }),
    defineField({
      name: "stats",
      title: "Stats",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "number", type: "string", title: "Number" }),
            defineField({ name: "label", type: "string", title: "Label" }),
          ],
        },
      ],
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "category",
              type: "string",
              title: "Category",
              options: {
                list: [
                  { title: "Tech Stack", value: "tech" },
                  { title: "Design", value: "design" },
                  { title: "DevOps", value: "devops" },
                ],
              },
            }),
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
              title: "Items",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "experience",
      title: "Experience",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "role", type: "string", title: "Role" }),
            defineField({ name: "company", type: "string", title: "Company" }),
            defineField({ name: "period", type: "string", title: "Period" }),
            defineField({ name: "location", type: "string", title: "Location" }),
            defineField({ name: "current", type: "boolean", title: "Current Role" }),
          ],
        },
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "platform", type: "string", title: "Platform" }),
            defineField({ name: "url", type: "url", title: "URL" }),
          ],
        },
      ],
    }),
  ],
});
