"use client";

import { motion } from "framer-motion";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  current?: boolean;
}

interface AboutPageClientProps {
  tagline: string;
  headline: string;
  philosophy: string;
  experience: ExperienceItem[];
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

export default function AboutPageClient({
  tagline,
  headline,
  philosophy,
  experience,
}: AboutPageClientProps) {
  const paragraphs = philosophy
    .split("\n\n")
    .filter((p) => p.trim().length > 0);

  return (
    <section className="border-t border-border-soft pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0}
          variants={fadeUp}
          className="mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-gray">
            {tagline}
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl md:text-6xl">
            {headline}
          </h1>
        </motion.div>

        {/* Story section */}
        <motion.div
          initial="hidden"
          animate="visible"
          custom={1}
          variants={fadeUp}
          className="mb-20"
        >
          <div className="space-y-6">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="text-lg leading-relaxed text-gray">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-border-soft" />

        {/* Experience timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
          className="mt-20"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-gray">
            Experience
          </span>
          <h2 className="mt-3 mb-12 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Where I&apos;ve worked.
          </h2>

          <div className="flex flex-col gap-0">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 1}
                variants={fadeUp}
                className="flex gap-6"
              >
                {/* Timeline dot + line */}
                <div className="flex flex-col items-center">
                  <div
                    className={`mt-2 h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                      exp.current
                        ? "border-mint bg-mint shadow-[0_0_10px_rgba(0,242,169,0.5)]"
                        : "border-border-soft bg-white-pure"
                    }`}
                  />
                  {i < experience.length - 1 && (
                    <div className="w-px flex-1 bg-border-soft" />
                  )}
                </div>
                {/* Content */}
                <div
                  className={`pb-10 ${
                    i === experience.length - 1 ? "pb-0" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-bold text-charcoal">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="rounded-full bg-mint-light px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-mint-dark">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-base text-charcoal">{exp.company}</p>
                  <p className="mt-1 text-sm text-gray">
                    {exp.period}
                    {exp.location && ` · ${exp.location}`}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
