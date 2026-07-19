import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { sanityClient, urlFor } from "@/lib/sanity";
import { PROJECT_BY_SLUG_QUERY, PROJECTS_QUERY } from "@/lib/queries";
import type { SanityImageSource } from "@sanity/image-url";

interface ProjectDetail {
  _id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage?: SanityImageSource;
  images?: SanityImageSource[];
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
  body?: PortableTextBlock[];
}

function getCoverUrl(image: SanityImageSource): string {
  return urlFor(image).width(1200).height(675).url();
}

function getGalleryUrl(image: SanityImageSource): string {
  return urlFor(image).width(1200).height(675).url();
}

async function getProject(slug: string): Promise<ProjectDetail | null> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return null;
    return await sanityClient.fetch(PROJECT_BY_SLUG_QUERY, { slug });
  } catch {
    return null;
  }
}

async function getAllProjectSlugs(): Promise<string[]> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return [];
    const projects = await sanityClient.fetch<{ slug: string }[]>(PROJECTS_QUERY);
    return projects.map((p) => p.slug);
  } catch {
    return [];
  }
}

const PLACEHOLDER_PROJECTS: Record<string, ProjectDetail> = {
  "saas-interface-layer": {
    _id: "1",
    title: "SaaS Interface Layer",
    slug: "saas-interface-layer",
    category: "web",
    description:
      "A modern SaaS dashboard designed for clarity and efficiency. Features clean data visualization, responsive layouts, and an intuitive navigation system that scales with complex feature sets.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    body: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "This project was born from the need to simplify complex SaaS dashboards. I focused on creating a modular component system that allows teams to compose dashboards without sacrificing visual consistency.",
          },
        ],
      },
    ],
  },
  "aura-design-system": {
    _id: "2",
    title: "Aura Design System",
    slug: "aura-design-system",
    category: "design",
    description:
      "A comprehensive design system built for scalable, consistent UI across multiple platforms. Includes token definitions, component libraries, and usage guidelines.",
    tags: ["Figma", "Design System", "Prototyping"],
    liveUrl: "https://example.com",
    body: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Aura was designed to be the single source of truth for product teams. Every color, spacing unit, and component behavior is documented and codified for seamless developer handoff.",
          },
        ],
      },
    ],
  },
  "ecommerce-platform": {
    _id: "3",
    title: "E-Commerce Platform",
    slug: "ecommerce-platform",
    category: "web",
    description:
      "Full-stack e-commerce solution with payment integration, inventory management, and real-time analytics dashboard for store owners.",
    tags: ["React", "Node.js", "GraphQL", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  "creative-agency-rebrand": {
    _id: "4",
    title: "Creative Agency Rebrand",
    slug: "creative-agency-rebrand",
    category: "design",
    description:
      "Complete visual identity overhaul for a leading creative agency, including logo redesign, brand guidelines, and a new web presence built in Next.js.",
    tags: ["Branding", "UI/UX", "Motion Design"],
    liveUrl: "https://example.com",
  },
};

export async function generateStaticParams() {
  const sanitySlugs = await getAllProjectSlugs();
  const allSlugs = [
    ...new Set([...sanitySlugs, ...Object.keys(PLACEHOLDER_PROJECTS)]),
  ];
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getProject(slug)) ?? PLACEHOLDER_PROJECTS[slug];
  return {
    title: project?.title ?? "Project",
    description: project?.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = (await getProject(slug)) ?? PLACEHOLDER_PROJECTS[slug];

  if (!project) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold text-charcoal">
            Project Not Found
          </h1>
          <Link
            href="/projects"
            className="text-sm font-medium text-mint-dark hover:underline"
          >
            &larr; Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  const coverUrl = project.coverImage
    ? getCoverUrl(project.coverImage)
    : null;

  return (
    <section className="border-t border-border-soft bg-white-pure pt-24 pb-20">
      <div className="mx-auto max-w-4xl px-6">
        {/* Back link */}
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray transition-colors hover:text-charcoal"
        >
          <ArrowLeft size={16} />
          All Projects
        </Link>

        {/* Header */}
        <div className="mb-8">
          <span className="text-sm text-gray">
            {project.category === "web" ? "Web Application" : "Design"}
          </span>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            {project.title}.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray">
            {project.description}
          </p>
        </div>

        {/* Tags + links */}
        <div className="mb-10 flex flex-wrap items-center gap-4">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border-soft bg-white-pure px-4 py-1.5 text-xs font-medium text-charcoal"
            >
              {tag}
            </span>
          ))}
          <div className="ml-auto flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-charcoal px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-transparent hover:text-charcoal"
              >
                <ExternalLink size={14} />
                Live Site
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-transparent px-5 py-2 text-sm font-semibold text-charcoal transition-all hover:bg-charcoal hover:text-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                Source
              </a>
            )}
          </div>
        </div>

        {/* Cover image */}
        {coverUrl ? (
          <div className="overflow-hidden rounded-2xl border border-border-soft">
            <Image
              src={coverUrl}
              alt={project.title}
              width={1200}
              height={675}
              className="w-full object-cover"
              priority
            />
          </div>
        ) : (
          <div className="flex aspect-video items-center justify-center rounded-2xl border border-border-soft bg-gray-100 text-gray">
            Project preview coming soon
          </div>
        )}

        {/* Body text */}
        {project.body && project.body.length > 0 && (
          <div className="prose prose-lg mt-12 max-w-none">
            <PortableText
              value={project.body}
              components={{
                block: {
                  normal: ({ children }) => (
                    <p className="mb-6 leading-relaxed text-gray">
                      {children}
                    </p>
                  ),
                  h2: ({ children }) => (
                    <h2 className="mt-12 mb-4 text-2xl font-bold text-charcoal">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">
                      {children}
                    </h3>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="my-6 border-l-4 border-mint-dark pl-6 text-gray italic">
                      {children}
                    </blockquote>
                  ),
                },
                marks: {
                  strong: ({ children }) => (
                    <strong className="font-bold text-charcoal">
                      {children}
                    </strong>
                  ),
                  em: ({ children }) => (
                    <em className="italic">{children}</em>
                  ),
                  link: ({ children, value }) => (
                    <a
                      href={value?.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-mint-dark underline underline-offset-4 hover:text-charcoal"
                    >
                      {children}
                    </a>
                  ),
                },
              }}
            />
          </div>
        )}

        {/* Gallery */}
        {project.images && project.images.length > 0 && (
          <div className="mt-12 grid gap-6">
            {project.images.map((img, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-border-soft"
              >
                <Image
                  src={getGalleryUrl(img)}
                  alt={`${project.title} screenshot ${i + 1}`}
                  width={1200}
                  height={675}
                  className="w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
