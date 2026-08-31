"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import SpotifyTopTrack from "@/components/SpotifyTopTrack";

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
          <a
            href="/resume.pdf"
            download
            className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-charcoal px-5 py-2.5 text-sm font-semibold text-charcoal transition-all hover:bg-charcoal hover:text-white"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        {/* Story + Experience split */}
        <div className="mb-20 grid gap-12 lg:grid-cols-12">
          <motion.div
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUp}
            className="lg:col-span-7"
          >
            <div className="space-y-6">
              {paragraphs.map((paragraph, i) => (
                <p key={i} className="text-lg leading-relaxed text-gray">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gray">
              Experience
            </span>
            <h2 className="mt-3 mb-8 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Where I&apos;ve worked.
            </h2>

            <div className="flex flex-col gap-0">
              {experience.map((exp, i) => (
                <motion.div
                  key={exp.role}
                  initial="hidden"
                  animate="visible"
                  custom={i + 3}
                  variants={fadeUp}
                  className="flex gap-5"
                >
                  {/* Timeline dot + line */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`mt-2 h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                        exp.current
                          ? "border-mint bg-mint shadow-[0_0_10px_rgba(93,95,239,0.5)]"
                          : "border-border-soft bg-white-pure"
                      }`}
                    />
                    {i < experience.length - 1 && (
                      <div className="w-px flex-1 bg-border-soft" />
                    )}
                  </div>
                  {/* Content */}
                  <div
                    className={`pb-8 ${
                      i === experience.length - 1 ? "pb-0" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <h3 className="text-base font-bold text-charcoal">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full bg-mint-light px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-mint-dark">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-charcoal">{exp.company}</p>
                    <p className="mt-1 text-xs text-gray">
                      {exp.period}
                      {exp.location && ` · ${exp.location}`}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-border-soft" />

        {/* Beyond the code / Still building */}
        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
          >
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Beyond The Code
            </h2>
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-gray">
                For me, software development has never been just about
                writing code.
              </p>
              <p className="text-base leading-relaxed text-gray">
                I enjoy understanding the problem behind an idea, figuring
                out how things should work, and turning that idea into
                something people can actually use. From designing databases
                and building interfaces to deploying and maintaining
                systems, I enjoy being involved in the journey from concept
                to reality.
              </p>
              <p className="text-base leading-relaxed text-gray">
                Every project teaches me something new — sometimes about
                technology, sometimes about problem-solving, and sometimes
                simply about building better solutions.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
          >
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Still Building
            </h2>
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-gray">
                My journey in technology is far from finished.
              </p>
              <p className="text-base leading-relaxed text-gray">
                There are always new things to learn, better ways to build,
                and new problems waiting to be solved. I&apos;m constantly
                experimenting, improving my craft, and looking for
                opportunities to turn ideas into useful, reliable
                solutions.
              </p>
              <p className="text-base leading-relaxed text-gray">
                I don&apos;t know exactly where the journey will take me
                next.
              </p>
              <p className="text-base font-semibold leading-relaxed text-charcoal">
                But I know I&apos;ll keep building.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Now playing */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
          className="mt-16 flex justify-center"
        >
          <SpotifyTopTrack />
        </motion.div>
      </div>
    </section>
  );
}
