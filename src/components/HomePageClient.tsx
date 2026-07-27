"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import HeroSection from "@/components/HeroSection";
import BentoGrid from "@/components/BentoGrid";
import FeaturedWorkAndPosts from "@/components/FeaturedWorkAndPosts";
import ProcessAndWorkplaces from "@/components/ProcessAndWorkplaces";
import ContactSection from "@/components/ContactSection";

const SPLASH_KEY = "splash-seen";

interface SkillCategory {
  category?: string;
  items?: string[];
}

interface Stat {
  number?: string;
  label?: string;
}

interface Project {
  _id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  tags?: string[];
}

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt: string;
  tags?: string[];
}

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

interface HomePageClientProps {
  hero?: {
    badge?: string;
    headline?: string;
    subtext?: string;
    philosophyQuote?: string;
    philosophyBody?: string;
    philosophyAuthor?: string;
    processSteps?: ProcessStep[];
    workplaces?: Workplace[];
  };
  about?: {
    skills?: SkillCategory[];
    stats?: Stat[];
  };
  projects?: Project[];
  posts?: Post[];
}

export default function HomePageClient({
  hero,
  about,
  projects,
  posts,
}: HomePageClientProps) {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(SPLASH_KEY);
    if (!seen) {
      setShowSplash(true);
    }
  }, []);

  const handleSplashComplete = () => {
    sessionStorage.setItem(SPLASH_KEY, "1");
    setShowSplash(false);
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>
      <HeroSection
        badge={hero?.badge}
        headline={hero?.headline}
        subtext={hero?.subtext}
      />
      <BentoGrid
        skills={about?.skills}
        stats={about?.stats}
        philosophyQuote={hero?.philosophyQuote}
        philosophyBody={hero?.philosophyBody}
        philosophyAuthor={hero?.philosophyAuthor}
      />
      <FeaturedWorkAndPosts projects={projects} posts={posts} />
      <ProcessAndWorkplaces
        processSteps={hero?.processSteps}
        workplaces={hero?.workplaces}
      />
      <ContactSection />
    </>
  );
}
