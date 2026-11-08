import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("animate-rise space-y-3 pt-6 pb-2", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <div className="flex items-end justify-between gap-4">
        <h1 className="display-title text-4xl text-gradient sm:text-5xl">
          {title}
          {accent && (
            <>
              {" "}
              <span className="serif-accent text-iridescent">{accent}</span>
            </>
          )}
        </h1>
        {action}
      </div>
      {description && <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>}
    </header>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-lg font-semibold tracking-tight">{children}</h2>
      {action}
    </div>
  );
}
