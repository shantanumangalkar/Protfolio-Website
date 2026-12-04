import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PhotoHighlights from "@/components/PhotoHighlights";
import TechStack from "@/components/TechStack";
import Certifications from "@/components/Certifications";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import {
  AchievementsSection,
  EducationSection,
  InterestsSection,
  LeadershipSection,
} from "@/components/PortfolioSections";

export default function About() {
  return (
    <>
      {/* Header Navigation */}
      <AnimatedSection delay={0.05}>
        <div className="space-y-3 pt-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-amber-600 dark:text-neutral-400 dark:hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Back to Home
          </Link>
          <h1 className="font-serif italic font-normal text-3xl md:text-5xl text-neutral-900 dark:text-neutral-50 tracking-tight">
            About Me<span className="text-amber-500">.</span>
          </h1>
        </div>
      </AnimatedSection>

      {/* Biography / My Journey at Top */}
      <AnimatedSection delay={0.1}>
        <section className="space-y-4">
          <SectionHeading title="My Journey" />
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300 font-medium">
            <p>
              It all started with a simple question:{" "}
              <span className="font-bold text-amber-900 dark:text-amber-300 bg-amber-500/15 dark:bg-amber-400/15 px-2 py-0.5 rounded-lg border border-amber-500/30 shadow-2xs inline-block my-0.5">
                &quot;How does this actually work?&quot;
              </span>{" "}
              That curiosity pulled me into backend development, and I&apos;ve been obsessed with building things ever since.
            </p>
            <p>
              These days, you&apos;ll usually find me shipping projects with Java, Spring Boot, React, MySQL, and WebSockets turning random ideas into products people can actually use. I&apos;m all about writing clean code, solving real problems, and making systems that don&apos;t break under pressure.
            </p>
            <p>
              Along the way,{" "}
              <span className="font-bold text-amber-900 dark:text-amber-300 bg-amber-500/15 dark:bg-amber-400/15 px-2 py-0.5 rounded-lg border border-amber-500/30 shadow-2xs inline-block my-0.5">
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
        <AchievementsSection />
      </AnimatedSection>

      {/* Education */}
      <AnimatedSection delay={0.3}>
        <EducationSection />
      </AnimatedSection>

      {/* Certifications */}
      <AnimatedSection delay={0.32}>
        <Certifications />
      </AnimatedSection>

      {/* Positions of Responsibility */}
      <AnimatedSection delay={0.35}>
        <LeadershipSection />
      </AnimatedSection>

      {/* Interests / Passions */}
      <AnimatedSection delay={0.4}>
        <InterestsSection />
      </AnimatedSection>
    </>
  );
}
