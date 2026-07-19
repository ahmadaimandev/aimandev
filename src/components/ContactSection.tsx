"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EMAIL } from "@/lib/constants";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-border-soft py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-2xl px-6 text-center"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-gray">
          Let&apos;s Talk
        </span>
        <h2 className="mt-2 mb-6 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
          Let&apos;s build something amazing together.
        </h2>
        <p className="mb-10 text-gray">
          Got a great idea or a product that needs a premium touch? My inbox is
          always open for new collaborations.
        </p>

        <Link href="/contact" className="email-giant-link group">
          {EMAIL}
          <ArrowRight
            size={28}
            className="ml-3 transition-transform group-hover:translate-x-2.5"
          />
        </Link>
      </motion.div>
    </section>
  );
}
