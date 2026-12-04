import {
  Award,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Heart,
  Trophy,
  UserCheck,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export function AchievementsSection() {
  return (
    <section id="achievements" className="space-y-4">
      <SectionHeading title="Achievements & Learning" />
      <ul className="space-y-2.5">
        {portfolioData.achievements.map((achievement, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium"
          >
            <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-amber-500 mt-0.5" />
            <span>{achievement}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LeadershipSection() {
  return (
    <section id="leadership" className="space-y-4">
      <SectionHeading
        title="Leadership & Responsibility"
        icon={<UserCheck className="h-5 w-5 text-amber-500" />}
      />
      <div className="grid gap-3.5 sm:grid-cols-2">
        {portfolioData.positionsOfResponsibility.map((pos, idx) => (
          <div
            key={idx}
            className="glass-card glass-card-interactive rounded-2xl p-4 sm:p-5 flex gap-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <Award className="h-4.5 w-4.5" />
            </div>
            <div className="flex-1 space-y-1 min-w-0">
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-50 leading-tight">
                  {pos.role}
                </h3>
                <span className="flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400 font-mono whitespace-nowrap shrink-0">
                  <Calendar className="h-3 w-3 shrink-0 text-amber-500" />
                  {pos.period}
                </span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-medium">
                {pos.organization}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="space-y-4">
      <SectionHeading title="Education" />
      <div className="space-y-3.5">
        {portfolioData.education.map((edu, idx) => {
          const gpaMatch = edu.degree.match(/\(CGPA:\s*([^\)]+)\)/);
          const displayDegree = gpaMatch
            ? edu.degree.replace(/\s*\(CGPA:\s*[^\)]+\)/, "")
            : edu.degree;
          const gpaVal = gpaMatch ? gpaMatch[1] : null;

          return (
            <div
              key={idx}
              className="flex items-start gap-4 glass-card glass-card-interactive rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200/80 bg-white dark:bg-neutral-900 font-mono text-base font-bold text-neutral-900 dark:border-neutral-800 dark:text-neutral-200 overflow-hidden p-1">
                {edu.logoUrl ? (
                  <img
                    src={edu.logoUrl}
                    alt={edu.institution}
                    className="h-full w-full object-contain rounded-lg"
                  />
                ) : (
                  edu.logoInitials || <GraduationCap className="h-5 w-5" />
                )}
              </div>
              <div className="flex-1 space-y-1.5 min-w-0">
                <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-50 leading-snug">
                  {edu.institution}
                </h3>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <p className="text-sm text-neutral-700 dark:text-neutral-300 font-semibold">
                    {displayDegree}
                  </p>
                  {gpaVal && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-bold border border-amber-500/25">
                      <Trophy className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      CGPA: {gpaVal}
                    </div>
                  )}
                </div>

                <div className="pt-0.5">
                  <span className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 font-mono whitespace-nowrap">
                    <Calendar className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    {edu.period}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function InterestsSection() {
  return (
    <section id="interests" className="space-y-4">
      <SectionHeading
        title="Interests & Hobbies"
        icon={<Heart className="h-5 w-5 text-rose-500" />}
      />
      <div className="flex flex-wrap gap-2.5">
        {portfolioData.interests.map((interest) => (
          <span
            key={interest}
            className="glass-card glass-card-interactive inline-flex items-center rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 cursor-default"
          >
            {interest}
          </span>
        ))}
      </div>
    </section>
  );
}
