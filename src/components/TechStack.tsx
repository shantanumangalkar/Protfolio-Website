import { portfolioData } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function TechStack() {
  const needsInvertInDarkMode = [
    "nextdotjs",
    "express",
    "apachekafka",
    "anthropic",
    "vercel",
    "socketdotio",
    "github",
    "openjdk",
    "hibernate",
    "jsonwebtokens",
    "intellijidea",
    "sqlite",
  ];

  // Gather unique items across categories
  const allTechItems = Array.from(
    new Map(
      portfolioData.techCategories
        .flatMap((c) => c.items)
        .map((item) => [item.name, item])
    ).values()
  );

  return (
    <section id="tech-stack" className="space-y-4">
      <SectionHeading title="Technologies & Skills" />

      <div className="flex flex-wrap gap-2 pt-1">
        {allTechItems.map((tech) => {
          const isDarkLogo = needsInvertInDarkMode.includes(tech.slug.toLowerCase());
          return (
            <div
              key={tech.name}
              className="glass-card glass-card-interactive rounded-lg h-7.5 px-2.5 flex items-center gap-1.5 cursor-default"
            >
              <img
                src={`https://cdn.simpleicons.org/${tech.slug}`}
                alt={tech.name}
                className={`h-3.5 w-3.5 object-contain ${
                  isDarkLogo ? "dark:invert" : ""
                }`}
                loading="lazy"
              />
              <span className="text-[11px] font-medium text-neutral-800 dark:text-neutral-200">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
