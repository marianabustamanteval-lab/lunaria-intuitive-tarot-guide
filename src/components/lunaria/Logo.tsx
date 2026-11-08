import logo from "@/assets/lunaria-logo.png";
import { cn } from "@/lib/utils";

export function LunariaMark({ className, glow = false }: { className?: string; glow?: boolean }) {
  return (
    <span className={cn("relative inline-flex shrink-0 items-center justify-center", className)}>
      {glow && <span className="absolute inset-0 rounded-full bg-lavender/30 blur-2xl" aria-hidden />}
      <img src={logo} alt="" width={816} height={816} className="relative size-full object-contain" />
    </span>
  );
}

export function LunariaWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LunariaMark className="size-7" />
      <span className="text-sm font-semibold tracking-[0.32em] text-gradient">LUNARIA</span>
    </span>
  );
}
