import type { Metadata } from "next";
import ProjectsPageClient from "@/components/ProjectsPageClient";
import { sanityClient } from "@/lib/sanity";
import { PROJECTS_QUERY } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected portfolio projects — web applications and design work.",
};

interface Project {
  _id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage?: string;
  tags?: string[];
}

async function getProjects(): Promise<Project[] | undefined> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return undefined;
    return await sanityClient.fetch(PROJECTS_QUERY);
  } catch {
    return undefined;
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return <ProjectsPageClient initialProjects={projects} />;
}
