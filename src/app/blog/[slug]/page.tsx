import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { sanityClient } from "@/lib/sanity";
import { POST_BY_SLUG_QUERY } from "@/lib/queries";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/lib/sanity";
import { estimateReadTime } from "@/lib/utils";

export const revalidate = 60;

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: SanityImageSource;
  publishedAt: string;
  tags?: string[];
  body?: PortableTextBlock[];
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getCoverUrl(image: SanityImageSource): string {
  return urlFor(image).width(1200).height(675).url();
}

async function getPost(slug: string): Promise<Post | null> {
  try {
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    if (!projectId) return null;
    return await sanityClient.fetch(POST_BY_SLUG_QUERY, { slug });
  } catch {
    return null;
  }
}

const PLACEHOLDER_POSTS: Record<string, Post> = {
  "building-portfolio-nextjs-sanity": {
    _id: "1",
    title: "Building a Portfolio with Next.js and Sanity",
    slug: "building-portfolio-nextjs-sanity",
    excerpt:
      "A step-by-step guide to creating a modern portfolio website using Next.js, Tailwind CSS, and Sanity as a headless CMS.",
    publishedAt: "2025-10-12T00:00:00Z",
    tags: ["Next.js", "Sanity", "Tutorial"],
    body: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "Creating a portfolio website that truly represents your work can be challenging. In this post, I walk through how I built this very site using Next.js, Tailwind CSS, and Sanity as a headless CMS.",
          },
        ],
      },
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "The combination of Next.js for performance, Tailwind for rapid styling, and Sanity for content management creates a powerful stack that's both developer-friendly and easy to maintain.",
          },
        ],
      },
    ],
  },
  "why-i-switched-to-fullstack": {
    _id: "2",
    title: "Why I Switched to Full-Stack Development",
    slug: "why-i-switched-to-fullstack",
    excerpt:
      "My journey from frontend-only development to becoming a fullstack developer, and why it was the best decision of my career.",
    publishedAt: "2025-09-05T00:00:00Z",
    tags: ["Career", "Fullstack", "Personal"],
    body: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "For the longest time, I considered myself strictly a frontend developer. I loved the visual side of things — making interfaces look beautiful and feel responsive. But something was missing.",
          },
        ],
      },
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "The turning point came when I realized that understanding the full picture — from database to UI — made me a fundamentally better developer. Here's why I made the switch and how it changed everything.",
          },
        ],
      },
    ],
  },
  "10-vs-code-extensions": {
    _id: "3",
    title: "10 VS Code Extensions Every Developer Needs",
    slug: "10-vs-code-extensions",
    excerpt:
      "A curated list of VS Code extensions that have significantly improved my productivity and coding experience.",
    publishedAt: "2025-07-20T00:00:00Z",
    tags: ["Tools", "VS Code", "Productivity"],
    body: [
      {
        _type: "block",
        children: [
          {
            _type: "span",
            text: "VS Code is already a fantastic code editor out of the box, but the right extensions can supercharge your workflow. Here are my top 10 picks that I use daily.",
          },
        ],
      },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug) ?? PLACEHOLDER_POSTS[slug];
  return {
    title: post?.title ?? "Blog Post",
    description: post?.excerpt,
  };
}

export async function generateStaticParams() {
  return Object.keys(PLACEHOLDER_POSTS).map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = (await getPost(slug)) ?? PLACEHOLDER_POSTS[slug];

  if (!post) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold text-charcoal">
            Post Not Found
          </h1>
          <Link
            href="/blog"
            className="text-sm font-medium text-mint-dark hover:underline"
          >
            &larr; Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  const coverUrl = post.coverImage ? getCoverUrl(post.coverImage) : null;

  return (
    <section className="border-t border-border-soft pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-6">
        {/* Back link */}
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray transition-colors hover:text-charcoal"
        >
          <ArrowLeft size={16} />
          All Posts
        </Link>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-mint-light px-3 py-1 text-xs font-medium text-mint-dark"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
          {post.title}
        </h1>

        {/* Date + read time */}
        <p className="mt-3 text-sm text-gray">
          {formatDate(post.publishedAt)}
          {post.body && <> · {estimateReadTime(post.body)}</>}
        </p>

        {/* Cover image */}
        {coverUrl && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-border-soft">
            <Image
              src={coverUrl}
              alt={post.title}
              width={1200}
              height={675}
              className="w-full object-cover"
              priority
            />
          </div>
        )}

        {/* Body */}
        {post.body && post.body.length > 0 && (
          <div className="prose prose-lg mt-12 max-w-none">
            <PortableText
              value={post.body}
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
      </div>
    </section>
  );
}
