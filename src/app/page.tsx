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

export default function Home() {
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
      <HeroSection />
      <BentoGrid />
      <FeaturedWorkAndPosts />
      <ProcessAndWorkplaces />
      <ContactSection />
    </>
  );
}
