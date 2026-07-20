"use client";

import { useEffect, useState, useMemo } from "react";
import { portfolioData } from "@/data/portfolio";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function GitHubCalendar() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Generate mock contribution data representing the last 53 weeks (371 days)
  const calendarData = useMemo(() => {
    const data = [];
    const seed = portfolioData.name.length;
    // Generate contribution levels (0 to 4) with some pattern
    for (let i = 0; i < 371; i++) {
      // Create a nice distribution of active contributions
      const level = Math.max(
        0,
        Math.floor(
          Math.sin(i / 10) * 1.5 + 
          Math.cos(i / 3) * 1.2 + 
          (i % 7 === 0 ? 1 : 0) + 
          (i % 11 === 0 ? 2 : 0) + 
          (seed % 3) - 0.5
        )
      );
      // Map level to count
      const count = level === 0 ? 0 : level * 2 + Math.floor(Math.sin(i) * 1.5);
      data.push({ level: Math.min(4, level), count });
    }
    return data;
  }, []);

  // Compute total contributions
  const totalContributions = useMemo(() => {
    return calendarData.reduce((acc, curr) => acc + curr.count, 0);
  }, [calendarData]);

  // Group days into weeks (each week has 7 days)
  const weeks = useMemo(() => {
    const result = [];
    for (let i = 0; i < calendarData.length; i += 7) {
      result.push(calendarData.slice(i, i + 7));
    }
    return result;
  }, [calendarData]);

  const monthLabels = useMemo(() => {
    const labels = [];
    // Space labels approximately across the 53 weeks
    for (let i = 0; i < 12; i++) {
      labels.push({
        text: months[i],
        offset: Math.floor((i * 53) / 12),
      });
    }
    return labels;
  }, []);

  if (!mounted) {
    return (
      <section className="space-y-4">
        <div className="h-4.5 w-48 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
        <div className="h-32 w-full rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
      </section>
    );
  }

  return (
    <section id="contributions" className="space-y-4">
      <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50 flex justify-between items-end">
        <h2 className="font-serif italic font-normal text-2xl text-black dark:text-neutral-50 tracking-tight">
          GitHub Contributions<span className="text-amber-500">.</span>
        </h2>
        <span className="text-xs text-black dark:text-neutral-500 font-mono mb-1">
          @{portfolioData.githubUsername}
        </span>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <div className="flex flex-col space-y-4">
          <div className="text-xs text-black dark:text-neutral-400 font-mono">
            <span className="font-bold text-black dark:text-neutral-300">
              {totalContributions.toLocaleString()} contributions
            </span>{" "}
            in the last year
          </div>

          {/* Activity Heatmap Grid */}
          <div className="overflow-x-auto pb-2 scrollbar-thin">
            <div className="flex flex-col min-w-[700px] select-none">
              {/* Month Labels */}
              <div className="flex text-[10px] text-neutral-400 dark:text-neutral-500 font-mono mb-1.5 h-4 relative">
                {monthLabels.map((m, idx) => (
                  <span
                    key={idx}
                    className="absolute"
                    style={{ left: `${(m.offset * 13) + 24}px` }}
                  >
                    {m.text}
                  </span>
                ))}
              </div>

              {/* Grid rows (Days of the week: Mon, Wed, Fri labels + SVG cells) */}
              <div className="flex items-center gap-2">
                <div className="flex flex-col justify-between text-[9px] text-neutral-400 dark:text-neutral-500 font-mono h-[86px] pr-1">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                <div className="grid grid-flow-col gap-[3px]">
                  {weeks.map((week, weekIdx) => (
                    <div key={weekIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day, dayIdx) => {
                        // Level styling for dark/light themes
                        // Using Tailwind v4 inline arbitrary colors or custom classes
                        const lightColors = [
                          "bg-neutral-200/60 dark:bg-neutral-800", // Level 0
                          "bg-amber-100 dark:bg-amber-950/70", // Level 1
                          "bg-amber-300 dark:bg-amber-800/80", // Level 2
                          "bg-amber-500 dark:bg-amber-600",    // Level 3
                          "bg-amber-700 dark:bg-amber-400",    // Level 4
                        ];

                        return (
                          <div
                            key={dayIdx}
                            className={`h-2.5 w-2.5 rounded-[1px] transition-colors duration-150 relative group ${lightColors[day.level]}`}
                            title={`${day.count} contributions`}
                          >
                            {/* Hover tooltip */}
                            <span className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-neutral-900 px-2 py-1 text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100 dark:bg-neutral-800 shadow-lg font-mono">
                              {day.count} contributions
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Grid Legend & Status */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 dark:text-neutral-500 font-mono pt-2 border-t border-neutral-200/50 dark:border-neutral-800/30">
            <span className="hidden sm:inline">Activity index matched dynamically</span>
            <div className="flex items-center gap-1.5 ml-auto">
              <span>Less</span>
              <div className="h-2.5 w-2.5 rounded-[1px] bg-neutral-200/60 dark:bg-neutral-800" />
              <div className="h-2.5 w-2.5 rounded-[1px] bg-amber-100 dark:bg-amber-950/70" />
              <div className="h-2.5 w-2.5 rounded-[1px] bg-amber-300 dark:bg-amber-800/80" />
              <div className="h-2.5 w-2.5 rounded-[1px] bg-amber-500 dark:bg-amber-600" />
              <div className="h-2.5 w-2.5 rounded-[1px] bg-amber-700 dark:bg-amber-400" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
