"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";

interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: string;
  tags?: string[];
}

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: string;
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

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function FeaturedWorkAndPosts({
  projects = [],
  posts = [],
}: FeaturedWorkAndPostsProps) {
  return (
    <section className="border-t border-border-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Work — primary, larger */}
          <div className="lg:col-span-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={0}
              variants={fadeUp}
              className="mb-8 flex flex-wrap items-end justify-between gap-4"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray">
                  Selected Work
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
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
            </motion.div>

            {projects.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {projects.map((project, i) => (
                  <motion.div
                    key={project._id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i + 1}
                    variants={fadeUp}
                  >
                    <ProjectCard
                      title={project.title}
                      slug={project.slug}
                      description={project.description}
                      coverImage={project.coverImage}
                      tags={project.tags}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="bento-card rounded-2xl bg-white-pure py-16 text-center text-gray">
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
          </div>

          {/* Writing — secondary, compact */}
          <div className="lg:col-span-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={0}
              variants={fadeUp}
              className="mb-8"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-gray">
                Recent Posts
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                From the blog.
              </h2>
            </motion.div>

            {posts.length > 0 ? (
              <div className="border-t border-border-soft">
                {posts.map((post, i) => (
                  <motion.div
                    key={post._id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={i + 1}
                    variants={fadeUp}
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="card-group group flex items-start justify-between gap-3 border-b border-border-soft py-5"
                    >
                      <div className="min-w-0">
                        <time className="text-xs text-gray">
                          {formatDate(post.publishedAt)}
                        </time>
                        <h3 className="mt-1 font-bold leading-snug text-charcoal transition-colors group-hover:text-mint-dark">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="mt-1 line-clamp-1 text-sm text-gray">
                            {post.excerpt}
                          </p>
                        )}
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="mt-1 shrink-0 text-gray transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal"
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="bento-card rounded-2xl bg-white-pure py-16 text-center text-gray">
                No posts yet. Check back soon!
              </p>
            )}

            {posts.length > 0 && (
              <Link
                href="/blog"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark"
              >
                Read All Posts
                <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
