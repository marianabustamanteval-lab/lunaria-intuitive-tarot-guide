import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/lunaria/PageShell";
import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { AskLunariaButton } from "@/components/lunaria/AskLunaria";
import { selectClass } from "@/components/lunaria/Segmented";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SIGNS, PLANETS, sunSignFor, elementCompatibility } from "@/lib/astrology";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/_authenticated/astrologia")({
  head: () =>
    pageHead(
      "Astrología — LUNARIA",
      "Explora signos, elementos, planetas y compatibilidad simbólica.",
    ),
  component: Astrology,
});
function Astrology() {
  const [date, setDate] = useState("");
  const [first, setFirst] = useState("aries");
  const [second, setSecond] = useState("libra");
  const sign = sunSignFor(date);
  const a = SIGNS.find((s) => s.id === first);
  const b = SIGNS.find((s) => s.id === second);
  const match = a && b ? elementCompatibility(a, b) : null;
  return (
    <PageShell>
      <PageHeader
        eyebrow="Astrología"
        title="Tu cielo"
        accent="interior."
        description="Un lenguaje simbólico para explorar tu personalidad, no una medida científica de quién eres."
      />
      <section className="mt-6 space-y-3">
        <Label htmlFor="birth">Fecha de nacimiento</Label>
        <Input id="birth" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        {sign && (
          <article className="surface-card rounded-3xl p-5">
            <span className="text-iridescent text-4xl">{sign.symbol}</span>
            <h2 className="mt-3 text-2xl">{sign.name}</h2>
            <p className="text-lavender">
              {sign.element} · {sign.ruler}
            </p>
            <p className="mt-2 text-muted-foreground">{sign.light}</p>
            <p className="mt-2 text-sm text-muted-foreground">A observar: {sign.shadow}</p>
            <AskLunariaButton
              className="mt-4"
              mode="maestra"
              prompt={`Explícame el signo ${sign.name} de forma simbólica.`}
            />
          </article>
        )}
        <p className="text-xs text-muted-foreground">
          Fechas solares aproximadas; cerca del cambio de signo se necesita una carta calculada. La
          luna y el ascendente requieren hora y lugar.
        </p>
      </section>
      <section className="mt-8">
        <SectionTitle>Compatibilidad por elementos</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: first, set: setFirst, label: "Primer signo" },
            { value: second, set: setSecond, label: "Segundo signo" },
          ].map((x) => (
            <label key={x.label} className="space-y-2 text-sm">
              {x.label}
              <select
                aria-label={x.label}
                className={selectClass}
                value={x.value}
                onChange={(e) => x.set(e.target.value)}
              >
                {SIGNS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.symbol} {s.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        {match && (
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {match.text} Es una interpretación tradicional, no una predicción del vínculo.
          </p>
        )}
      </section>
      <section className="mt-8">
        <SectionTitle>Los planetas</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          {PLANETS.map((p) => (
            <article key={p.name} className="glass rounded-3xl p-4">
              <h3 className="font-medium">
                <span className="text-iridescent">{p.glyph}</span> {p.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.meaning}</p>
            </article>
          ))}
        </div>
      </section>
      <Link to="/biblioteca" search={{ cat: "astrologia" }} className="mt-6 block text-lavender">
        Carta astral, casas y tránsitos →
      </Link>
    </PageShell>
  );
}
