"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Send, CheckCircle, AlertCircle } from "lucide-react";

interface SocialLink {
  label?: string;
  url?: string;
}

interface ContactPageClientProps {
  eyebrow: string;
  headline: string;
  description: string;
  email: string;
  socialLinks: SocialLink[];
  isAvailable: boolean;
  availabilityLabel: string;
  availabilityMessage: string;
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

type Status = "idle" | "loading" | "success" | "error";

export default function ContactPageClient({
  eyebrow,
  headline,
  description,
  email,
  socialLinks,
  isAvailable,
  availabilityLabel,
  availabilityMessage,
}: ContactPageClientProps) {
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: emailInput, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setName("");
      setEmailInput("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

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
            {eyebrow}
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl md:text-6xl">
            {headline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray">{description}</p>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-5">
          {/* Contact form */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUp}
            className="lg:col-span-3"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center rounded-2xl border border-border-soft bg-white-pure p-10 text-center">
                <CheckCircle size={48} className="mb-4 text-mint-dark" />
                <h3 className="mb-2 text-xl font-bold text-charcoal">
                  Message Sent!
                </h3>
                <p className="text-gray">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm font-medium text-mint-dark underline underline-offset-4 hover:text-charcoal"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-charcoal"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-border-soft bg-white-pure px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-gray/50 focus:border-charcoal"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-charcoal"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-xl border border-border-soft bg-white-pure px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-gray/50 focus:border-charcoal"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-charcoal"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none rounded-xl border border-border-soft bg-white-pure px-4 py-3 text-charcoal outline-none transition-colors placeholder:text-gray/50 focus:border-charcoal"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                    <AlertCircle size={16} />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-charcoal px-7 py-3 text-sm font-semibold text-white transition-all hover:border-charcoal hover:bg-transparent hover:text-charcoal disabled:opacity-50"
                >
                  {status === "loading" ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Sidebar — email + socials */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="lg:col-span-2"
          >
            <div className="space-y-8">
              {/* Email */}
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray">
                  Email
                </span>
                <a
                  href={`mailto:${email}`}
                  className="group mt-2 inline-flex items-center gap-2 text-lg font-bold text-charcoal underline underline-offset-4 transition-colors hover:text-mint-dark"
                >
                  {email}
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1.5"
                  />
                </a>
              </div>

              {/* Social links */}
              {socialLinks.length > 0 && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray">
                    Socials
                  </span>
                  <div className="mt-3 flex flex-col gap-3">
                    {socialLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between rounded-xl border border-border-soft bg-white-pure px-5 py-3.5 text-sm font-medium text-charcoal transition-all hover:border-charcoal"
                      >
                        {link.label}
                        <ArrowRight size={14} className="text-gray" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Availability note */}
              {isAvailable && (
                <div className="rounded-2xl bg-mint-light p-6">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-mint-dark animate-pulse-ring" />
                    <span className="text-xs font-bold uppercase tracking-widest text-mint-dark">
                      {availabilityLabel}
                    </span>
                  </div>
                  <p className="text-sm text-gray">{availabilityMessage}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
