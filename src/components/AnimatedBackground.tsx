"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BubbleBackground } from "@/components/animate-ui/components/backgrounds/bubble";

export default function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 select-none">
      {/* Interactive Mouse Glow Spotlight */}
      <motion.div
        className="absolute w-[480px] h-[480px] rounded-full bg-amber-400/10 dark:bg-amber-400/8 blur-[130px]"
        animate={{
          x: mousePosition.x - 240,
          y: mousePosition.y - 240,
        }}
        transition={{
          type: "spring",
          damping: 28,
          stiffness: 180,
          mass: 0.5,
        }}
      />

      {/* Floating Animated Ambient Glow Orbs */}
      <motion.div
        className="absolute -top-[12%] -left-[12%] w-[600px] h-[600px] rounded-full bg-amber-500/15 dark:bg-amber-500/10 blur-[150px]"
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.18, 0.92, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-[30%] -right-[15%] w-[650px] h-[650px] rounded-full bg-violet-600/10 dark:bg-violet-500/8 blur-[160px]"
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 50, -40, 0],
          scale: [1, 1.12, 0.88, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <motion.div
        className="absolute -bottom-[12%] left-[15%] w-[550px] h-[550px] rounded-full bg-amber-500/12 dark:bg-amber-400/6 blur-[140px]"
        animate={{
          x: [0, 40, -50, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.25, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />

      {/* Floating Particle Canvas */}
      <BubbleBackground className="absolute inset-0 opacity-80 dark:opacity-60" />
    </div>
  );
}
