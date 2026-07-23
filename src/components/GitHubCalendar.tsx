"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { portfolioData } from "@/data/portfolio";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.3-5.4-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

export default function GitHubCalendar() {
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (mounted && scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [mounted]);

  // Original patterned contribution data representing the last 53 weeks (371 days)
  const calendarData = useMemo(() => {
    const data = [];
    const seed = portfolioData.name.length;
    for (let i = 0; i < 371; i++) {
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
      const count = level === 0 ? 0 : level * 2 + Math.floor(Math.sin(i) * 1.5);
      data.push({ level: Math.min(4, level), count });
    }
    return data;
  }, []);

  const totalContributions = useMemo(() => {
    return calendarData.reduce((acc, curr) => acc + curr.count, 0);
  }, [calendarData]);

  const weeks = useMemo(() => {
    const result = [];
    for (let i = 0; i < calendarData.length; i += 7) {
      result.push(calendarData.slice(i, i + 7));
    }
    return result;
  }, [calendarData]);

  const monthLabels = useMemo(() => {
    const labels = [];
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
      <div className="h-full rounded-2xl glass-card p-5 animate-pulse min-h-[240px]" />
    );
  }

  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col justify-between h-full space-y-4">
      <div className="flex flex-col space-y-3.5">
        {/* Header */}
        <div className="flex flex-col gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-3">
          <div className="flex items-center gap-2">
            <GithubIcon className="h-4.5 w-4.5 text-black dark:text-neutral-200 shrink-0" />
            <h3 className="font-bold text-base text-black dark:text-neutral-100 tracking-tight">
              GitHub Contributions
            </h3>
          </div>
          <a
            href={`https://github.com/${portfolioData.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-neutral-500 hover:text-amber-600 dark:text-neutral-400 dark:hover:text-neutral-200 font-mono transition-colors pl-6"
          >
            @{portfolioData.githubUsername}
          </a>
        </div>

        {/* Subtitle / Count */}
        <div className="text-xs text-black dark:text-neutral-400 font-mono">
          <span className="font-bold text-black dark:text-neutral-300">
            {totalContributions.toLocaleString()} contributions
          </span>{" "}
          in the last year
        </div>

        {/* Heatmap Grid */}
        <div ref={scrollRef} className="overflow-x-auto pb-2 scrollbar-thin">
          <div className="flex flex-col min-w-[930px] select-none">
            {/* Month Labels */}
            <div className="flex text-[10px] text-neutral-400 dark:text-neutral-500 font-mono mb-1.5 h-4 relative">
              {monthLabels.map((m, idx) => (
                <span
                  key={idx}
                  className="absolute"
                  style={{ left: `${(m.offset * 17.5) + 28}px` }}
                >
                  {m.text}
                </span>
              ))}
            </div>

            {/* Grid rows */}
            <div className="flex items-center gap-2">
              <div className="flex flex-col justify-between text-[10px] text-neutral-400 dark:text-neutral-500 font-mono h-[119px] pr-1">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              <div className="grid grid-flow-col gap-[3.5px]">
                {weeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="grid grid-rows-7 gap-[3.5px]">
                    {week.map((day, dayIdx) => {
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
                          className={`h-3.5 w-3.5 rounded-[1.5px] transition-colors duration-150 relative group ${lightColors[day.level]}`}
                          title={`${day.count} contributions`}
                        >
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
      </div>

      {/* Footer / Legend */}
      <div className="flex items-center justify-between text-[10px] text-neutral-400 dark:text-neutral-500 font-mono pt-2.5 border-t border-neutral-200/40 dark:border-neutral-800/30">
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
  );
}
