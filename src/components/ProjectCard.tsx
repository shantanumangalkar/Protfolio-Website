import Image from "next/image";
import { Project } from "@/data/portfolio";
import { ExternalLink, ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

const GithubSmallIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.3-5.4-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export default function ProjectCard({ project }: ProjectCardProps) {
  const primaryUrl = project.liveUrl || project.githubUrl || "#";

  return (
    <article className="group rounded-2xl overflow-hidden glass-card glass-card-interactive flex flex-col justify-between">
      {/* Project Image Banner */}
      {project.imageUrl && (
        <a
          href={primaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950 border-b border-neutral-200/60 dark:border-neutral-800/60 block"
        >
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-neutral-950/10 to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-300" />
          <span className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
      )}

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-neutral-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
              {project.title}
            </h3>
            <div className="flex items-center gap-1.5 shrink-0">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-neutral-200/80 bg-neutral-100/80 dark:border-neutral-800 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/40 transition-colors cursor-pointer"
                  title="View Source on GitHub"
                >
                  <GithubSmallIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-neutral-200/80 bg-neutral-100/80 dark:border-neutral-800 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/40 transition-colors cursor-pointer"
                  title="View Live Demo"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-mono font-medium bg-neutral-100/90 text-neutral-700 border border-neutral-200/80 dark:bg-neutral-800/80 dark:text-amber-400/95 dark:border-neutral-700/70"
            >
              #{tech.toLowerCase()}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
