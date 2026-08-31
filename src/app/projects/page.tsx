import type { Metadata } from "next";
import ProjectsPageClient from "@/components/ProjectsPageClient";
import { sanityClient, urlFor } from "@/lib/sanity";
import { PROJECTS_QUERY } from "@/lib/queries";
import type { SanityImageSource } from "@sanity/image-url";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected portfolio projects — web applications and design work.",
};

export const revalidate = 60;

interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: SanityImageSource;
  tags?: string[];
}

interface ProjectView {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: string;
  tags?: string[];
}

function getCoverUrl(image: SanityImageSource): string {
  return urlFor(image).width(600).height(420).url();
}

async function getProjects(): Promise<ProjectView[] | undefined> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return undefined;
    const raw = await sanityClient.fetch<Project[]>(PROJECTS_QUERY);
    return raw.map((p) => ({
      ...p,
      coverImage: p.coverImage ? getCoverUrl(p.coverImage) : undefined,
    }));
  } catch {
    return undefined;
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return <ProjectsPageClient initialProjects={projects} />;
}
