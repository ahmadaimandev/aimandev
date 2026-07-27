import { sanityClient } from "@/lib/sanity";
import {
  HOMEPAGE_QUERY,
  ABOUT_HOMEPAGE_QUERY,
  PROJECTS_QUERY,
  POSTS_QUERY,
} from "@/lib/queries";
import HomePageClient from "@/components/HomePageClient";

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
  category: string;
  description: string;
  tags?: string[];
}

interface PostData {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  tags?: string[];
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

async function getProjects(): Promise<ProjectData[]> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return [];
    const all = await sanityClient.fetch<ProjectData[]>(PROJECTS_QUERY);
    return all.slice(0, 2);
  } catch {
    return [];
  }
}

async function getPosts(): Promise<PostData[]> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return [];
    const all = await sanityClient.fetch<PostData[]>(POSTS_QUERY);
    return all.slice(0, 3);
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
