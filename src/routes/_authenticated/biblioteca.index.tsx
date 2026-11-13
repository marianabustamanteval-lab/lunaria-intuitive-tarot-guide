import { Link, createFileRoute } from "@tanstack/react-router";
import { Clock, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { PageHeader } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { Input } from "@/components/ui/input";
import { ARTICLES, CATEGORIES, categoryName, type LibraryCategory } from "@/lib/library";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/biblioteca/")({
  validateSearch: (search: Record<string, unknown>): { cat?: LibraryCategory | undefined } => {
    const cat = search["cat"];
    return { cat: CATEGORIES.some((c) => c.id === cat) ? (cat as LibraryCategory) : undefined };
  },
  head: () =>
    pageHead(
      "Biblioteca — LUNARIA",
      "Manifestación, tarot, astrología, numerología, sueños, espiritualidad e intuición explicados con claridad.",
    ),
  component: LibraryPage,
});

function LibraryPage() {
  const { cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState("");

  const articles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter(
      (a) =>
        (!cat || a.category === cat) &&
        (!q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)),
    );
  }, [cat, query]);

  const setCat = (next: LibraryCategory | undefined) => navigate({ search: { cat: next }, replace: true });

  return (
    <PageShell>
      <PageHeader
        eyebrow="Biblioteca"
        title="Saber que"
        accent="ilumina."
        description="Guías breves para entender y practicar. Lo simbólico se presenta como simbólico: tú decides qué resuena."
      />

      <div className="relative mt-6">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar: 369, sombra, ascendente…"
          className="glass h-12 rounded-full border-0 pl-11"
          aria-label="Buscar en la biblioteca"
        />
      </div>

      <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5">
        <button
          type="button"
          onClick={() => setCat(undefined)}
          className={cn("glass shrink-0 rounded-full px-4 py-2 text-sm", !cat && "bg-primary text-primary-foreground")}
        >
          Todo
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={cn(
              "glass shrink-0 rounded-full px-4 py-2 text-sm",
              cat === c.id && "bg-primary text-primary-foreground",
            )}
          >
            {c.glyph} {c.name}
          </button>
        ))}
      </div>

      <section className="mt-6 space-y-3">
        {articles.length === 0 ? (
          <p className="glass rounded-3xl p-6 text-center text-sm text-muted-foreground">
            No encontré nada con esa búsqueda. Prueba otra palabra o pregúntale a LUNARIA.
          </p>
        ) : (
          articles.map((a) => (
            <Link
              key={a.slug}
              to="/biblioteca/$slug"
              params={{ slug: a.slug }}
              className="surface-card hairline-top block rounded-3xl p-5 transition-transform active:scale-[0.99]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow">{categoryName(a.category)}</p>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="size-3" /> {a.minutes} min
                </span>
              </div>
              <h2 className="mt-2 text-lg font-semibold">{a.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{a.summary}</p>
            </Link>
          ))
        )}
      </section>
    </PageShell>
  );
}
