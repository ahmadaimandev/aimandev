"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage?: string;
  tags?: string[];
}

export default function ProjectCard({
  title,
  slug,
  category,
  description,
  coverImage,
  tags = [],
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/projects/${slug}`} className="card-group block">
        <div className="card-img-wrap mb-4 overflow-hidden rounded-2xl border border-border-soft">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={title}
              width={600}
              height={420}
              className="aspect-[6/4] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[6/4] items-center justify-center bg-gray-100 text-sm text-gray">
              No image
            </div>
          )}
        </div>
        <div className="flex items-start justify-between">
          <div>
            <span className="text-sm text-gray">{category === "web" ? "Web Application" : "Design"}</span>
            <h3 className="mt-1 text-xl font-bold text-charcoal">{title}.</h3>
            <p className="mt-1 text-sm text-gray line-clamp-2">{description}</p>
            {tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {tags.slice(0, 4).map((tag) => (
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
