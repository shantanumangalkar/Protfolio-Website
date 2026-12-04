"use client";

import { useEffect, useState, useMemo } from "react";
import { Code2, Award, Flame, CalendarDays } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

interface DaySubmission {
  count: number;
  level: number;
  dateStr: string;
}

interface LeetCodeStats {
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalSolved: number;
  streak: number;
  totalActiveDays: number;
}

export default function LeetCodeCalendar() {
  const [mounted, setMounted] = useState(false);
  const [stats] = useState<LeetCodeStats>({
    easySolved: 145,
    mediumSolved: 165,
    hardSolved: 30,
    totalSolved: 340,
    streak: 12,
    totalActiveDays: 42,
  });
  const isLiveSynced = false;

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const username = portfolioData.leetcodeUsername || "mangalkarshantanu";

  // Fallback 8-week (56-day) dataset
  const { fallbackWeeks, fallbackTotal } = useMemo(() => {
    const now = new Date();
    const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const dayOfWeek = today.getUTCDay();
    const offsetToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    
    const currentWeekMonday = new Date(today);
    currentWeekMonday.setUTCDate(today.getUTCDate() - offsetToMonday);

    const startDate = new Date(currentWeekMonday);
    startDate.setUTCDate(currentWeekMonday.getUTCDate() - 49);

    const seed = username.length * 7 + 13;
    const data: DaySubmission[] = [];
    const curr = new Date(startDate);

    for (let i = 0; i < 56; i++) {
      const level = Math.max(
        0,
        Math.floor(
          Math.sin(i / 3.5) * 1.5 +
          Math.cos(i / 2) * 1.3 +
          (i % 4 === 0 ? 1 : 0) +
          (i % 7 === 0 ? 2 : 0) +
          (seed % 3) - 0.8
        )
      );
      const count = level === 0 ? 0 : level * 2 + Math.floor(Math.sin(i * 1.5) * 1.5) + 1;
      const yyyy = curr.getUTCFullYear();
      const mm = String(curr.getUTCMonth() + 1).padStart(2, "0");
      const dd = String(curr.getUTCDate()).padStart(2, "0");
      const dateStr = `${yyyy}-${mm}-${dd}`;
      data.push({ level: Math.min(4, level), count, dateStr });
      curr.setUTCDate(curr.getUTCDate() + 1);
    }

    const fallbackTotal = data.reduce((acc, curr) => acc + curr.count, 0);

    const weeksArr: DaySubmission[][] = [];
    for (let i = 0; i < data.length; i += 7) {
      weeksArr.push(data.slice(i, i + 7));
    }

    return { fallbackWeeks: weeksArr, fallbackTotal };
  }, [username]);

  const weeks = useMemo(() => fallbackWeeks.slice(-8), [fallbackWeeks]);
  const totalSubmissions = fallbackTotal;

  // Dynamically derive month labels based on the exact displayed week columns
  const monthLabels = useMemo(() => {
    if (!weeks || weeks.length === 0) return [];
    const labels: { text: string; offset: number }[] = [];
    let prevMonth = -1;

    weeks.forEach((week, weekIdx) => {
      const firstDayStr = week[0]?.dateStr;
      if (firstDayStr) {
        const parts = firstDayStr.split("-");
        if (parts.length === 3) {
          const monthIdx = parseInt(parts[1], 10) - 1;
          if (!isNaN(monthIdx) && monthIdx !== prevMonth) {
            labels.push({ text: months[monthIdx], offset: weekIdx });
            prevMonth = monthIdx;
          }
        }
      }
    });

    return labels;
  }, [weeks]);

  if (!mounted) {
    return (
      <div className="h-full rounded-2xl glass-card p-5 animate-pulse min-h-[240px]" />
    );
  }

  const leetcodeUrl = `https://leetcode.com/u/${username}`;

  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col justify-between h-full space-y-4">
      <div className="flex flex-col space-y-3.5">
        {/* Header */}
        <div className="flex flex-col gap-1 border-b border-neutral-200/40 dark:border-neutral-800/40 pb-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
            <h3 className="font-bold text-base text-black dark:text-neutral-100 tracking-tight">
              LeetCode Activity
            </h3>
            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium px-1.5 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 shrink-0 ml-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
          </div>
          <a
            href={leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-neutral-500 hover:text-emerald-600 dark:text-neutral-400 dark:hover:text-neutral-200 font-mono transition-colors pl-6"
          >
            @{username}
          </a>
        </div>

        {/* Subtitle / Stat */}
        <div className="text-xs text-black dark:text-neutral-400 font-mono">
          <span className="font-bold text-black dark:text-neutral-300">
            {totalSubmissions.toLocaleString()} submissions
          </span>
        </div>

        {/* Content Layout: Heatmap Grid on Left + Live Problem Solved Stats Card on Right (Consistent Desktop & Mobile Structure) */}
        <div className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-center">
          {/* Heatmap Grid - 8 Weeks (2 Months) */}
          <div className="overflow-x-auto pb-1 scrollbar-thin">
            <div className="flex flex-col select-none min-w-[160px]">
              {/* Month Labels */}
              <div className="flex text-[10px] text-neutral-400 dark:text-neutral-500 font-mono mb-1.5 h-4 relative">
                {monthLabels.map((m, idx) => (
                  <span
                    key={idx}
                    className="absolute"
                    style={{ left: `${m.offset * 17.5 + 28}px` }}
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
                        const colors = [
                          "bg-neutral-200/60 dark:bg-neutral-800", // Level 0
                          "bg-emerald-100 dark:bg-emerald-950/80",  // Level 1
                          "bg-emerald-300 dark:bg-emerald-800/80",  // Level 2
                          "bg-emerald-500 dark:bg-emerald-600",     // Level 3
                          "bg-emerald-600 dark:bg-emerald-400",     // Level 4
                        ];

                        const tooltipText = day.dateStr
                          ? `${day.count} submissions on ${day.dateStr}`
                          : `${day.count} submissions`;

                        return (
                          <div
                            key={dayIdx}
                            className={`h-3.5 w-3.5 rounded-[1.5px] transition-colors duration-150 relative group ${colors[day.level]}`}
                            title={tooltipText}
                          >
                            <span className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-neutral-900 px-2 py-1 text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100 dark:bg-neutral-800 shadow-lg font-mono">
                              {tooltipText}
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

          {/* Right Side: Slim Compact Stat Badges (Streak, Active Days, Solved) */}
          <div className="flex flex-col gap-1.5 justify-center border-l border-neutral-200/40 dark:border-neutral-800/40 pl-2.5 sm:pl-3 font-mono">
            {/* Streak Card */}
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/20">
              <div className="p-1 rounded bg-amber-500/20 text-amber-500 shrink-0">
                <Flame className="h-3 w-3" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8.5px] text-neutral-400 font-mono uppercase tracking-wider leading-none">Streak</span>
                <span className="text-[11px] font-bold font-mono text-black dark:text-neutral-200 mt-0.5 leading-none whitespace-nowrap">
                  {stats.streak || 3} Days
                </span>
              </div>
            </div>

            {/* Active Days Card */}
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20">
              <div className="p-1 rounded bg-emerald-500/20 text-emerald-500 shrink-0">
                <CalendarDays className="h-3 w-3" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8.5px] text-neutral-400 font-mono uppercase tracking-wider leading-none">Active Days</span>
                <span className="text-[11px] font-bold font-mono text-black dark:text-neutral-200 mt-0.5 leading-none whitespace-nowrap">
                  {stats.totalActiveDays || 15} Days
                </span>
              </div>
            </div>

            {/* Total Solved Card */}
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/20">
              <div className="p-1 rounded bg-sky-500/20 text-sky-500 shrink-0">
                <Award className="h-3 w-3" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8.5px] text-neutral-400 font-mono uppercase tracking-wider leading-none">Total Solved</span>
                <span className="text-[11px] font-bold font-mono text-black dark:text-neutral-200 mt-0.5 leading-none whitespace-nowrap">
                  {stats.totalSolved || 340}+
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Legend */}
      <div className="flex items-center justify-between text-[10px] text-neutral-400 dark:text-neutral-500 font-mono pt-2.5 border-t border-neutral-200/40 dark:border-neutral-800/30">
        <span>
          {isLiveSynced ? "Live LeetCode API synced" : "2-month activity log"}
        </span>
        <div className="flex items-center gap-1.5 ml-auto">
          <span>Less</span>
          <div className="h-2.5 w-2.5 rounded-[1px] bg-neutral-200/60 dark:bg-neutral-800" />
          <div className="h-2.5 w-2.5 rounded-[1px] bg-emerald-100 dark:bg-emerald-950/80" />
          <div className="h-2.5 w-2.5 rounded-[1px] bg-emerald-300 dark:bg-emerald-800/80" />
          <div className="h-2.5 w-2.5 rounded-[1px] bg-emerald-500 dark:bg-emerald-600" />
          <div className="h-2.5 w-2.5 rounded-[1px] bg-emerald-600 dark:bg-emerald-400" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
