import type { Metadata } from "next";
import BlogListClient from "@/components/BlogListClient";
import { sanityClient } from "@/lib/sanity";
import { POSTS_QUERY } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Tutorials, career reflections, and things I've learned along the way.",
};

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: string;
  publishedAt: string;
  tags?: string[];
}

async function getPosts(): Promise<Post[] | undefined> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return undefined;
    return await sanityClient.fetch(POSTS_QUERY);
  } catch {
    return undefined;
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return <BlogListClient initialPosts={posts} />;
}
