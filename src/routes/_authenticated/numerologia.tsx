import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/lunaria/PageShell";
import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { AskLunariaButton } from "@/components/lunaria/AskLunaria";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  lifePathNumber,
  expressionNumber,
  soulUrgeNumber,
  personalityNumber,
  NUMBER_MEANINGS,
  ANGEL_NUMBERS,
} from "@/lib/numerology";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/_authenticated/numerologia")({
  head: () =>
    pageHead(
      "Numerología — LUNARIA",
      "Calcula tus números personales y explora su significado simbólico.",
    ),
  component: Numerology,
});
function Numerology() {
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const results = [
    ["Camino de vida", lifePathNumber(date)],
    ["Expresión", expressionNumber(name)],
    ["Alma", soulUrgeNumber(name)],
    ["Personalidad", personalityNumber(name)],
  ] as const;
  return (
    <PageShell>
      <PageHeader
        eyebrow="Numerología"
        title="Los números"
        accent="de tu historia."
        description="Una tradición simbólica para reflexionar, no una ciencia ni un destino fijo."
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nd">Fecha de nacimiento</Label>
          <Input id="nd" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="nn">Nombre completo</Label>
          <Input id="nn" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      </div>
      <section className="mt-6 grid gap-3 sm:grid-cols-2">
        {results.map(([title, n]) => {
          const meaning = n === null ? null : NUMBER_MEANINGS[n];
          return meaning ? (
            <article key={title} className="surface-card rounded-3xl p-5">
              <p className="eyebrow">{title}</p>
              <p className="text-iridescent mt-2 text-5xl">{n}</p>
              <h2 className="mt-3 font-medium">{meaning.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{meaning.essence}</p>
              <AskLunariaButton
                className="mt-4"
                mode="maestra"
                prompt={`Mi número de ${title.toLowerCase()} es ${n}. Ayúdame a explorarlo simbólicamente.`}
              />
            </article>
          ) : null;
        })}
      </section>
      <section className="mt-10">
        <SectionTitle>Números repetidos</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          {Object.entries(ANGEL_NUMBERS).map(([n, text]) => (
            <article key={n} className="glass rounded-3xl p-5">
              <h3 className="text-iridescent text-2xl">{n}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
