import { defineType, defineField } from "sanity";

export const homepage = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({
      name: "heroBadge",
      title: "Hero Badge Text",
      type: "string",
    }),
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
    }),
    defineField({
      name: "heroSubtext",
      title: "Hero Subtext",
      type: "text",
    }),
    defineField({
      name: "philosophyQuote",
      title: "Philosophy Quote",
      type: "text",
    }),
    defineField({
      name: "philosophyBody",
      title: "Philosophy Body",
      type: "text",
    }),
    defineField({
      name: "philosophyAuthor",
      title: "Philosophy Author",
      type: "string",
    }),
    defineField({
      name: "processSteps",
      title: "Process Steps",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", title: "Title" }),
            defineField({ name: "description", type: "text", title: "Description" }),
            defineField({
              name: "icon",
              type: "string",
              title: "Icon",
              options: {
                list: [
                  { title: "Search", value: "Search" },
                  { title: "Palette", value: "Palette" },
                  { title: "Code", value: "Code" },
                  { title: "Rocket", value: "Rocket" },
                ],
              },
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "workplaces",
      title: "Workplaces",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "name", type: "string", title: "Name" }),
            defineField({ name: "abbr", type: "string", title: "Abbreviation" }),
            defineField({ name: "logo", type: "image", title: "Logo", options: { hotspot: true } }),
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Homepage" };
    },
  },
});
