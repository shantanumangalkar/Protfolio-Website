import Image from "next/image";
import { Project } from "@/data/portfolio";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const projectUrl = project.liveUrl || project.githubUrl || "#";

  return (
    <div className="group rounded-2xl overflow-hidden glass-card hover:scale-[1.01] hover:border-amber-500/40 dark:hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between">
      {/* Project Image Banner */}
      {project.imageUrl && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950 border-b border-neutral-200/50 dark:border-neutral-800/50">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity" />
        </div>
      )}

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold text-black dark:text-neutral-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
              {project.title}
            </h3>
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 text-black dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer"
              title="View Project"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <p className="text-xs sm:text-sm text-black dark:text-neutral-200 leading-relaxed font-medium">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-mono font-semibold bg-neutral-100 text-black border border-neutral-200/80 dark:bg-neutral-800/90 dark:text-amber-400 dark:border-neutral-700/80"
            >
              #{tech.toLowerCase()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
