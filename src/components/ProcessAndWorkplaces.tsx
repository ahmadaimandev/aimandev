"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Search, Palette, Code, Rocket } from "lucide-react";
import { PROCESS_STEPS, WORKPLACES } from "@/lib/constants";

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

interface Workplace {
  name?: string;
  abbr?: string;
  logo?: string | { asset?: { url?: string } };
}

interface ProcessAndWorkplacesProps {
  processSteps?: ProcessStep[];
  workplaces?: Workplace[];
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

function getWorkplaceLogo(logo: Workplace["logo"]): string {
  if (!logo) return "";
  if (typeof logo === "string") return logo;
  return logo.asset?.url ?? "";
}

export default function ProcessAndWorkplaces({
  processSteps: sanitySteps,
  workplaces: sanityWorkplaces,
}: ProcessAndWorkplacesProps) {
  const steps =
    sanitySteps && sanitySteps.length > 0
      ? sanitySteps
      : PROCESS_STEPS.map((s) => ({
          title: s.title,
          description: s.description,
          icon: s.icon,
        }));
  const workplaces =
    sanityWorkplaces && sanityWorkplaces.length > 0
      ? sanityWorkplaces
      : WORKPLACES.map((w) => ({
          name: w.name,
          abbr: w.abbr,
          logo: w.logo,
        }));

  return (
    <section className="border-t border-border-soft py-24">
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

          {/* Right card — Workplace logos */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="bento-card rounded-2xl bg-white-pure p-8 lg:col-span-5"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gray">
              Where I&apos;ve Worked
            </span>
            <h2 className="mt-2 mb-10 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Trusted by.
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {workplaces.map((wp) => {
                const logoUrl = getWorkplaceLogo(wp.logo);
                return (
                  <div
                    key={wp.abbr}
                    className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border-soft bg-background p-5 transition-all hover:border-charcoal"
                  >
                    {logoUrl ? (
                      <Image
                        src={logoUrl}
                        alt={wp.name ?? ""}
                        width={80}
                        height={40}
                        className="h-10 w-auto object-contain"
                        unoptimized
                      />
                    ) : (
                      <div className="h-10 w-20 rounded bg-border-soft" />
                    )}
                    <span className="text-center text-[11px] leading-tight text-gray">
                      {wp.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
