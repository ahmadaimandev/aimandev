import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { about } from "./schemaTypes/about";
import { homepage } from "./schemaTypes/homepage";
import { project } from "./schemaTypes/project";
import { post } from "./schemaTypes/post";

export default defineConfig({
  name: "portfolio",
  title: "Portfolio",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "",
  dataset: "production",
  plugins: [structureTool()],
  schema: {
    types: [about, homepage, project, post],
  },
});
