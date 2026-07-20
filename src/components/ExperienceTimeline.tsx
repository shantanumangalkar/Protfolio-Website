"use client";

import { useState } from "react";
import { Briefcase, ChevronDown, Calendar } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function ExperienceTimeline() {
  const [openStates, setOpenStates] = useState<Record<number, boolean>>({
    0: true,
  });

  const toggleOpen = (idx: number) => {
    setOpenStates((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const needsInvertInDarkMode = [
    "nextdotjs",
    "express",
    "apachekafka",
    "anthropic",
    "vercel",
    "socketdotio",
    "github",
    "openjdk",
    "java",
    "hibernate",
    "jsonwebtokens",
    "intellijidea",
    "sqlite",
  ];

  const slugMap: Record<string, string> = {
    java: "openjdk",
    postgis: "postgresql",
    aws: "amazonaws",
  };

  return (
    <section id="experience" className="space-y-4">
      <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50">
        <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-neutral-900 dark:text-neutral-50 tracking-tight">
          Work Experience<span className="text-amber-500">.</span>
        </h2>
      </div>

      <div className="space-y-3">
        {portfolioData.experience.map((exp, idx) => {
          const isOpen = !!openStates[idx];
          return (
            <div
              key={idx}
              className="glass-card rounded-2xl p-4 sm:p-5 transition-colors duration-150"
            >
              {/* Header: Clickable to Toggle */}
              <button
                onClick={() => toggleOpen(idx)}
                className="flex w-full items-start justify-between text-left focus:outline-none cursor-pointer group gap-2"
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  {/* Company Logo Initials */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 font-mono text-sm font-bold text-black dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 group-hover:text-amber-500 transition-colors duration-200 mt-0.5">
                    {exp.logoInitials || <Briefcase className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <h3 className="text-sm sm:text-base font-bold text-black dark:text-neutral-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug">
                      {exp.company}
                    </h3>
                    <p className="text-xs sm:text-sm text-black dark:text-neutral-300 font-medium">
                      {exp.role}
                    </p>
                    <div className="pt-0.5 sm:hidden">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-black dark:text-neutral-400 font-medium">
                        <Calendar className="h-3 w-3 text-amber-500 shrink-0" />
                        {exp.period}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-black dark:text-neutral-300 shrink-0 pt-0.5">
                  <span className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-black dark:text-neutral-400 whitespace-nowrap shrink-0">
                    <Calendar className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    {exp.period}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              {/* Collapsible Content */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="sm:pl-13 space-y-4">
                    {/* Bullet Points */}
                    <ul className="list-disc list-outside space-y-2 text-xs sm:text-sm text-black dark:text-neutral-200 pr-2 pl-4 sm:pl-0 font-medium">
                      {exp.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges Row */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {exp.techUsed.map((techSlug) => {
                        const validSlug = slugMap[techSlug.toLowerCase()] || techSlug;
                        const isInvertible = needsInvertInDarkMode.includes(validSlug.toLowerCase());
                        return (
                          <div
                            key={techSlug}
                            title={techSlug}
                            className="flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-neutral-200/80 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900/90 shadow-2xs"
                          >
                            <img
                              src={`https://cdn.simpleicons.org/${validSlug}`}
                              alt={techSlug}
                              className={`h-4 w-4 object-contain ${
                                isInvertible ? "dark:invert" : ""
                              }`}
                              loading="lazy"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = "none";
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
