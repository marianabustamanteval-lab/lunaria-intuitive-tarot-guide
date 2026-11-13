import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronDown, MessageCircle, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { MarkdownBody } from "@/components/lunaria/MarkdownBody";
import { PageHeader } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { Segmented } from "@/components/lunaria/Segmented";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { favoritesQuery } from "@/lib/queries";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/favoritos")({
  head: () => pageHead("Favoritos — LUNARIA", "Tus lecturas de tarot y respuestas de LUNARIA guardadas."),
  loader: ({ context }) => context.queryClient.ensureQueryData(favoritesQuery()),
  component: FavoritesPage,
});

type Filter = "todos" | "lectura" | "respuesta";

function FavoritesPage() {
  const queryClient = useQueryClient();
  const { data: favorites } = useSuspenseQuery(favoritesQuery());
  const [filter, setFilter] = useState<Filter>("todos");
  const [open, setOpen] = useState<string | null>(null);

  const list = favorites.filter((f) => filter === "todos" || f.kind === filter);

  async function remove(id: string) {
    const { error } = await supabase.from("favorites").delete().eq("id", id);
    if (error) {
      toast.error("No se pudo borrar.");
      return;
    }
    queryClient.invalidateQueries({ queryKey: ["favorites"] });
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Favoritos"
        title="Lo que quieres"
        accent="recordar."
        description="Guarda lecturas desde el tarot y respuestas desde el chat con el icono de marcador."
      />

      <Segmented
        className="mt-6"
        value={filter}
        onChange={setFilter}
        options={[
          { id: "todos", label: "Todo" },
          { id: "lectura", label: "Lecturas" },
          { id: "respuesta", label: "Respuestas" },
        ]}
      />

      <section className="mt-6 space-y-3">
        {list.length === 0 ? (
          <p className="glass rounded-3xl p-6 text-center text-sm text-muted-foreground">
            Aún no has guardado nada aquí. Cuando algo te resuene, guárdalo y lo encontrarás en este lugar.
          </p>
        ) : (
          list.map((f) => {
            const isOpen = open === f.id;
            return (
              <article key={f.id} className="surface-card hairline-top rounded-3xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setOpen(isOpen ? null : f.id)}>
                    <p className="eyebrow">
                      {f.kind === "lectura" ? "Lectura" : "Respuesta"} ·{" "}
                      {new Date(f.created_at).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}
                    </p>
                    <h2 className="mt-1 font-semibold">{f.title}</h2>
                  </button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="rounded-full text-muted-foreground"
                    aria-label="Borrar favorito"
                    onClick={() => remove(f.id)}
                  >
                    <Trash2 />
                  </Button>
                </div>
                <div className={cn("relative mt-3 overflow-hidden", !isOpen && "max-h-28")}>
                  <MarkdownBody className="text-sm">{f.content}</MarkdownBody>
                  {!isOpen && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-card to-transparent" />
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : f.id)}
                    className="inline-flex items-center gap-1 text-sm text-lavender"
                  >
                    {isOpen ? "Ver menos" : "Ver completo"}
                    <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} />
                  </button>
                  {f.source_thread_id && (
                    <Link
                      to="/chat/$threadId"
                      params={{ threadId: f.source_thread_id }}
                      search={{ q: undefined }}
                      className="inline-flex items-center gap-1 text-sm text-muted-foreground"
                    >
                      <MessageCircle className="size-4" /> Conversación
                    </Link>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>
    </PageShell>
  );
}
