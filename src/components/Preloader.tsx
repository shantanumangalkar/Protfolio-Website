"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const STATUS_MESSAGES = [
  "Booting Spring context",
  "Compiling architecture",
  "Connecting systems",
  "Ready to explore",
];

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const id = requestAnimationFrame(() => {
        setProgress(100);
        setIsLoading(false);
      });
      return () => cancelAnimationFrame(id);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 1650; // ms
    const startTime = performance.now();
    let frameId: number;
    let finishTimer: ReturnType<typeof setTimeout>;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-in-out-cubic-like curve with a lively start
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        finishTimer = setTimeout(() => {
          setIsLoading(false);
        }, 280);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(finishTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (!isLoading) {
      document.body.style.overflow = "";
    }
  }, [isLoading]);

  const statusIndex = Math.min(
    Math.floor((progress / 100) * STATUS_MESSAGES.length),
    STATUS_MESSAGES.length - 1
  );

  // SVG circle geometry for the orbital progress ring
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: {
              duration: 0.75,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-[#09090b] text-black dark:text-neutral-50 bg-grid-pattern select-none overflow-hidden px-6"
          aria-label="Loading portfolio"
          role="status"
        >
          {/* Ambient breathing gradient orbs */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.35, 0.55, 0.35],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-amber-400/15 dark:bg-amber-500/10 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.1, 0.95, 1.1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-orange-300/15 dark:bg-amber-700/10 blur-3xl"
          />

          {/* Subtle architectural corner metadata */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="pointer-events-none absolute inset-6 sm:inset-10 flex flex-col justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-400 dark:text-neutral-600"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                shantanu.dev
              </span>
              <span>NAGPUR // IN</span>
            </div>
            <div className="flex items-center justify-between">
              <span>JAVA &bull; SPRING BOOT</span>
              <span>PORTFOLIO</span>
            </div>
          </motion.div>

          {/* Centerpiece Card / Stage */}
          <motion.div
            exit={{
              opacity: 0,
              scale: 0.94,
              y: -16,
              transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
            }}
            className="relative flex flex-col items-center gap-7 w-full max-w-xs"
          >
            {/* Avatar with rotating orbital ring + live SVG progress arc */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.6,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="relative flex items-center justify-center w-28 h-28"
            >
              {/* Outer rotating dashed ring */}
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "linear",
                }}
                viewBox="0 0 112 112"
                className="absolute inset-0 w-full h-full text-neutral-300 dark:text-neutral-800"
              >
                <circle
                  cx="56"
                  cy="56"
                  r="53"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
              </motion.svg>

              {/* Progress SVG ring */}
              <svg
                viewBox="0 0 104 104"
                className="absolute inset-1 w-[104px] h-[104px] -rotate-90"
              >
                <defs>
                  <linearGradient
                    id="preloader-ring-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                </defs>
                <circle
                  cx="52"
                  cy="52"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-neutral-200/80 dark:text-neutral-800/80"
                />
                <circle
                  cx="52"
                  cy="52"
                  r={radius}
                  fill="none"
                  stroke="url(#preloader-ring-grad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-[stroke-dashoffset] duration-75 ease-out"
                />
              </svg>

              {/* Avatar Image */}
              <div className="relative w-[74px] h-[74px] rounded-full overflow-hidden border border-black/10 dark:border-white/15 shadow-lg bg-neutral-100 dark:bg-neutral-900">
                <Image
                  src="/shantanu-avatar.png"
                  alt="Shantanu Mangalkar"
                  fill
                  sizes="74px"
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Name & Role Reveal */}
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="overflow-hidden py-0.5">
                <motion.h1
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.12,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="text-3xl sm:text-4xl tracking-tight"
                >
                  <span className="font-semibold">Shantanu</span>{" "}
                  <span className="font-serif italic font-normal text-neutral-600 dark:text-neutral-300">
                    Mangalkar
                  </span>
                  <span className="text-amber-500">.</span>
                </motion.h1>
              </div>

              {/* Cycling status message */}
              <div className="h-5 overflow-hidden flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={statusIndex}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="font-mono text-[11px] tracking-wider uppercase text-neutral-500 dark:text-neutral-400"
                  >
                    {STATUS_MESSAGES[statusIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Glowing Gradient Progress Bar & Counter */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="w-full flex flex-col gap-2.5"
            >
              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-neutral-200/80 dark:bg-neutral-800/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-orange-400 transition-[width] duration-75 ease-out shadow-[0_0_12px_rgba(245,158,11,0.55)]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                <span className="tracking-widest uppercase text-[10px]">
                  Initializing
                </span>
                <span className="tabular-nums font-medium text-black dark:text-white">
                  {String(progress).padStart(3, "0")}%
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
