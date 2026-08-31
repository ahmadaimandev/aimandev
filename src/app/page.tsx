import { sanityClient, urlFor } from "@/lib/sanity";
import {
  HOMEPAGE_QUERY,
  ABOUT_HOMEPAGE_QUERY,
  PROJECTS_QUERY,
  POSTS_QUERY,
} from "@/lib/queries";
import type { SanityImageSource } from "@sanity/image-url";
import HomePageClient from "@/components/HomePageClient";

export const revalidate = 60;

interface HomepageData {
  heroBadge?: string;
  heroHeadline?: string;
  heroSubtext?: string;
  philosophyQuote?: string;
  philosophyBody?: string;
  philosophyAuthor?: string;
  processSteps?: {
    title?: string;
    description?: string;
    icon?: string;
  }[];
  workplaces?: {
    name?: string;
    abbr?: string;
    logo?: string;
  }[];
}

interface AboutHomepageData {
  skills?: {
    category?: string;
    items?: string[];
  }[];
  stats?: {
    number?: string;
    label?: string;
  }[];
}

interface ProjectData {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: SanityImageSource;
  tags?: string[];
}

interface ProjectView extends Omit<ProjectData, "coverImage"> {
  coverImage?: string;
}

interface PostData {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: SanityImageSource;
  publishedAt: string;
  tags?: string[];
}

interface PostView extends Omit<PostData, "coverImage"> {
  coverImage?: string;
}

function getCoverUrl(image: SanityImageSource): string {
  return urlFor(image).width(600).height(420).url();
}

async function getHomepageData(): Promise<HomepageData> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return {};
    return (await sanityClient.fetch(HOMEPAGE_QUERY)) || {};
  } catch {
    return {};
  }
}

async function getAboutData(): Promise<AboutHomepageData> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return {};
    return (await sanityClient.fetch(ABOUT_HOMEPAGE_QUERY)) || {};
  } catch {
    return {};
  }
}

async function getProjects(): Promise<ProjectView[]> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return [];
    const all = await sanityClient.fetch<ProjectData[]>(PROJECTS_QUERY);
    return all.slice(0, 2).map((p) => ({
      ...p,
      coverImage: p.coverImage ? getCoverUrl(p.coverImage) : undefined,
    }));
  } catch {
    return [];
  }
}

async function getPosts(): Promise<PostView[]> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return [];
    const all = await sanityClient.fetch<PostData[]>(POSTS_QUERY);
    return all.slice(0, 3).map((p) => ({
      ...p,
      coverImage: p.coverImage ? getCoverUrl(p.coverImage) : undefined,
    }));
  } catch {
    return [];
  }
}

export default async function Home() {
  const [hero, about, projects, posts] = await Promise.all([
    getHomepageData(),
    getAboutData(),
    getProjects(),
    getPosts(),
  ]);

  return (
    <HomePageClient hero={hero} about={about} projects={projects} posts={posts} />
  );
}
