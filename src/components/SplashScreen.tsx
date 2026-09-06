"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

interface SplashScreenProps {
  onComplete: () => void;
}

const NAME = "AimanDev";
const LETTERS = NAME.split("");
const LETTER_DELAY = 0.3;
const LETTER_STAGGER = 0.045;
const dotStart = LETTER_DELAY + LETTERS.length * LETTER_STAGGER + 0.1;
const underlineStart = LETTER_DELAY + LETTERS.length * LETTER_STAGGER + 0.3;

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => onComplete(), 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-charcoal"
      initial={{ clipPath: "circle(150% at 50% 50%)" }}
      exit={{ clipPath: "circle(0% at 50% 50%)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <style>{`body { overflow: hidden; }`}</style>
      {/* Wordmark */}
      <motion.div
        className="flex flex-col items-center"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="flex">
          {LETTERS.map((letter, i) => (
            <motion.span
              key={i}
              className="text-5xl font-bold tracking-tight text-white md:text-6xl"
              initial={{ y: "60%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: LETTER_DELAY + i * LETTER_STAGGER,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {letter}
            </motion.span>
          ))}
          <motion.span
            className="text-5xl font-bold text-amber md:text-6xl"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: [0, 1.4, 1] }}
            transition={{ duration: 0.4, delay: dotStart }}
          >
            .
          </motion.span>
        </div>
        <motion.div
          className="mt-3 h-[2px] bg-mint"
          style={{ transformOrigin: "left" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: underlineStart, ease: "easeOut" }}
        />
      </motion.div>
    </motion.div>
  );
}
