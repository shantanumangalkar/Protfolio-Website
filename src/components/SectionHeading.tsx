import { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export default function SectionHeading({
  title,
  action,
  icon,
}: SectionHeadingProps) {
  return (
    <div className="border-b border-neutral-200/70 pb-2.5 dark:border-neutral-800/70 flex items-center justify-between gap-4">
      <h2 className="font-serif italic font-normal text-2xl sm:text-3xl text-neutral-900 dark:text-neutral-50 tracking-tight flex items-center gap-2.5">
        {icon && <span className="shrink-0">{icon}</span>}
        <span>
          {title}
          <span className="text-amber-500">.</span>
        </span>
      </h2>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
