"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SKILLS, STATS } from "@/lib/constants";

interface SkillCategory {
  category?: string;
  items?: string[];
}

interface Stat {
  number?: string;
  label?: string;
}

interface BentoGridProps {
  skills?: SkillCategory[];
  stats?: Stat[];
  philosophyQuote?: string;
  philosophyBody?: string;
  philosophyAuthor?: string;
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

function getSkillsByCategory(
  skills: SkillCategory[],
  category: string
): string[] {
  const found = skills.find((s) =>
    s.category?.trim().toLowerCase().includes(category.toLowerCase())
  );
  return found?.items ?? [];
}

export default function BentoGrid({
  skills: sanitySkills,
  stats: sanityStats,
  philosophyQuote,
  philosophyBody,
  philosophyAuthor,
}: BentoGridProps) {
  const techStackItems = sanitySkills?.length
    ? getSkillsByCategory(sanitySkills, "tech")
    : [];
  const techStack = techStackItems.length > 0 ? techStackItems : SKILLS.techStack;
  const designItems = sanitySkills?.length
    ? getSkillsByCategory(sanitySkills, "design")
    : [];
  const design = designItems.length > 0 ? designItems : SKILLS.design;
  const devopsItems = sanitySkills?.length
    ? getSkillsByCategory(sanitySkills, "devops")
    : [];
  const devops = devopsItems.length > 0 ? devopsItems : SKILLS.devops;
  const stats = sanityStats?.length ? sanityStats : STATS;

  return (
    <section id="about" className="border-t border-border-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          custom={0}
          variants={fadeUp}
          className="mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-gray">
            Profile &amp; Expertise
          </span>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Crafted with care.
          </h2>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Philosophy card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="bento-card flex flex-col justify-between rounded-2xl bg-white-pure p-8 lg:col-span-7"
          >
            <div>
              <Quote className="mb-4 text-mint" size={40} />
              <h3 className="mb-3 text-xl font-bold leading-snug text-charcoal">
                {philosophyQuote ||
                  "My philosophy is simple: minimalism doesn\u2019t mean empty \u2014 it means enough."}
              </h3>
              <p className="text-gray">
                {philosophyBody ||
                  "I believe every pixel must serve a purpose. The combination of UI/UX design understanding and technical coding expertise allows me to build products with zero compromise on quality."}
              </p>
            </div>
            <div className="mt-6 border-t border-border-soft pt-4">
              <span className="text-sm font-bold text-charcoal">
                {philosophyAuthor || "AimanDev \u2014 Developer &amp; Designer"}
              </span>
            </div>
          </motion.div>

          {/* Stats + Connect column */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              variants={fadeUp}
              className="bento-card flex flex-col gap-6 rounded-2xl bg-mint-light p-8"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">
                Achievements
              </span>
              <div className="text-center">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <h2 className="mb-1 text-5xl font-bold text-amber-dark">
                      {stat.number}
                    </h2>
                    <p className="font-medium text-charcoal">{stat.label}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray text-center">
                Transforming Ideas Into Functional Solutions
              </p>
            </motion.div>

            {/* Focus card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2.5}
              variants={fadeUp}
              className="bento-card flex flex-1 flex-col justify-between rounded-2xl bg-white-pure p-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-gray">
                Focus
              </span>
              <p className="mt-4 text-sm leading-relaxed text-gray">
                Internal systems, workflow automation, and web experiences —
                built for institutions that can&apos;t afford downtime.
              </p>
            </motion.div>
          </div>

          {/* Tech Stack card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={3}
            variants={fadeUp}
            className="bento-card rounded-2xl bg-white-pure p-6 lg:col-span-4"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gray">
              Tech Stack
            </span>
            <div className="mt-4 flex flex-wrap gap-2">
              {techStack.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border-soft bg-white-pure px-3.5 py-1.5 text-xs font-medium text-charcoal"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Design Tools card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={4}
            variants={fadeUp}
            className="bento-card rounded-2xl bg-white-pure p-6 lg:col-span-4"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gray">
              Design
            </span>
            <div className="mt-4 flex flex-wrap gap-2">
              {design.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border-soft bg-white-pure px-3.5 py-1.5 text-xs font-medium text-charcoal"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* DevOps card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={5}
            variants={fadeUp}
            className="bento-card rounded-2xl bg-white-pure p-6 lg:col-span-4"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gray">
              DevOps
            </span>
            <div className="mt-4 flex flex-wrap gap-2">
              {devops.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border-soft bg-white-pure px-3.5 py-1.5 text-xs font-medium text-charcoal"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
