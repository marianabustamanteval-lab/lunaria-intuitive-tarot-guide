import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/lunaria/PageShell";
import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { AskLunariaButton } from "@/components/lunaria/AskLunaria";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DAILY_QUESTIONS } from "@/lib/daily";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/_authenticated/intuicion")({
  head: () =>
    pageHead("Intuición — LUNARIA", "Pausa, explora tus emociones y escucha tu voz interior."),
  component: Intuition,
});
function Intuition() {
  const [index, setIndex] = useState(0);
  const [reflection, setReflection] = useState("");
  const question = DAILY_QUESTIONS[index] ?? "¿Cómo te sientes hoy?";
  return (
    <PageShell>
      <PageHeader
        eyebrow="Intuición"
        title="Vuelve"
        accent="a escucharte."
        description="Tu primera impresión merece atención, pero no siempre es certeza. Dale espacio a la calma y a los hechos."
      />
      <section className="mt-8">
        <SectionTitle>Una pausa para ti</SectionTitle>
        <ol className="space-y-3 text-muted-foreground">
          <li>1. Respira lentamente tres veces, sin forzarte.</li>
          <li>2. Observa qué sientes en el cuerpo y nombra la emoción.</li>
          <li>3. Separa lo que sabes de lo que temes o deseas.</li>
        </ol>
      </section>
      <section className="mt-8 space-y-4">
        <p className="serif-accent text-2xl">{question}</p>
        <Label htmlFor="reflection">Tu reflexión</Label>
        <Textarea
          id="reflection"
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          className="min-h-32"
        />
        <div className="flex flex-wrap gap-3">
          <Button
            variant="glass"
            onClick={() => {
              setIndex((i) => (i + 1) % DAILY_QUESTIONS.length);
              setReflection("");
            }}
          >
            Otra pregunta
          </Button>
          <AskLunariaButton
            mode="guia"
            label="Reflexionar con LUNARIA"
            prompt={`Quiero reflexionar sobre: ${question}. ${reflection}`}
          />
        </div>
      </section>
      <section className="mt-10 space-y-3">
        <SectionTitle>Aprende a distinguir</SectionTitle>
        <Link
          className="glass block rounded-3xl p-5"
          to="/biblioteca/$slug"
          params={{ slug: "intuicion-miedo-ansiedad-deseo" }}
        >
          Intuición, miedo, ansiedad y deseo →
        </Link>
        <Link
          className="glass block rounded-3xl p-5"
          to="/biblioteca/$slug"
          params={{ slug: "autoestima-limites" }}
        >
          Autoestima y límites →
        </Link>
      </section>
    </PageShell>
  );
}
