import tarotBack from "@/assets/tarot-back.jpg";
import type { TarotCard } from "@/lib/tarot";
import { SUITS } from "@/lib/tarot";
import { cn } from "@/lib/utils";

export function TarotCardFace({
  card,
  reversed = false,
  className,
}: {
  card: Pick<TarotCard, "name" | "numeral" | "glyph" | "arcana" | "suit">;
  reversed?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[2/3.4] w-full flex-col items-center justify-between overflow-hidden rounded-2xl border border-silver/30 bg-aurora p-3 text-center shadow-glow",
        className,
      )}
      style={{ backgroundColor: "var(--night)" }}
    >
      <div className="absolute inset-1.5 rounded-xl border border-silver/15" aria-hidden />
      <div className={cn("flex size-full flex-col items-center justify-between", reversed && "rotate-180")}>
        <span className="text-[11px] font-semibold tracking-[0.25em] text-silver/80">{card.numeral}</span>
        <span className="text-iridescent text-4xl leading-none sm:text-5xl">{card.glyph}</span>
        <span className="px-1 text-[11px] leading-tight font-medium text-foreground/90 sm:text-xs">
          {card.name}
          {card.suit && <span className="block text-[9px] tracking-widest text-muted-foreground uppercase">{SUITS[card.suit].element}</span>}
        </span>
      </div>
    </div>
  );
}

export function TarotCardBack({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[2/3.4] w-full overflow-hidden rounded-2xl border border-silver/25 shadow-glow", className)}>
      <img src={tarotBack} alt="" width={640} height={1088} loading="lazy" className="size-full object-cover" />
    </div>
  );
}

/** A card that flips from back to face when `revealed` becomes true. */
export function FlipCard({
  card,
  reversed,
  revealed,
  onReveal,
  className,
}: {
  card: TarotCard;
  reversed: boolean;
  revealed: boolean;
  onReveal?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onReveal}
      disabled={revealed}
      aria-label={revealed ? `${card.name}${reversed ? " (invertida)" : ""}` : "Revelar carta"}
      className={cn("perspective block w-full disabled:cursor-default", className)}
    >
      <div
        className={cn(
          "relative preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
          revealed && "rotate-y-180",
        )}
      >
        <div className="backface-hidden">
          <TarotCardBack />
        </div>
        <div className="absolute inset-0 rotate-y-180 backface-hidden">
          <TarotCardFace card={card} reversed={reversed} />
        </div>
      </div>
    </button>
  );
}
