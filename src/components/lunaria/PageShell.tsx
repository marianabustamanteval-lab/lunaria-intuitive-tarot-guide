import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Standard scrollable page container that leaves room for the floating bottom nav. */
export function PageShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <main className={cn("mx-auto w-full max-w-3xl px-5 pt-[max(env(safe-area-inset-top),8px)] pb-36", className)}>
      {children}
    </main>
  );
}
