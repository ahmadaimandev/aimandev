"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";

const FEATURED_PROJECTS = [
  {
    _id: "1",
    title: "SaaS Interface Layer",
    slug: "saas-interface-layer",
    category: "web",
    description:
      "A modern SaaS dashboard with clean data visualization and intuitive navigation patterns.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    _id: "2",
    title: "Aura Design System",
    slug: "aura-design-system",
    category: "design",
    description:
      "A comprehensive design system built for scalable, consistent UI across multiple platforms.",
    tags: ["Figma", "Design System", "Prototyping"],
  },
];

const RECENT_POSTS = [
  {
    _id: "1",
    title: "Building a Portfolio with Next.js and Sanity",
    slug: "building-portfolio-nextjs-sanity",
    excerpt:
      "A step-by-step guide to creating a modern portfolio website using Next.js, Tailwind CSS, and Sanity.",
    publishedAt: "2025-10-12T00:00:00Z",
    tags: ["Next.js", "Sanity", "Tutorial"],
  },
  {
    _id: "2",
    title: "Why I Switched to Full-Stack Development",
    slug: "why-i-switched-to-fullstack",
    excerpt:
      "My journey from frontend-only development to becoming a fullstack developer.",
    publishedAt: "2025-09-05T00:00:00Z",
    tags: ["Career", "Fullstack", "Personal"],
  },
  {
    _id: "3",
    title: "10 VS Code Extensions Every Developer Needs",
    slug: "10-vs-code-extensions",
    excerpt:
      "A curated list of VS Code extensions that have significantly improved my productivity.",
    publishedAt: "2025-07-20T00:00:00Z",
    tags: ["Tools", "VS Code", "Productivity"],
  },
];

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

export default function FeaturedWorkAndPosts() {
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
              <Link
                href="/projects"
                className="hidden items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark md:inline-flex"
              >
                View All
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="space-y-6">
              {FEATURED_PROJECTS.map((project) => (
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
              <Link
                href="/blog"
                className="hidden items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark md:inline-flex"
              >
                Read All
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="space-y-6">
              {RECENT_POSTS.map((post) => (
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
