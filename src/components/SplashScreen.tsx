"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

interface SplashScreenProps {
  onComplete: () => void;
}

const SHAPES = [
  { id: 1, x: "15%", y: "20%", size: 60 },
  { id: 2, x: "75%", y: "15%", size: 45 },
  { id: 3, x: "50%", y: "50%", size: 70 },
  { id: 4, x: "25%", y: "70%", size: 50 },
  { id: 5, x: "80%", y: "65%", size: 55 },
  { id: 6, x: "55%", y: "25%", size: 40 },
];

const COLORS = ["#00F2A9", "#008F63", "#E5E5EA", "#00F2A9", "#008F63", "#E5E5EA"];

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => onComplete(), 3200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: "#F8F9FA" }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      {SHAPES.map((shape, i) => (
        <motion.div
          key={shape.id}
          className="absolute"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          initial={{
            opacity: 0,
            scale: 0,
            borderRadius: "50%",
            backgroundColor: COLORS[i],
            x: "-50%",
            y: "-50%",
          }}
          animate={{
            opacity: [0, 1, 1, 1, 0],
            scale: [0, 1.2, 1, 0.8, 0],
            borderRadius: ["50%", "50%", "20%", "20%", "50%"],
            backgroundColor: COLORS,
            x: [
              "-50%",
              "-50%",
              `calc(-50% + ${(3 - i) * 15}px)`,
              `calc(-50% + ${(3 - i) * 8}px)`,
              "-50%",
            ],
            y: [
              "-50%",
              "-50%",
              `calc(-50% + ${(2 - i) * 12}px)`,
              `calc(-50% + ${(2 - i) * 6}px)`,
              "-50%",
            ],
          }}
          transition={{
            duration: 3,
            times: [0, 0.15, 0.45, 0.75, 1],
            ease: "easeInOut",
            delay: i * 0.08,
          }}
        />
      ))}

      <motion.div
        className="absolute text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: [0, 1, 1, 0],
          scale: [0.8, 1, 1, 0.9],
        }}
        transition={{
          duration: 3,
          times: [0, 0.2, 0.75, 1],
          ease: "easeInOut",
        }}
      >
        <span className="text-4xl font-bold tracking-tight text-charcoal md:text-5xl">
          AimanDev
        </span>
      </motion.div>
    </motion.div>
  );
}
