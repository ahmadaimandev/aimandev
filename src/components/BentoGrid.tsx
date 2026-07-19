"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SKILLS, STATS } from "@/lib/constants";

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

export default function BentoGrid() {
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
                My philosophy is simple: minimalism doesn&apos;t mean empty — it
                means enough.
              </h3>
              <p className="text-gray">
                I believe every pixel must serve a purpose. The combination of
                UI/UX design understanding and technical coding expertise allows
                me to build products with zero compromise on quality.
              </p>
            </div>
            <div className="mt-6 border-t border-border-soft pt-4">
              <span className="text-sm font-bold text-charcoal">
                AimanDev — Developer &amp; Designer
              </span>
            </div>
          </motion.div>

          {/* Stats card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            variants={fadeUp}
            className="bento-card flex flex-col justify-between rounded-2xl bg-mint-light p-8 lg:col-span-5"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">
              Achievements
            </span>
            <div className="my-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <h2 className="mb-1 text-5xl font-bold text-charcoal">
                    {stat.number}
                  </h2>
                  <p className="font-medium text-charcoal">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray">
              From SaaS e-commerce apps to creative agency landing pages.
            </p>
          </motion.div>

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
              {SKILLS.techStack.map((skill) => (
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
              {SKILLS.design.map((skill) => (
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
              {SKILLS.devops.map((skill) => (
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
