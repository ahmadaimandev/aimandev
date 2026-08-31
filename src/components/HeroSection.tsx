"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { EXPERIENCE, WORKPLACES } from "@/lib/constants";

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

const currentRole = EXPERIENCE.find((role) => role.current) ?? EXPERIENCE[0];

function getYearsExperience(): number {
  const years = EXPERIENCE.flatMap((role) =>
    Array.from(role.period.matchAll(/\d{4}/g)).map((m) => parseInt(m[0], 10))
  );
  return new Date().getFullYear() - Math.min(...years);
}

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

  const heroStats = [
    { number: String(WORKPLACES.length), label: "Institutions Served" },
    { number: `${getYearsExperience()}+`, label: "Years Experience" },
  ];

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden pt-28 pb-16 lg:pt-32">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute right-[-160px] top-[-160px] z-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(93,95,239,0.08)_0%,rgba(248,249,250,0)_70%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-14 px-6 lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* Left — headline column */}
        <div className="lg:col-span-7">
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
            className="mb-6 text-5xl font-bold leading-tight tracking-tight text-charcoal sm:text-6xl lg:text-6xl xl:text-7xl"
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
            className="mb-10 max-w-xl text-lg text-gray"
          >
            {s}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4"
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

        {/* Right — credibility panel */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="bento-card rounded-2xl bg-white-pure p-8">
            <span className="text-xs font-bold uppercase tracking-widest text-gray">
              By the Numbers
            </span>
            <div className="mt-6 grid grid-cols-2 divide-x divide-border-soft">
              {heroStats.map((stat) => (
                <div key={stat.label} className="px-4 text-center first:pl-0">
                  <p className="text-4xl font-bold text-amber-dark">
                    {stat.number}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-gray">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-border-soft pt-6">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-mint animate-pulse-ring" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray">
                  Currently
                </span>
              </div>
              <p className="mt-2 text-sm text-charcoal">
                <span className="font-semibold">{currentRole.role}</span> at{" "}
                {currentRole.company}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
