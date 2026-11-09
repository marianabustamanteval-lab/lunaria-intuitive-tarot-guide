import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, ChevronRight, Gem, Hash, Moon } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import { LunariaMark } from "@/components/lunaria/Logo";
import { MoonGlyph } from "@/components/lunaria/MoonGlyph";
import { SectionTitle } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { FlipCard } from "@/components/lunaria/TarotCardView";
import { useStartChat } from "@/hooks/use-start-chat";
import { CRYSTALS, DAILY_QUESTIONS, greetingFor, localISODate, pickDaily } from "@/lib/daily";
import { getMode, isModeId } from "@/lib/modes";
import { PHASES, getMoonPhase } from "@/lib/moon";
import { profileQuery, threadsQuery } from "@/lib/queries";
import { cardForSeed } from "@/lib/tarot";

export const Route = createFileRoute("/_authenticated/inicio")({
  head: () => ({
    meta: [
      { title: "Inicio — LUNARIA" },
      { name: "description", content: "Tu espacio diario en LUNARIA: pregunta del día, carta del día, luna y accesos rápidos." },
      { property: "og:title", content: "Inicio — LUNARIA" },
      { property: "og:description", content: "Tu espacio diario en LUNARIA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(profileQuery()),
      context.queryClient.ensureQueryData(threadsQuery()),
    ]),
  component: Home,
});

const QUICK = [
  { to: "/tarot", glyph: "✦", title: "Tarot", text: "Tiradas y arcanos" },
  { to: "/manifestacion", glyph: "✧", title: "Manifestación", text: "Diario e intenciones" },
  { to: "/astrologia", glyph: "☉", title: "Astrología", text: "Signos y compatibilidad" },
  { to: "/intuicion", glyph: "◐", title: "Intuición", text: "Conócete mejor" },
] as const;

function Home() {
  const { user } = Route.useRouteContext();
  const { data: profile } = useSuspenseQuery(profileQuery());
  const { data: threads } = useSuspenseQuery(threadsQuery());
  const { start, pending } = useStartChat();
  const [draft, setDraft] = useState("");
  const [cardRevealed, setCardRevealed] = useState(false);

  const now = useMemo(() => new Date(), []);
  const name = profile?.display_name?.split(" ")[0] || "alma";
  const question = pickDaily(DAILY_QUESTIONS, now);
  const crystal = pickDaily(CRYSTALS, now, 3);
  const moon = getMoonPhase(now);
  const dayCard = cardForSeed(`${localISODate(now)}-${user.id}`);
  const dayNumber = ((now.getDate() + now.getMonth() + 1 + now.getFullYear()) % 9) + 1;

  function onAsk(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    start(isModeId(profile?.preferred_mode) ? profile.preferred_mode : "amiga", draft);
  }

  return (
    <PageShell>
      {/* Top bar */}
      <div className="flex items-center justify-between pt-4">
        <div className="flex items-center gap-2">
          <LunariaMark className="size-8" />
          <span className="text-xs font-semibold tracking-[0.32em] text-gradient">LUNARIA</span>
        </div>
        <Link to="/luna" className="glass flex items-center gap-2 rounded-full px-3 py-1.5 text-xs">
          <MoonGlyph fraction={moon.fraction} className="size-4" />
          {moon.name}
        </Link>
      </div>

      {/* Greeting */}
      <section className="pt-10 pb-6 animate-rise">
        <p className="eyebrow">
          {now.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
        </p>
        <h1 className="display-title mt-3 text-5xl text-gradient sm:text-6xl">
          {greetingFor(now)},
          <br />
          <span className="serif-accent text-iridescent">{name}.</span>
        </h1>
      </section>

      {/* Chat entry */}
      <form onSubmit={onAsk} className="glass-strong hairline-top relative rounded-[2rem] p-5 shadow-glow animate-rise">
        <div className="flex items-center gap-3">
          <LunariaMark className="size-10" glow />
          <div>
            <p className="text-sm font-semibold">Habla con LUNARIA</p>
            <p className="text-xs text-muted-foreground">Cuéntale lo que sea. Te escucha.</p>
          </div>
        </div>
        <div className="mt-4 flex items-end gap-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onAsk(e);
              }
            }}
            rows={2}
            placeholder="¿Qué hay en tu corazón hoy?"
            className="min-h-14 flex-1 resize-none bg-transparent text-[15px] placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            disabled={pending || !draft.trim()}
            aria-label="Enviar"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground transition-opacity disabled:opacity-40"
          >
            <ArrowUp className="size-5" />
          </button>
        </div>
      </form>

      {/* Daily question */}
      <button
        type="button"
        onClick={() => start("guia", `Quiero reflexionar sobre la pregunta del día: "${question}"`)}
        className="surface-card hairline-top mt-4 block w-full rounded-[2rem] p-6 text-left animate-rise"
      >
        <p className="eyebrow">Pregunta del día</p>
        <p className="serif-accent mt-3 text-2xl leading-snug text-foreground">“{question}”</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm text-lavender">
          Reflexionar con LUNARIA <ArrowUpRight className="size-4" />
        </span>
      </button>

      {/* Quick access */}
      <section className="mt-10">
        <SectionTitle>Explora</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          {QUICK.map((q) => (
            <Link
              key={q.to}
              to={q.to}
              className="surface-card hairline-top group rounded-3xl p-5 transition-transform active:scale-[0.98]"
            >
              <span className="text-iridescent text-3xl">{q.glyph}</span>
              <p className="mt-4 font-semibold">{q.title}</p>
              <p className="text-xs text-muted-foreground">{q.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Daily discovery */}
      <section className="mt-10">
        <SectionTitle>Descubrimiento diario</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-[180px_1fr]">
          <div className="glass rounded-3xl p-4">
            <p className="eyebrow mb-3 text-center">Carta del día</p>
            <div className="mx-auto w-32">
              <FlipCard
                card={dayCard}
                reversed={dayCard.isReversed}
                revealed={cardRevealed}
                onReveal={() => setCardRevealed(true)}
              />
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {cardRevealed ? `${dayCard.name}${dayCard.isReversed ? " · invertida" : ""}` : "Toca para revelar"}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {cardRevealed && (
              <div className="glass rounded-3xl p-5 animate-rise">
                <p className="text-sm font-semibold">{dayCard.name}</p>
                <p className="text-xs tracking-wide text-lavender">{dayCard.keywords}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {dayCard.isReversed ? dayCard.reversed : dayCard.upright}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    start(
                      "tarotista",
                      `Mi carta del día es ${dayCard.name}${dayCard.isReversed ? " invertida" : ""}. ¿Qué mensaje puede tener para mí hoy?`,
                    )
                  }
                  className="mt-3 inline-flex items-center gap-1 text-sm text-lavender"
                >
                  Profundizar <ArrowUpRight className="size-4" />
                </button>
              </div>
            )}
            <div className="glass flex items-start gap-4 rounded-3xl p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-glass-strong">
                <Hash className="size-5 text-lavender" />
              </span>
              <div>
                <p className="text-sm font-semibold">Número del día · {dayNumber}</p>
                <p className="text-sm text-muted-foreground">Observa dónde aparece hoy esta energía.</p>
              </div>
            </div>
            <div className="glass flex items-start gap-4 rounded-3xl p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-glass-strong">
                <Gem className="size-5 text-lavender" />
              </span>
              <div>
                <p className="text-sm font-semibold">Cristal del día · {crystal.name}</p>
                <p className="text-sm text-muted-foreground">{crystal.meaning}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moon */}
      <Link to="/luna" className="surface-card hairline-top mt-10 flex items-center gap-5 rounded-[2rem] p-6">
        <MoonGlyph fraction={moon.fraction} className="size-20 shrink-0 animate-float" />
        <div className="min-w-0 flex-1">
          <p className="eyebrow flex items-center gap-1.5">
            <Moon className="size-3" /> La luna hoy
          </p>
          <p className="mt-1 text-xl font-semibold">{moon.name}</p>
          <p className="text-sm text-muted-foreground">{PHASES[moon.id].energy}</p>
          <p className="mt-1 text-xs text-lavender">{Math.round(moon.illumination * 100)}% iluminada</p>
        </div>
        <ChevronRight className="size-5 text-muted-foreground" />
      </Link>

      {/* Recent conversations */}
      {threads.length > 0 && (
        <section className="mt-10">
          <SectionTitle
            action={
              <Link to="/chat" className="text-sm text-lavender">
                Ver todo
              </Link>
            }
          >
            Continúa conversando
          </SectionTitle>
          <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5">
            {threads.slice(0, 6).map((t) => (
              <Link
                key={t.id}
                to="/chat/$threadId"
                params={{ threadId: t.id }}
                search={{ q: undefined }}
                className="glass w-56 shrink-0 rounded-3xl p-4"
              >
                <span className="text-iridescent text-xl">{getMode(t.mode).glyph}</span>
                <p className="mt-2 line-clamp-2 text-sm font-medium">{t.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{getMode(t.mode).short}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
