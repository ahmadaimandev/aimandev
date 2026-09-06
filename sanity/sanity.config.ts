import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { about } from "./schemaTypes/about";
import { homepage } from "./schemaTypes/homepage";
import { project } from "./schemaTypes/project";
import { post } from "./schemaTypes/post";
import { siteSettings } from "./schemaTypes/siteSettings";
import { contact } from "./schemaTypes/contact";
import { digitalCard } from "./schemaTypes/digitalCard";

export default defineConfig({
  name: "portfolio",
  title: "Portfolio",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
  dataset: "production",
  plugins: [structureTool()],
  schema: {
    types: [about, homepage, project, post, siteSettings, contact, digitalCard],
  },
});
