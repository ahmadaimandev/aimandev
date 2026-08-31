"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import HeroSection from "@/components/HeroSection";
import WorkplaceCarousel from "@/components/WorkplaceCarousel";
import BentoGrid from "@/components/BentoGrid";
import FeaturedWorkAndPosts from "@/components/FeaturedWorkAndPosts";
import ProcessAndContact from "@/components/ProcessAndContact";

const SPLASH_KEY = "splash-seen";

function subscribeNoop() {
  return () => {};
}

function getSplashSnapshot() {
  return sessionStorage.getItem(SPLASH_KEY) === null;
}

function getSplashServerSnapshot() {
  return false;
}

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
  description: string;
  coverImage?: string;
  tags?: string[];
}

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: string;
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
    heroBadge?: string;
    heroHeadline?: string;
    heroSubtext?: string;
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
  const shouldShowSplash = useSyncExternalStore(
    subscribeNoop,
    getSplashSnapshot,
    getSplashServerSnapshot
  );
  const [dismissed, setDismissed] = useState(false);
  const showSplash = shouldShowSplash && !dismissed;

  const handleSplashComplete = () => {
    sessionStorage.setItem(SPLASH_KEY, "1");
    setDismissed(true);
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>
      <HeroSection
        badge={hero?.heroBadge}
        headline={hero?.heroHeadline}
        subtext={hero?.heroSubtext}
      />
      <WorkplaceCarousel workplaces={hero?.workplaces} />
      <BentoGrid
        skills={about?.skills}
        stats={about?.stats}
        philosophyQuote={hero?.philosophyQuote}
        philosophyBody={hero?.philosophyBody}
        philosophyAuthor={hero?.philosophyAuthor}
      />
      <FeaturedWorkAndPosts projects={projects} posts={posts} />
      <ProcessAndContact processSteps={hero?.processSteps} />
    </>
  );
}
