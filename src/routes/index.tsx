import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import hero from "@/assets/lunaria-hero.jpg";
import { LunariaMark } from "@/components/lunaria/Logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LUNARIA — Explora tu mundo interior" },
      {
        name: "description",
        content:
          "Una amiga y mentora espiritual con IA. Conversa, saca cartas de tarot, practica manifestación y descubre astrología, numerología y sueños.",
      },
      { property: "og:title", content: "LUNARIA — Explora tu mundo interior" },
      {
        property: "og:description",
        content: "Tarot, manifestación, astrología e intuición con una guía con quien siempre puedes conversar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const FEATURES = [
  { glyph: "☾", title: "Una amiga que escucha", text: "Conversaciones cálidas, profundas y sin juicios." },
  { glyph: "✦", title: "Tarot interactivo", text: "Los 78 arcanos, tiradas reales y lecturas simbólicas." },
  { glyph: "✧", title: "Manifestación", text: "369, 55×5, scripting, afirmaciones e intenciones." },
  { glyph: "☉", title: "Astrología y números", text: "Signos, carta astral, numerología y números repetidos." },
  { glyph: "◐", title: "Intuición", text: "Distingue tu voz interior del miedo y conócete mejor." },
  { glyph: "✶", title: "Sueños y luna", text: "Diario de sueños y calendario lunar con rituales." },
];

function Landing() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-background">
      <section className="relative flex min-h-dvh flex-col items-center justify-end px-6 pb-16 text-center">
        <img
          src={hero}
          alt="Luna creciente iridiscente entre auroras violetas"
          width={1088}
          height={1600}
          className="absolute inset-0 size-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/30 to-background" aria-hidden />

        <div className="relative flex max-w-2xl flex-col items-center">
          <LunariaMark className="mb-6 size-16 animate-float" glow />
          <p className="eyebrow animate-rise">Espiritualidad · Intuición · IA</p>
          <h1 className="display-title animate-rise mt-4 text-[17vw] text-gradient sm:text-8xl">LUNARIA</h1>
          <p className="animate-rise mt-4 text-2xl text-foreground/90 sm:text-3xl">
            Tu mundo interior, <span className="serif-accent text-iridescent">iluminado.</span>
          </p>
          <p className="animate-rise mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Un espacio para conversar, aprender, manifestar y descubrirte. Con una guía con quien siempre puedes hablar.
          </p>
          <div className="animate-rise mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl" className="min-w-56">
              <Link to="/inicio">
                Entrar a LUNARIA <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/auth">Crear mi cuenta</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 py-24">
        <h2 className="display-title text-center text-4xl text-gradient sm:text-6xl">
          Habla con ella.
          <br />
          <span className="serif-accent text-iridescent">Como con alguien de confianza.</span>
        </h2>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="surface-card hairline-top rounded-3xl p-6">
              <span className="text-iridescent text-3xl">{f.glyph}</span>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-16 max-w-xl text-center text-xs leading-relaxed text-muted-foreground">
          LUNARIA ofrece interpretaciones simbólicas y acompañamiento reflexivo. No predice el futuro ni sustituye la
          ayuda médica, psicológica o profesional.
        </p>
      </section>
    </div>
  );
}
