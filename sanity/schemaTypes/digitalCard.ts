import { defineType, defineField } from "sanity";

export const digitalCard = defineType({
  name: "digitalCard",
  title: "Digital Card",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
    }),
    defineField({
      name: "company",
      title: "Company",
      type: "string",
    }),
    defineField({
      name: "phone",
      title: "Phone",
      description: "Include country code, e.g. +60193608709",
      type: "string",
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number",
      description: "Digits only, no + or spaces, e.g. 60193608709. Leave empty to use Phone.",
      type: "string",
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "string",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Digital Card" };
    },
  },
});
