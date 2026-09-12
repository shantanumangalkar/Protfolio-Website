import Link from "next/link";
import { 
  GraduationCap, 
  ArrowLeft, 
  Heart, 
  CheckCircle2, 
  UserCheck, 
  Calendar, 
  Trophy, 
  Award 
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import PhotoHighlights from "@/components/PhotoHighlights";
import TechStack from "@/components/TechStack";
import Certifications from "@/components/Certifications";
import AnimatedSection from "@/components/AnimatedSection";

export default function About() {
  return (
    <>
      {/* Header Navigation */}
      <AnimatedSection delay={0.05}>
        <div className="space-y-3 pt-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:text-amber-600 dark:text-neutral-400 dark:hover:text-neutral-200 transition-colors"
          >
            <ArrowLeft className="h-3 w-3 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Back to Home
          </Link>
          <h1 className="font-serif italic font-normal text-3xl md:text-5xl text-black dark:text-neutral-50 tracking-tight">
            About Me<span className="text-amber-500">.</span>
          </h1>
        </div>
      </AnimatedSection>

      {/* Biography / My Journey at Top */}
      <AnimatedSection delay={0.1}>
        <section className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50">
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              My Journey<span className="text-amber-500">.</span>
            </h2>
          </div>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black dark:text-neutral-200 font-medium">
            <p>
              It all started with a simple question:{" "}
              <span className="font-extrabold text-amber-900 dark:text-amber-300 bg-amber-500/15 dark:bg-amber-400/15 px-2 py-0.5 rounded-lg border border-amber-500/35 dark:border-amber-400/30 shadow-2xs inline-block my-0.5">
                &quot;How does this actually work?&quot;
              </span>{" "}
              That curiosity pulled me into backend development, and I&apos;ve been obsessed with building things ever since.
            </p>
            <p>
              These days, you&apos;ll usually find me shipping projects with Java, Spring Boot, React, MySQL, and WebSockets turning random ideas into products people can actually use. I&apos;m all about writing clean code, solving real problems, and making systems that don&apos;t break under pressure.
            </p>
            <p>
              Along the way,{" "}
              <span className="font-extrabold text-amber-900 dark:text-amber-300 bg-amber-500/15 dark:bg-amber-400/15 px-2 py-0.5 rounded-lg border border-amber-500/35 dark:border-amber-400/30 shadow-2xs inline-block my-0.5">
                I&apos;ve won hackathons, published research, led tech communities,
              </span>{" "}
              and spent countless nights debugging bugs that somehow disappeared the moment I opened Stack Overflow. 😭
            </p>
            <p>
              For me, every project is a chance to learn something new. Whether it&apos;s scalable backend architecture, AI, blockchain, or cloud, I&apos;m always down to explore the next challenge.
            </p>
            <p>
              Still learning. Still building. Still chasing that &quot;this is actually pretty cool&quot; feeling. 🚀
            </p>
          </div>
        </section>
      </AnimatedSection>

      {/* Photo Highlights below My Journey */}
      <AnimatedSection delay={0.2}>
        <PhotoHighlights />
      </AnimatedSection>

      {/* Technologies & Skills below the photo */}
      <AnimatedSection delay={0.22}>
        <TechStack />
      </AnimatedSection>

      {/* Achievements & Learning */}
      <AnimatedSection delay={0.25}>
        <section className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50">
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              Achievements & Learning<span className="text-amber-500">.</span>
            </h2>
          </div>
          <ul className="space-y-2.5">
            {portfolioData.achievements.map((achievement, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-black dark:text-neutral-200 leading-relaxed font-medium"
              >
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-amber-500 mt-0.5" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </section>
      </AnimatedSection>

      {/* Education */}
      <AnimatedSection delay={0.3}>
        <section className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50">
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              Education<span className="text-amber-500">.</span>
            </h2>
          </div>
          <div className="space-y-3">
            {portfolioData.education.map((edu, idx) => {
              const gpaMatch = edu.degree.match(/\(CGPA:\s*([^\)]+)\)/);
              const displayDegree = gpaMatch ? edu.degree.replace(/\s*\(CGPA:\s*[^\)]+\)/, "") : edu.degree;
              const gpaVal = gpaMatch ? gpaMatch[1] : null;

              return (
                <div
                  key={idx}
                  className="flex items-start gap-4 glass-card rounded-2xl p-4.5 hover:scale-[1.01] hover:border-amber-500/50 dark:hover:border-amber-500/30 transition-all duration-200"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white dark:bg-neutral-900 font-mono text-base font-bold text-black dark:border-neutral-800 dark:text-neutral-200 overflow-hidden p-1">
                    {edu.logoUrl ? (
                      <img src={edu.logoUrl} alt={edu.institution} className="h-full w-full object-contain rounded-lg" />
                    ) : (
                      edu.logoInitials || <GraduationCap className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <h3 className="text-base font-bold text-black dark:text-neutral-50 leading-snug">
                      {edu.institution}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <p className="text-sm text-black dark:text-neutral-200 font-semibold">
                        {displayDegree}
                      </p>
                      {gpaVal && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-900 dark:text-amber-300 text-xs font-bold border border-amber-500/25">
                          <Trophy className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          CGPA: {gpaVal}
                        </div>
                      )}
                    </div>

                    <div className="pt-0.5">
                      <span className="flex items-center gap-1.5 text-xs text-black dark:text-neutral-400 font-mono whitespace-nowrap">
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
      </AnimatedSection>

      {/* Certifications */}
      <AnimatedSection delay={0.32}>
        <Certifications />
      </AnimatedSection>

      {/* Positions of Responsibility */}
      <AnimatedSection delay={0.35}>
        <section className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50 flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-amber-500" />
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              Leadership & Responsibility<span className="text-amber-500">.</span>
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {portfolioData.positionsOfResponsibility.map((pos, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-4 hover:scale-[1.01] hover:border-amber-500/50 dark:hover:border-amber-500/30 transition-all duration-200 flex gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start gap-1">
                    <h3 className="text-sm font-bold text-black dark:text-neutral-50 leading-tight">
                      {pos.role}
                    </h3>
                    <span className="flex items-center gap-1 text-xs text-black dark:text-neutral-400 font-mono whitespace-nowrap shrink-0">
                      <Calendar className="h-3 w-3 shrink-0 text-amber-500" />
                      {pos.period}
                    </span>
                  </div>
                  <p className="text-xs text-black dark:text-neutral-300 leading-relaxed font-medium">
                    {pos.organization}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* Interests / Passions */}
      <AnimatedSection delay={0.4}>
        <section className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50 flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500" />
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              Interests & Hobbies<span className="text-amber-500">.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {portfolioData.interests.map((interest) => (
              <span
                key={interest}
                className="inline-flex items-center rounded-lg border border-neutral-200 bg-neutral-50/50 px-3 py-1.5 text-xs font-semibold text-black dark:border-neutral-800/80 dark:bg-neutral-900/40 dark:text-neutral-200 hover:border-amber-500/50 transition-colors"
              >
                {interest}
              </span>
            ))}
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
