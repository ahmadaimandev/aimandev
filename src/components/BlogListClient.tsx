"use client";

import { motion } from "framer-motion";
import BlogCard from "@/components/BlogCard";

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: string;
  publishedAt: string;
  tags?: string[];
}

const PLACEHOLDER_POSTS: Post[] = [
  {
    _id: "1",
    title: "Building a Portfolio with Next.js and Sanity",
    slug: "building-portfolio-nextjs-sanity",
    excerpt:
      "A step-by-step guide to creating a modern portfolio website using Next.js, Tailwind CSS, and Sanity as a headless CMS.",
    publishedAt: "2025-10-12T00:00:00Z",
    tags: ["Next.js", "Sanity", "Tutorial"],
  },
  {
    _id: "2",
    title: "Why I Switched to Full-Stack Development",
    slug: "why-i-switched-to-fullstack",
    excerpt:
      "My journey from frontend-only development to becoming a fullstack developer, and why it was the best decision of my career.",
    publishedAt: "2025-09-05T00:00:00Z",
    tags: ["Career", "Fullstack", "Personal"],
  },
  {
    _id: "3",
    title: "10 VS Code Extensions Every Developer Needs",
    slug: "10-vs-code-extensions",
    excerpt:
      "A curated list of VS Code extensions that have significantly improved my productivity and coding experience.",
    publishedAt: "2025-07-20T00:00:00Z",
    tags: ["Tools", "VS Code", "Productivity"],
  },
];

export default function BlogListClient({
  initialPosts,
}: {
  initialPosts?: Post[];
}) {
  const posts = initialPosts ?? PLACEHOLDER_POSTS;

  return (
    <section className="border-t border-border-soft pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-gray">
            Blog
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Thoughts &amp; stories.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray">
            Tutorials, career reflections, and things I&apos;ve learned along the way.
          </p>
        </motion.div>

        {/* Post grid */}
        <div className="grid gap-10 md:grid-cols-2">
          {posts.map((post) => (
            <BlogCard
              key={post._id}
              title={post.title}
              slug={post.slug}
              excerpt={post.excerpt}
              coverImage={post.coverImage}
              publishedAt={post.publishedAt}
              tags={post.tags}
            />
          ))}
        </div>

        {posts.length === 0 && (
          <p className="py-20 text-center text-gray">
            No blog posts yet. Check back soon!
          </p>
        )}
      </div>
    </section>
  );
}
