import { portfolioData } from "@/data/portfolio";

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
      <div className="border-b border-neutral-200/50 pb-2 dark:border-neutral-800/50">
        <h2 className="font-serif italic font-normal text-2xl text-black dark:text-neutral-50 tracking-tight">
          Technologies & Skills<span className="text-amber-500">.</span>
        </h2>
      </div>

      <div className="flex flex-wrap gap-2 pt-1.5">
        {allTechItems.map((tech) => {
          const isDarkLogo = needsInvertInDarkMode.includes(tech.slug.toLowerCase());
          return (
            <div
              key={tech.name}
              className="glass-card rounded-lg h-7 px-2.5 flex items-center gap-1.5 hover:scale-[1.03] hover:border-amber-500/50 hover:bg-amber-50/5 dark:hover:border-amber-500/30 transition-all duration-200"
            >
              <img
                src={`https://cdn.simpleicons.org/${tech.slug}`}
                alt={tech.name}
                className={`h-3.5 w-3.5 object-contain ${
                  isDarkLogo ? "dark:invert" : ""
                }`}
                loading="lazy"
              />
              <span className="text-[11px] font-medium text-black dark:text-neutral-200">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
