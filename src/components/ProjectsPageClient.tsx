"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";

const ITEMS_PER_PAGE = 4;

interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: string;
  tags?: string[];
}

const PLACEHOLDER_PROJECTS: Project[] = [
  {
    _id: "1",
    title: "SaaS Interface Layer",
    slug: "saas-interface-layer",
    description:
      "A modern SaaS dashboard with clean data visualization and intuitive navigation patterns.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    _id: "2",
    title: "Aura Design System",
    slug: "aura-design-system",
    description:
      "A comprehensive design system built for scalable, consistent UI across multiple platforms.",
    tags: ["Figma", "Design System", "Prototyping"],
  },
  {
    _id: "3",
    title: "E-Commerce Platform",
    slug: "ecommerce-platform",
    description:
      "Full-stack e-commerce solution with payment integration, inventory management, and analytics.",
    tags: ["React", "Node.js", "GraphQL"],
  },
  {
    _id: "4",
    title: "Creative Agency Rebrand",
    slug: "creative-agency-rebrand",
    description:
      "Complete visual identity overhaul for a leading creative agency, including web presence.",
    tags: ["Branding", "UI/UX", "Motion Design"],
  },
];

export default function ProjectsPageClient({
  initialProjects,
}: {
  initialProjects?: Project[];
}) {
  const projects = initialProjects ?? PLACEHOLDER_PROJECTS;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(projects.length / ITEMS_PER_PAGE));
  const paginated = projects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <section className="border-t border-border-soft bg-white-pure py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-gray">
            Selected Work
          </span>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Aesthetics meet function.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-gray">
            Web apps, design systems, and things I&apos;ve built.
          </p>
        </motion.div>

        {/* Project index */}
        <div className="border-t border-border-soft">
          {paginated.map((project, i) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group flex items-center gap-6 border-b border-border-soft py-7 transition-colors hover:bg-background/60"
              >
                <span className="w-8 shrink-0 font-mono text-sm text-gray">
                  {String((currentPage - 1) * ITEMS_PER_PAGE + i + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-2xl font-bold tracking-tight text-charcoal transition-colors group-hover:text-mint-dark md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-sm text-gray">
                    {project.description}
                  </p>
                </div>

                <div className="hidden shrink-0 flex-wrap justify-end gap-1.5 sm:flex sm:max-w-[160px]">
                  {(project.tags ?? []).slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border-soft px-2.5 py-1 text-[11px] font-medium text-charcoal"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover preview thumbnail */}
                <div className="hidden shrink-0 overflow-hidden lg:block">
                  <div className="w-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:w-32 group-hover:opacity-100">
                    <div className="h-20 w-32 overflow-hidden rounded-lg border border-border-soft bg-background">
                      {project.coverImage ? (
                        <Image
                          src={project.coverImage}
                          alt={project.title}
                          width={128}
                          height={80}
                          className="h-full w-full object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[10px] text-gray">
                          No image
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-gray transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-charcoal"
                />
              </Link>
            </motion.div>
          ))}
        </div>

        {projects.length === 0 && (
          <p className="py-20 text-center text-gray">
            No projects yet. Check back soon!
          </p>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-between">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft size={14} />
              Previous
            </button>
            <span className="text-sm text-gray">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors hover:text-mint-dark disabled:pointer-events-none disabled:opacity-30"
            >
              Next
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
