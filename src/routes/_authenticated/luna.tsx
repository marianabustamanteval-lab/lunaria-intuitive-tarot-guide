import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

import { AskLunariaButton } from "@/components/lunaria/AskLunaria";
import { MoonGlyph } from "@/components/lunaria/MoonGlyph";
import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { Button } from "@/components/ui/button";
import { PHASES, getMoonPhase, nextPhaseDate, type PhaseId } from "@/lib/moon";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/luna")({
  head: () => ({
    meta: [
      { title: "Calendario lunar — LUNARIA" },
      { name: "description", content: "Fase lunar de hoy, calendario del mes y rituales simbólicos para cada fase." },
      { property: "og:title", content: "Calendario lunar — LUNARIA" },
      { property: "og:description", content: "Fase lunar de hoy, calendario del mes y rituales simbólicos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MoonPage,
});

const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];

function MoonPage() {
  const today = useMemo(() => new Date(), []);
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState<Date>(today);
  const moon = getMoonPhase(selected);
  const nextFull = nextPhaseDate(today, 0.5);
  const nextNew = nextPhaseDate(today, 0);

  const days = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(year, month + 1, 0).getDate();
    const cells: Array<Date | null> = Array.from({ length: offset }, () => null);
    for (let d = 1; d <= count; d++) cells.push(new Date(year, month, d, 21));
    return cells;
  }, [cursor]);

  const fmt = (d: Date) => d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "long" });

  return (
    <PageShell>
      <PageHeader eyebrow="Ciclos lunares" title="La luna" accent="te acompaña." />

      <section className="flex flex-col items-center py-8 text-center animate-rise">
        <MoonGlyph fraction={moon.fraction} className="size-44 animate-float drop-shadow-[0_0_40px_oklch(0.84_0.095_300/0.35)]" />
        <p className="eyebrow mt-8">{fmt(selected)}</p>
        <h2 className="display-title mt-2 text-4xl text-gradient">{moon.name}</h2>
        <p className="mt-1 text-sm text-lavender">
          {Math.round(moon.illumination * 100)}% iluminada · día {Math.floor(moon.age) + 1} del ciclo
        </p>
        <p className="mt-4 max-w-md text-[15px] text-muted-foreground">{PHASES[moon.id].energy}</p>
        <div className="glass mt-5 max-w-md rounded-2xl p-4 text-left">
          <p className="eyebrow">Ritual simbólico</p>
          <p className="mt-1 text-sm">{PHASES[moon.id].ritual}</p>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <div className="glass rounded-3xl p-4">
          <p className="eyebrow">Próxima llena</p>
          <p className="mt-1 font-semibold">🌕 {fmt(nextFull)}</p>
        </div>
        <div className="glass rounded-3xl p-4">
          <p className="eyebrow">Próxima nueva</p>
          <p className="mt-1 font-semibold">🌑 {fmt(nextNew)}</p>
        </div>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold capitalize">
            {cursor.toLocaleDateString("es-ES", { month: "long", year: "numeric" })}
          </h2>
          <div className="flex gap-1">
            <Button variant="glass" size="icon" aria-label="Mes anterior" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>
              <ChevronLeft />
            </Button>
            <Button variant="glass" size="icon" aria-label="Mes siguiente" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div className="glass rounded-3xl p-3">
          <div className="grid grid-cols-7 gap-1 pb-2 text-center text-[11px] text-muted-foreground">
            {WEEKDAYS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((d, i) => {
              if (!d) return <span key={i} />;
              const p = getMoonPhase(d);
              const isToday = d.toDateString() === today.toDateString();
              const isSel = d.toDateString() === selected.toDateString();
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelected(d)}
                  className={cn(
                    "flex aspect-square flex-col items-center justify-center gap-1 rounded-xl text-[11px] transition-colors",
                    isSel ? "bg-primary text-primary-foreground" : "hover:bg-glass-strong",
                    isToday && !isSel && "ring-1 ring-lavender/60",
                  )}
                >
                  <MoonGlyph fraction={p.fraction} className="size-4" />
                  {d.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle>Las ocho fases</SectionTitle>
        <div className="space-y-2.5">
          {(Object.keys(PHASES) as PhaseId[]).map((id) => (
            <div key={id} className="glass flex gap-4 rounded-2xl p-4">
              <span className="text-2xl">{PHASES[id].emoji}</span>
              <div>
                <p className="text-sm font-semibold">{PHASES[id].name}</p>
                <p className="text-sm text-muted-foreground">{PHASES[id].energy}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Las fases se calculan de forma astronómica aproximada. Los significados y rituales son tradiciones simbólicas.
        </p>
        <AskLunariaButton
          className="mt-5 w-full"
          mode="maestra"
          prompt={`Hoy la luna está en fase ${moon.name}. ¿Qué ritual o práctica simbólica me recomiendas y por qué?`}
          label="Crear un ritual con LUNARIA"
        />
      </section>
    </PageShell>
  );
}
