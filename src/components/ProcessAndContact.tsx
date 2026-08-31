"use client";

import { motion } from "framer-motion";
import { Search, Palette, Code, Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";
import { PROCESS_STEPS, EMAIL } from "@/lib/constants";

const ICONS: Record<string, React.ElementType> = {
  Search,
  Palette,
  Code,
  Rocket,
};

interface ProcessStep {
  title?: string;
  description?: string;
  icon?: string;
}

interface ProcessAndContactProps {
  processSteps?: ProcessStep[];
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

export default function ProcessAndContact({
  processSteps: sanitySteps,
}: ProcessAndContactProps) {
  const steps =
    sanitySteps && sanitySteps.length > 0
      ? sanitySteps
      : PROCESS_STEPS.map((s) => ({
          title: s.title,
          description: s.description,
          icon: s.icon,
        }));

  return (
    <section id="contact" className="border-t border-border-soft py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left card — Process */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="bento-card rounded-2xl bg-white-pure p-8 lg:col-span-7"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gray">
              How I Work
            </span>
            <h2 className="mt-2 mb-10 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              From idea to launch.
            </h2>

            <div className="space-y-0">
              {steps.map((step, i) => {
                const Icon = ICONS[step.icon ?? ""] ?? Code;
                const isLast = i === steps.length - 1;
                return (
                  <div key={step.title} className="flex gap-5">
                    {/* Dot + connector line */}
                    <div className="flex flex-col items-center">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-mint-dark bg-mint-light">
                        <Icon size={18} className="text-mint-dark" />
                      </div>
                      {!isLast && (
                        <div className="w-px flex-1 bg-border-soft" />
                      )}
                    </div>
                    {/* Text */}
                    <div className={isLast ? "pb-0" : "pb-8"}>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-bold text-gray">
                          0{i + 1}
                        </span>
                        <h3 className="text-base font-bold text-charcoal">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-gray">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right card — Contact CTA */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="bento-card flex flex-col justify-center rounded-2xl bg-charcoal p-8 lg:col-span-5"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-mint">
              Let&apos;s Talk
            </span>
            <h2 className="mt-2 mb-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Let&apos;s build something amazing together.
            </h2>
            <p className="mb-8 text-sm leading-relaxed text-white/70">
              Got a great idea or a product that needs a premium touch? My
              inbox is always open for new collaborations.
            </p>
            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-2 border-b-2 border-mint pb-1 text-lg font-bold text-white transition-opacity hover:opacity-80"
            >
              {EMAIL}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1.5"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
