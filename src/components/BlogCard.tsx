"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { estimateReadTime } from "@/lib/utils";

interface BlogCardProps {
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: string;
  publishedAt: string;
  tags?: string[];
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogCard({
  title,
  slug,
  excerpt,
  coverImage,
  publishedAt,
  tags,
}: BlogCardProps) {
  const safeTags = tags ?? [];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/blog/${slug}`} className="card-group block">
        <div className="card-img-wrap mb-4 overflow-hidden rounded-2xl border border-border-soft">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={title}
              width={600}
              height={340}
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[16/9] items-center justify-center bg-gray-100 text-sm text-gray">
              No image
            </div>
          )}
        </div>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-3 text-xs text-gray">
              <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
              <span>·</span>
              <span>{estimateReadTime()}</span>
            </div>
            <h3 className="text-xl font-bold text-charcoal">{title}</h3>
            {excerpt && (
              <p className="mt-1.5 text-sm text-gray line-clamp-2">{excerpt}</p>
            )}
            {safeTags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {safeTags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="arrow-btn shrink-0">
            <ArrowRight size={18} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
