import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import ProjectCard from "@/components/ProjectCard";
import AnimatedSection from "@/components/AnimatedSection";

export default function Projects() {
  return (
    <>
      {/* Header Navigation */}
      <AnimatedSection delay={0.05}>
        <div className="space-y-4 pt-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-amber-600 dark:text-neutral-400 dark:hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Back to Home
          </Link>
          <div className="space-y-2 border-b border-neutral-200/70 pb-4 dark:border-neutral-800/70">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="font-serif italic font-normal text-3xl md:text-5xl text-neutral-900 dark:text-neutral-50 tracking-tight">
                Projects<span className="text-amber-500">.</span>
              </h1>
              <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/20">
                {portfolioData.projects.length} Shipped
              </span>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl font-medium">
              An archive of software applications, libraries, and open-source packages I&apos;ve designed, optimized, or contributed to.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* All Projects Grid */}
      <AnimatedSection delay={0.15}>
        <section className="space-y-6">
          <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
            {portfolioData.projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
