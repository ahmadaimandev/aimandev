"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface HeroSectionProps {
  badge?: string;
  headline?: string;
  subtext?: string;
}

const DEFAULTS = {
  badge: "Building aesthetic & functional digital products",
  headline: "Design That Captivates. Apps That Perform.",
  subtext:
    "I'm a UI/UX Designer & Full-Stack Developer focused on delivering premium, aesthetically-driven web experiences with smooth interactions and clean code.",
};

export default function HeroSection({
  badge,
  headline,
  subtext,
}: HeroSectionProps) {
  const b = badge || DEFAULTS.badge;
  const h = headline || DEFAULTS.headline;
  const s = subtext || DEFAULTS.subtext;

  const [mainPart, italicPart] = h.includes(". ")
    ? h.split(". ", 2)
    : [h, ""];

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-[-200px] z-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,242,169,0.08)_0%,rgba(248,249,250,0)_70%)]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-soft bg-white-pure px-5 py-2.5 text-sm font-medium shadow-sm"
        >
          <span className="h-2 w-2 rounded-full bg-mint animate-pulse-ring" />
          {b}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-5xl font-bold leading-tight tracking-tight text-charcoal sm:text-6xl md:text-7xl"
        >
          {mainPart}
          {italicPart && (
            <>
              .{" "}
              <span className="font-normal italic text-gray">
                {italicPart}
              </span>
            </>
          )}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-2xl text-lg text-gray"
        >
          {s}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link
            href="/projects"
            className="rounded-full border-2 border-charcoal bg-charcoal px-8 py-3 text-sm font-semibold text-white transition-all hover:border-charcoal hover:bg-transparent hover:text-charcoal"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="rounded-full border-2 border-charcoal bg-transparent px-8 py-3 text-sm font-semibold text-charcoal transition-all hover:bg-charcoal hover:text-white"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
