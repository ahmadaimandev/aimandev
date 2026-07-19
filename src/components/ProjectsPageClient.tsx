"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";

interface Project {
  _id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage?: string;
  tags?: string[];
}

const PLACEHOLDER_PROJECTS: Project[] = [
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
  {
    _id: "3",
    title: "E-Commerce Platform",
    slug: "ecommerce-platform",
    category: "web",
    description:
      "Full-stack e-commerce solution with payment integration, inventory management, and analytics.",
    tags: ["React", "Node.js", "GraphQL"],
  },
  {
    _id: "4",
    title: "Creative Agency Rebrand",
    slug: "creative-agency-rebrand",
    category: "design",
    description:
      "Complete visual identity overhaul for a leading creative agency, including web presence.",
    tags: ["Branding", "UI/UX", "Motion Design"],
  },
];

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Web Apps", value: "web" },
  { label: "Design", value: "design" },
] as const;

export default function ProjectsPageClient({
  initialProjects,
}: {
  initialProjects?: Project[];
}) {
  const projects = initialProjects ?? PLACEHOLDER_PROJECTS;
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="border-t border-border-soft bg-white-pure py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gray">
              Selected Work
            </span>
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              Aesthetics meet function.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-gray">
              Web apps, design systems, and things I&apos;ve built.
            </p>
          </div>
          <div className="flex gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  activeFilter === f.value
                    ? "bg-white-pure text-charcoal shadow-sm"
                    : "text-gray hover:text-charcoal"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project grid */}
        <div className="grid gap-10 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard
              key={project._id}
              title={project.title}
              slug={project.slug}
              category={project.category}
              description={project.description}
              coverImage={project.coverImage}
              tags={project.tags}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-gray">
            {activeFilter === "all"
              ? "No projects yet. Check back soon!"
              : "No projects found in this category."}
          </p>
        )}
      </div>
    </section>
  );
}
