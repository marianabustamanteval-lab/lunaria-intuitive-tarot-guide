import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/explorar")({
  head: () =>
    pageHead(
      "Explorar — LUNARIA",
      "Todas las herramientas de LUNARIA: biblioteca, astrología, numerología, sueños, intuición, luna y más.",
    ),
  component: ExplorePage,
});

const TOOLS = [
  { to: "/biblioteca", glyph: "❦", title: "Biblioteca", text: "Métodos, símbolos y saberes" },
  { to: "/astrologia", glyph: "☉", title: "Astrología", text: "Signos y compatibilidad" },
  { to: "/numerologia", glyph: "∞", title: "Numerología", text: "Tus números y el 111, 222…" },
  { to: "/suenos", glyph: "☾", title: "Sueños", text: "Diario e interpretación" },
  { to: "/intuicion", glyph: "◐", title: "Intuición", text: "Ejercicios y preguntas" },
  { to: "/luna", glyph: "◯", title: "Calendario lunar", text: "Fases y rituales" },
  { to: "/manifestacion", glyph: "✧", title: "Manifestación", text: "Diario, afirmaciones, metas" },
  { to: "/tarot", glyph: "✦", title: "Tarot", text: "Tiradas y 78 arcanos" },
] as const;

const PERSONAL = [
  { to: "/chat", title: "Historial de conversaciones", text: "Retoma cualquier charla con LUNARIA" },
  { to: "/favoritos", title: "Favoritos", text: "Lecturas y respuestas guardadas" },
  { to: "/perfil", title: "Perfil y memoria", text: "Tus datos, preferencias y privacidad" },
] as const;

function ExplorePage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Explorar"
        title="Tu universo"
        accent="interior."
        description="Herramientas para aprender, practicar y conocerte. Y si algo te inspira, LUNARIA siempre está a un toque."
      />

      <section className="mt-8 grid grid-cols-2 gap-3 animate-rise">
        {TOOLS.map((t) => (
          <Link
            key={t.to}
            to={t.to}
            className="surface-card hairline-top rounded-3xl p-5 transition-transform active:scale-[0.98]"
          >
            <span className="text-iridescent text-3xl">{t.glyph}</span>
            <p className="mt-4 font-semibold">{t.title}</p>
            <p className="text-xs text-muted-foreground">{t.text}</p>
          </Link>
        ))}
      </section>

      <section className="mt-10">
        <SectionTitle>Lo tuyo</SectionTitle>
        <ul className="glass divide-y divide-border overflow-hidden rounded-3xl">
          {PERSONAL.map((p) => (
            <li key={p.to}>
              <Link to={p.to} className="flex items-center gap-3 px-5 py-4 transition-colors hover:bg-glass">
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-medium">{p.title}</span>
                  <span className="block text-xs text-muted-foreground">{p.text}</span>
                </span>
                <ChevronRight className="size-4 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
