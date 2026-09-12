"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { 
  MapPin, 
  Mail, 
  ArrowRight, 
  Calendar, 
  Award,
  ExternalLink,
  Code2,
  Trophy,
  GraduationCap,
  UserCheck,
  CheckCircle2,
  Heart,
  Check
} from "lucide-react";

import { portfolioData } from "@/data/portfolio";
import TechStack from "@/components/TechStack";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import GitHubCalendar from "@/components/GitHubCalendar";
import LeetCodeCalendar from "@/components/LeetCodeCalendar";
import PhotoHighlights from "@/components/PhotoHighlights";
import ProjectCard from "@/components/ProjectCard";
import Certifications from "@/components/Certifications";
import AnimatedSection from "@/components/AnimatedSection";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.3-5.4-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.553a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.553 9.388.553 9.388.553s7.518 0 9.388-.553a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

export default function Home() {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleEmailClick = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(portfolioData.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 3000);
    }
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "github":
        return <GithubIcon className="h-4 w-4" />;
      case "linkedin":
        return <LinkedinIcon className="h-4 w-4" />;
      case "twitter":
      case "x":
        return <TwitterIcon className="h-4 w-4" />;
      case "youtube":
        return <YoutubeIcon className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <>
      {/* Toast Notification for Email Copy */}
      {emailCopied && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-xs font-semibold text-white shadow-xl dark:bg-neutral-100 dark:text-neutral-900 animate-bounce">
          <Check className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
          <span>Email copied: {portfolioData.email}</span>
        </div>
      )}

      {/* Hero profile segment */}
      <AnimatedSection delay={0.1}>
        <section id="hero" className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8 pt-4">
          {/* Avatar */}
          <div className="relative h-28 w-28 shrink-0 md:h-32 md:w-32 overflow-hidden rounded-full border-[6px] border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 shadow-md mx-auto md:mx-0">
            <Image
              src="/shantanu-avatar.png"
              alt={portfolioData.name}
              fill
              priority
              loading="eager"
              sizes="(max-width: 768px) 112px, 128px"
              className="object-cover"
            />
          </div>

          {/* Hero Bio */}
          <div className="flex-1 space-y-4 text-center md:text-left">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl dark:text-neutral-50 font-sans flex flex-wrap items-center justify-center md:justify-start gap-2">
                Hi, I&apos;m <span className="font-extrabold text-black dark:text-white">Shantanu</span>
                <svg className="h-6.5 w-6.5 text-blue-500 shrink-0 inline-block align-middle drop-shadow-sm" viewBox="0 0 24 24" fill="none">
                  <path d="M22.5 12.5c0-1.58-.8-2.97-2-3.79.44-1.61.15-3.36-.84-4.35-1-1-2.74-1.29-4.35-.84C14.47 2.3 13.08 1.5 11.5 1.5s-2.97.8-3.79 2c-1.61-.44-3.36-.15-4.35.84-1 1-1.29 2.74-.84 4.35-1.2 1.02-2 2.41-2 4 0 1.58.8 2.97 2 3.79-.44 1.61-.15 3.36.84 4.35 1 1 2.74 1.29 4.35.84 1.02 1.2 2.41 2 4 2 1.58 0 2.97-.8 3.79-2 1.61.44 3.36.15 4.35-.84 1-1 1.29-2.74.84-4.35 1.2-1.02 2-2.41 2-4z" fill="#3B82F6"/>
                  <path d="M9.8 15.6L6.3 12.1L7.7 10.7L9.8 12.8L16.3 6.3L17.7 7.7L9.8 15.6Z" fill="white"/>
                </svg>
              </h1>
              <p className="text-base font-semibold text-black dark:text-neutral-200 leading-relaxed max-w-xl mx-auto md:mx-0">
                {portfolioData.tagline}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-black dark:text-neutral-200 font-medium max-w-xl mx-auto md:mx-0">
              IT B.Tech student building backend systems that actually scale. I enjoy turning ideas into working products through hackathons, research, and practical projects.
            </p>

            {/* Quick Stats & Coordinates */}
            <div className="space-y-2.5 pt-2 text-xs font-mono text-black dark:text-neutral-200 flex flex-col items-center md:items-start max-w-xl mx-auto md:mx-0">
              <div className="flex items-center gap-2.5">
                <Code2 className="h-4 w-4 text-amber-500 shrink-0" />
                <span>Software Engineer Intern @<span className="font-bold text-black dark:text-white">Northern Lights Analytics</span></span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-amber-500 shrink-0" />
                <span>Nagpur, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                <a 
                  href={`mailto:${portfolioData.email}`} 
                  onClick={handleEmailClick}
                  className="hover:text-amber-500 hover:underline transition-colors font-semibold"
                >
                  {portfolioData.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Trophy className="h-4 w-4 text-amber-500 shrink-0" />
                <span className="font-bold text-amber-800 dark:text-amber-400">3x National Hackathon Winner</span>
              </div>
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-indigo-500 shrink-0" />
                <span>IT @SVPCET, Nagpur, graduating 2027</span>
              </div>
            </div>

            {/* Socials & CTA Row */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <div className="flex gap-2">
                {portfolioData.socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white hover:bg-neutral-50 hover:border-neutral-400 text-black dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900 dark:hover:border-neutral-700 dark:text-neutral-200 transition-all duration-200"
                    title={social.platform}
                  >
                    {getSocialIcon(social.iconName)}
                  </a>
                ))}
              </div>

              <div className="flex gap-2">
                <Link
                  href="/projects"
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-black px-4 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200 transition-all duration-200 shadow-sm cursor-pointer"
                >
                  Projects
                </Link>
                {portfolioData.calComUsername && (
                  <a
                    href={`https://cal.com/${portfolioData.calComUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4 text-xs font-semibold text-black hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:bg-neutral-900 transition-all duration-200 shadow-sm cursor-pointer"
                  >
                    <Calendar className="h-3.5 w-3.5 text-amber-500" />
                    Book Call
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Photo Highlights */}
      <AnimatedSection delay={0.15}>
        <PhotoHighlights />
      </AnimatedSection>

      {/* Technologies & Skills strip below photo */}
      <AnimatedSection delay={0.2}>
        <TechStack />
      </AnimatedSection>

      {/* Experience timeline */}
      <AnimatedSection delay={0.25}>
        <ExperienceTimeline />
      </AnimatedSection>

      {/* Achievements & Learning Section */}
      <AnimatedSection delay={0.3}>
        <section id="achievements" className="space-y-4">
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

      {/* Leadership & Responsibility Section */}
      <AnimatedSection delay={0.35}>
        <section id="leadership" className="space-y-4">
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

      {/* Education Section */}
      <AnimatedSection delay={0.4}>
        <section id="education" className="space-y-4">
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

      {/* Coding Activity Graphs (GitHub & LeetCode) */}
      <AnimatedSection delay={0.45}>
        <section id="contributions" className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2.5 dark:border-neutral-800/50 flex items-center justify-between">
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              Coding Activity<span className="text-amber-500">.</span>
            </h2>
            <div className="flex items-center gap-2.5 text-xs text-black dark:text-neutral-500 font-mono">
              <a
                href={`https://github.com/${portfolioData.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-600 dark:hover:text-neutral-200 transition-colors"
              >
                GitHub
              </a>
              <span>•</span>
              <a
                href={`https://leetcode.com/u/${portfolioData.leetcodeUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-600 dark:hover:text-neutral-200 transition-colors"
              >
                LeetCode
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            <GitHubCalendar />
            <LeetCodeCalendar />
          </div>
        </section>
      </AnimatedSection>

      {/* Featured Projects Section */}
      <AnimatedSection delay={0.5}>
        <section id="projects" className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2.5 dark:border-neutral-800/50 flex items-center justify-between">
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              Featured Projects<span className="text-amber-500">.</span>
            </h2>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-black hover:text-amber-600 dark:text-neutral-400 dark:hover:text-neutral-200 transition-colors cursor-pointer"
            >
              See all projects
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
            {portfolioData.projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* Research Publications */}
      <AnimatedSection delay={0.55}>
        <section id="research" className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50">
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              Research Publications<span className="text-amber-500">.</span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {portfolioData.researchPublications.map((pub, idx) => (
              <div
                key={idx}
                className="p-4.5 rounded-2xl glass-card hover:scale-[1.01] hover:border-amber-500/50 dark:hover:border-amber-500/30 transition-all duration-200 flex gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  <Award className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col justify-between sm:flex-row sm:items-start gap-2">
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-black dark:text-neutral-50 leading-snug">
                        {pub.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-black dark:text-neutral-200 font-medium">
                        {pub.conference}
                      </p>
                      {pub.doi && (
                        <p className="text-xs text-black dark:text-neutral-400 font-mono">
                          DOI: {pub.doi}
                        </p>
                      )}
                    </div>
                    {pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-black hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                      >
                        View Paper
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* Certifications Section */}
      <AnimatedSection delay={0.58}>
        <Certifications />
      </AnimatedSection>

      {/* Interests & Hobbies Section */}
      <AnimatedSection delay={0.6}>
        <section id="interests" className="space-y-4">
          <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50 flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500" />
            <h2 className="font-serif italic font-normal text-2xl md:text-3xl text-black dark:text-neutral-50 tracking-tight">
              Interests & Hobbies<span className="text-amber-500">.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {portfolioData.interests.map((interest) => (
              <span
                key={interest}
                className="inline-flex items-center rounded-xl border border-neutral-200/80 bg-white/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-black dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-200 hover:border-amber-500/50 transition-colors shadow-2xs"
              >
                {interest}
              </span>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* Contact CTA Section */}
      <AnimatedSection delay={0.65}>
        <section id="contact" className="space-y-4">
          <div className="rounded-2xl glass-card p-6 text-center space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-black dark:text-neutral-50">
              Have an idea or just want to talk?
            </h2>
            <p className="mx-auto max-w-md text-xs sm:text-sm leading-relaxed text-black dark:text-neutral-200 font-medium">
              I&apos;m always open to discussing new opportunities, SaaS partnerships, or just chatting about neat coding projects. Hit me up below!
            </p>

            <div className="flex justify-center gap-3 pt-1">
              <a
                href={`mailto:${portfolioData.email}`}
                onClick={handleEmailClick}
                className="inline-flex h-9.5 items-center justify-center gap-1.5 rounded-lg bg-black px-4.5 text-xs sm:text-sm font-semibold text-white hover:bg-neutral-850 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200 transition-all duration-200 shadow-sm cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                {emailCopied ? "Email Copied!" : "Email Me"}
              </a>
              {portfolioData.calComUsername && (
                <a
                  href={`https://cal.com/${portfolioData.calComUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9.5 items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4.5 text-xs sm:text-sm font-semibold text-black hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 transition-all duration-200 shadow-sm cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-amber-500" />
                  Book Call
                </a>
              )}
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
