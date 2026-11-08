import { useId } from "react";

import { cn } from "@/lib/utils";

/** Renders the moon's lit portion for a cycle fraction (0 = new, 0.5 = full). */
export function MoonGlyph({ fraction, className }: { fraction: number; className?: string }) {
  const id = useId();
  const r = 50;
  const cx = 50;
  const cy = 50;
  const f = ((fraction % 1) + 1) % 1;
  const rx = Math.abs(Math.cos(2 * Math.PI * f)) * r;
  const waxing = f < 0.5;
  let d: string;
  if (waxing) {
    const sweepBack = f < 0.25 ? 0 : 1;
    d = `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepBack} ${cx} ${cy - r} Z`;
  } else {
    const sweepBack = f > 0.75 ? 1 : 0;
    d = `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepBack} ${cx} ${cy - r} Z`;
  }
  const isNew = f < 0.02 || f > 0.98;
  const isFull = Math.abs(f - 0.5) < 0.02;

  return (
    <svg viewBox="0 0 100 100" className={cn("overflow-visible", className)} aria-hidden>
      <defs>
        <radialGradient id={`${id}-lit`} cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="oklch(0.99 0.01 290)" />
          <stop offset="60%" stopColor="oklch(0.88 0.04 290)" />
          <stop offset="100%" stopColor="oklch(0.72 0.07 285)" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill="oklch(0.22 0.03 285)" />
      {!isNew && (
        <>
          <path d={isFull ? undefined : d} fill="oklch(0.85 0.08 300 / 0.5)" filter={`url(#${id}-glow)`} />
          {isFull ? (
            <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-lit)`} />
          ) : (
            <path d={d} fill={`url(#${id}-lit)`} />
          )}
        </>
      )}
      <circle cx={cx} cy={cy} r={r - 0.5} fill="none" stroke="oklch(1 0 0 / 0.12)" strokeWidth="1" />
    </svg>
  );
}
