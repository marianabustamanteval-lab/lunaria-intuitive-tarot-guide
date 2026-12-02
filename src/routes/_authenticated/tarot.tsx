import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { BookmarkPlus, RotateCcw, Search, Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { AskLunariaButton } from "@/components/lunaria/AskLunaria";
import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { FlipCard, TarotCardBack, TarotCardFace } from "@/components/lunaria/TarotCardView";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { addFavorite } from "@/lib/queries";
import {
  SPREADS,
  SUITS,
  TAROT_DECK,
  TOPICS,
  drawCards,
  type DrawnCard,
  type TarotCard,
} from "@/lib/tarot";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/tarot")({
  head: () => ({
    meta: [
      { title: "Tarot — LUNARIA" },
      {
        name: "description",
        content: "Lecturas de tarot interactivas y los 78 arcanos explicados.",
      },
      { property: "og:title", content: "Tarot — LUNARIA" },
      {
        property: "og:description",
        content: "Lecturas de tarot interactivas y los 78 arcanos explicados.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TarotPage,
});

type Phase = "setup" | "shuffling" | "reading";

function TarotPage() {
  const queryClient = useQueryClient();
  const [spreadId, setSpreadId] = useState(SPREADS[1]?.id ?? "tres");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("General");
  const [question, setQuestion] = useState("");
  const [phase, setPhase] = useState<Phase>("setup");
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [revealed, setRevealed] = useState<boolean[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"todos" | "mayor" | keyof typeof SUITS>("todos");
  const [selected, setSelected] = useState<TarotCard | null>(null);

  const spread = SPREADS.find((s) => s.id === spreadId) ?? {
    id: "una",
    name: "Una carta",
    description: "Un mensaje",
    positions: ["Mensaje"],
  };
  const allRevealed = revealed.length > 0 && revealed.every(Boolean);

  function shuffle() {
    setPhase("shuffling");
    setTimeout(() => {
      setCards(drawCards(spread.positions.length, spread.positions));
      setRevealed(spread.positions.map(() => false));
      setPhase("reading");
    }, 1100);
  }

  function reset() {
    setPhase("setup");
    setCards([]);
    setRevealed([]);
  }

  const readingSummary = useMemo(
    () =>
      cards
        .map((c) => `- ${c.position}: ${c.name}${c.isReversed ? " (invertida)" : ""}`)
        .join("\n"),
    [cards],
  );

  const interpretPrompt = `Hice una tirada "${spread.name}" sobre ${topic.toLowerCase()}${
    question.trim() ? ` con la pregunta: "${question.trim()}"` : ""
  }. Me salieron estas cartas:\n${readingSummary}\n\n¿Me ayudas a interpretarla carta por carta y en conjunto? (No vuelvas a sacar cartas: usa estas.)`;

  async function saveReading() {
    try {
      await addFavorite({
        kind: "lectura",
        title: `${spread.name} · ${topic}${question.trim() ? ` — ${question.trim()}` : ""}`,
        content: cards
          .map(
            (c) =>
              `**${c.position}: ${c.name}${c.isReversed ? " (invertida)" : ""}** — ${c.isReversed ? c.reversed : c.upright}`,
          )
          .join("\n\n"),
      });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      toast.success("Lectura guardada en favoritos ✦");
    } catch {
      toast.error("No se pudo guardar la lectura.");
    }
  }

  const deck = TAROT_DECK.filter((c) => {
    if (filter === "mayor" && c.arcana !== "mayor") return false;
    if (filter !== "todos" && filter !== "mayor" && c.suit !== filter) return false;
    if (search && !`${c.name} ${c.keywords}`.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  return (
    <PageShell>
      <PageHeader
        eyebrow="Tarot y oráculos"
        title="Las cartas"
        accent="hablan."
        description="Una lectura es un espejo simbólico para reflexionar, no una predicción. Respira, formula tu pregunta y baraja."
      />

      {phase === "setup" && (
        <section className="mt-6 space-y-6 animate-rise">
          <div>
            <p className="eyebrow mb-3">Tirada</p>
            <div className="grid grid-cols-2 gap-2.5">
              {SPREADS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSpreadId(s.id)}
                  className={cn(
                    "glass rounded-2xl p-4 text-left transition-all",
                    s.id === spreadId && "bg-glass-strong ring-1 ring-lavender/60",
                  )}
                >
                  <p className="text-sm font-semibold">{s.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{s.description}</p>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">Tema</p>
            <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={cn(
                    "glass shrink-0 rounded-full px-4 py-2 text-sm",
                    t === topic && "bg-primary text-primary-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">Tu pregunta (opcional)</p>
            <Textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="¿Qué necesito saber sobre…?"
              className="glass min-h-20 rounded-2xl border-0 text-[15px]"
            />
            <p className="mt-2 text-xs text-muted-foreground">
              Consejo: las preguntas abiertas («¿qué necesito saber…?») funcionan mejor que las de
              sí o no.
            </p>
          </div>
          <Button variant="hero" size="xl" className="w-full" onClick={shuffle}>
            <Shuffle className="size-4" /> Barajar y sacar {spread.positions.length}{" "}
            {spread.positions.length === 1 ? "carta" : "cartas"}
          </Button>
        </section>
      )}

      {phase === "shuffling" && (
        <div className="flex flex-col items-center py-16">
          <div className="relative h-56 w-36">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="animate-shuffle absolute inset-0"
                style={{ animationDelay: `${i * 120}ms`, transform: `rotate(${(i - 1) * 6}deg)` }}
              >
                <TarotCardBack />
              </div>
            ))}
          </div>
          <p className="serif-accent mt-8 text-xl text-foreground/80">Barajando con intención…</p>
        </div>
      )}

      {phase === "reading" && (
        <section className="mt-6 animate-rise">
          <p className="text-center text-sm text-muted-foreground">
            {allRevealed ? `${spread.name} · ${topic}` : "Toca cada carta para revelarla"}
          </p>
          <div
            className={cn(
              "mx-auto mt-5 grid gap-3",
              cards.length === 1
                ? "max-w-40 grid-cols-1"
                : cards.length === 3
                  ? "max-w-md grid-cols-3"
                  : "grid-cols-3 sm:grid-cols-5",
            )}
          >
            {cards.map((c, i) => (
              <div key={c.id} className="flex flex-col items-center gap-2">
                <FlipCard
                  card={c}
                  reversed={c.isReversed}
                  revealed={revealed[i] ?? false}
                  onReveal={() => setRevealed((r) => r.map((v, j) => (j === i ? true : v)))}
                />
                <span className="text-center text-[11px] font-medium text-muted-foreground">
                  {c.position}
                </span>
              </div>
            ))}
          </div>

          {allRevealed && (
            <div className="mt-8 space-y-3">
              {cards.map((c) => (
                <div key={c.id} className="glass rounded-3xl p-5 animate-rise">
                  <p className="eyebrow">{c.position}</p>
                  <p className="mt-1 font-semibold">
                    {c.name}
                    {c.isReversed && <span className="ml-2 text-xs text-lavender">invertida</span>}
                  </p>
                  <p className="text-xs text-lavender">{c.keywords}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {c.isReversed ? c.reversed : c.upright}
                  </p>
                </div>
              ))}
              <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                <AskLunariaButton
                  mode="tarotista"
                  prompt={interpretPrompt}
                  label="Interpretar con LUNARIA"
                  variant="hero"
                  className="flex-1"
                />
                <Button variant="glass" size="lg" className="h-11" onClick={saveReading}>
                  <BookmarkPlus /> Guardar
                </Button>
                <Button variant="glass" size="lg" className="h-11" onClick={reset}>
                  <RotateCcw /> Nueva tirada
                </Button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Deck explorer */}
      <section className="mt-14">
        <SectionTitle>Los 78 arcanos</SectionTitle>
        <div className="relative">
          <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Busca una carta o palabra clave"
            className="glass h-11 rounded-full border-0 pl-10"
          />
        </div>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5">
          {(["todos", "mayor", "bastos", "copas", "espadas", "oros"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "glass shrink-0 rounded-full px-4 py-1.5 text-sm capitalize",
                f === filter && "bg-primary text-primary-foreground",
              )}
            >
              {f === "mayor" ? "Mayores" : f}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
          {deck.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelected(c)}
              className="transition-transform active:scale-95"
            >
              <TarotCardFace card={c} />
            </button>
          ))}
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="glass-strong max-h-[90dvh] overflow-y-auto rounded-3xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selected.name}</DialogTitle>
              </DialogHeader>
              <div className="mx-auto w-32">
                <TarotCardFace card={selected} />
              </div>
              <p className="text-center text-sm text-lavender">{selected.keywords}</p>
              <p className="text-xs text-muted-foreground">
                {selected.arcana === "mayor"
                  ? `Arcano mayor ${selected.numeral}`
                  : `Arcano menor · ${SUITS[selected.suit!].name} · ${SUITS[selected.suit!].element} (${SUITS[selected.suit!].theme})`}
              </p>
              <div className="space-y-3">
                <div className="glass rounded-2xl p-4">
                  <p className="eyebrow">Al derecho</p>
                  <p className="mt-1 text-sm">{selected.upright}</p>
                </div>
                <div className="glass rounded-2xl p-4">
                  <p className="eyebrow">Invertida</p>
                  <p className="mt-1 text-sm">{selected.reversed}</p>
                </div>
              </div>
              <AskLunariaButton
                mode="tarotista"
                prompt={`¿Qué significa la carta ${selected.name}? Explícame su simbolismo, al derecho y al revés, y cómo se lee en el amor, el trabajo y el autoconocimiento.`}
                label="Profundizar con LUNARIA"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
