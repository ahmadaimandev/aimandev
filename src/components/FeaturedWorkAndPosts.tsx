"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";

interface Project {
  _id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  tags?: string[];
}

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  tags?: string[];
}

interface FeaturedWorkAndPostsProps {
  projects?: Project[];
  posts?: Post[];
}

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export default function FeaturedWorkAndPosts({
  projects = [],
  posts = [],
}: FeaturedWorkAndPostsProps) {
  return (
    <section className="border-t border-border-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left card — Featured Projects (7 cols) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="bento-card rounded-2xl bg-white-pure p-8 lg:col-span-7"
          >
            <div className="mb-8 flex items-end justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray">
                  Selected Work
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                  A few projects I&apos;m proud of.
                </h2>
              </div>
              {projects.length > 0 && (
                <Link
                  href="/projects"
                  className="hidden items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark md:inline-flex"
                >
                  View All
                  <ArrowRight size={14} />
                </Link>
              )}
            </div>

            {projects.length > 0 ? (
              <div className="space-y-6">
                {projects.map((project) => (
                  <ProjectCard
                    key={project._id}
                    title={project.title}
                    slug={project.slug}
                    category={project.category}
                    description={project.description}
                    tags={project.tags}
                  />
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-gray">
                No projects yet. Check back soon!
              </p>
            )}

            <Link
              href="/projects"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark md:hidden"
            >
              View All Projects
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Right card — Recent Posts (5 cols) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="bento-card rounded-2xl bg-white-pure p-8 lg:col-span-5"
          >
            <div className="mb-8 flex items-end justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray">
                  Recent Posts
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                  From the blog.
                </h2>
              </div>
              {posts.length > 0 && (
                <Link
                  href="/blog"
                  className="hidden items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark md:inline-flex"
                >
                  Read All
                  <ArrowRight size={14} />
                </Link>
              )}
            </div>

            {posts.length > 0 ? (
              <div className="space-y-6">
                {posts.map((post) => (
                  <BlogCard
                    key={post._id}
                    title={post.title}
                    slug={post.slug}
                    excerpt={post.excerpt}
                    publishedAt={post.publishedAt}
                    tags={post.tags}
                  />
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-gray">
                No posts yet. Check back soon!
              </p>
            )}

            <Link
              href="/blog"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark md:hidden"
            >
              Read All Posts
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
