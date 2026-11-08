import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useStartChat } from "@/hooks/use-start-chat";
import type { ModeId } from "@/lib/modes";
import { cn } from "@/lib/utils";

import { LunariaMark } from "./Logo";

export function AskLunariaButton({
  mode,
  prompt,
  label = "Preguntar a LUNARIA",
  variant = "glass",
  className,
}: {
  mode: ModeId;
  prompt: string;
  label?: string;
  variant?: "glass" | "hero";
  className?: string;
}) {
  const { start, pending } = useStartChat();
  return (
    <Button
      type="button"
      variant={variant}
      size="lg"
      disabled={pending}
      onClick={() => start(mode, prompt)}
      className={cn("h-11 gap-2 px-5", className)}
    >
      <LunariaMark className="size-5" />
      {pending ? "Abriendo…" : label}
      <ArrowUpRight className="size-4 opacity-70" />
    </Button>
  );
}
