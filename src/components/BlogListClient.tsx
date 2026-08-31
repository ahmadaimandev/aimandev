"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { estimateReadTime } from "@/lib/utils";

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

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogListClient({
  initialPosts,
}: {
  initialPosts?: Post[];
}) {
  const posts = initialPosts ?? PLACEHOLDER_POSTS;
  const [featured, ...rest] = posts;

  return (
    <section className="border-t border-border-soft pt-24 pb-24">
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

        {!featured && (
          <p className="py-20 text-center text-gray">
            No blog posts yet. Check back soon!
          </p>
        )}

        {featured && (
          <>
            {/* Featured post */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`${rest.length > 0 ? "mb-16 border-b border-border-soft pb-16" : "mb-16"}`}
            >
              <Link
                href={`/blog/${featured.slug}`}
                className="card-group grid gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="card-img-wrap overflow-hidden rounded-2xl border border-border-soft lg:col-span-6">
                  {featured.coverImage ? (
                    <Image
                      src={featured.coverImage}
                      alt={featured.title}
                      width={700}
                      height={500}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-background text-sm text-gray">
                      No image
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">
                    Latest
                  </span>
                  <div className="mt-3 flex items-center gap-3 text-xs text-gray">
                    <time dateTime={featured.publishedAt}>
                      {formatDate(featured.publishedAt)}
                    </time>
                    <span>·</span>
                    <span>{estimateReadTime()}</span>
                  </div>
                  <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-charcoal md:text-4xl">
                    {featured.title}
                  </h2>
                  {featured.excerpt && (
                    <p className="mt-4 line-clamp-3 text-lg leading-relaxed text-gray">
                      {featured.excerpt}
                    </p>
                  )}
                  {featured.tags && featured.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {featured.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-background px-2.5 py-0.5 text-xs text-gray"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal transition-all group-hover:gap-2.5">
                    Read More
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* More posts */}
            {rest.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="text-xs font-bold uppercase tracking-widest text-gray">
                  More Posts
                </span>
                <div className="mt-6 border-t border-border-soft">
                  {rest.map((post) => (
                    <Link
                      key={post._id}
                      href={`/blog/${post.slug}`}
                      className="card-group group flex items-center justify-between gap-4 border-b border-border-soft py-6 transition-colors hover:bg-background/60"
                    >
                      <div className="min-w-0">
                        <time className="text-xs text-gray">
                          {formatDate(post.publishedAt)}
                        </time>
                        <h3 className="mt-1 truncate text-xl font-bold text-charcoal transition-colors group-hover:text-mint-dark">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="mt-1 line-clamp-1 text-sm text-gray">
                            {post.excerpt}
                          </p>
                        )}
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-gray transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-charcoal"
                      />
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
