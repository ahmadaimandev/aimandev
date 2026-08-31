import type { Metadata } from "next";
import BlogListClient from "@/components/BlogListClient";
import { sanityClient, urlFor } from "@/lib/sanity";
import { POSTS_QUERY } from "@/lib/queries";
import type { SanityImageSource } from "@sanity/image-url";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Tutorials, career reflections, and things I've learned along the way.",
};

export const revalidate = 60;

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: SanityImageSource;
  publishedAt: string;
  tags?: string[];
}

interface PostView {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: string;
  publishedAt: string;
  tags?: string[];
}

function getCoverUrl(image: SanityImageSource): string {
  return urlFor(image).width(600).height(340).url();
}

async function getPosts(): Promise<PostView[] | undefined> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return undefined;
    const raw = await sanityClient.fetch<Post[]>(POSTS_QUERY);
    return raw.map((p) => ({
      ...p,
      coverImage: p.coverImage ? getCoverUrl(p.coverImage) : undefined,
    }));
  } catch {
    return undefined;
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return <BlogListClient initialPosts={posts} />;
}
