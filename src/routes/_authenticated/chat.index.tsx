import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { MessageCircle, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { LunariaMark } from "@/components/lunaria/Logo";
import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { Button } from "@/components/ui/button";
import { useStartChat } from "@/hooks/use-start-chat";
import { supabase } from "@/integrations/supabase/client";
import { MODES, getMode } from "@/lib/modes";
import { threadsQuery } from "@/lib/queries";

export const Route = createFileRoute("/_authenticated/chat/")({
  head: () => ({
    meta: [
      { title: "Conversaciones — LUNARIA" },
      { name: "description", content: "Tu historial de conversaciones con LUNARIA." },
      { property: "og:title", content: "Conversaciones — LUNARIA" },
      { property: "og:description", content: "Tu historial de conversaciones con LUNARIA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(threadsQuery()),
  component: ChatHome,
});

function ChatHome() {
  const { data: threads } = useSuspenseQuery(threadsQuery());
  const { start, pending } = useStartChat();
  const queryClient = useQueryClient();

  async function remove(id: string) {
    const { error } = await supabase.from("threads").delete().eq("id", id);
    if (error) {
      toast.error("No se pudo borrar la conversación.");
      return;
    }
    queryClient.invalidateQueries({ queryKey: ["threads"] });
    toast.success("Conversación borrada");
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Chat"
        title="Habla con"
        accent="LUNARIA"
        description="Elige cómo quieres que te acompañe hoy. Puedes cambiar de modo en cualquier momento."
      />

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {MODES.map((m, i) => (
          <button
            key={m.id}
            type="button"
            disabled={pending}
            onClick={() => start(m.id)}
            className="surface-card hairline-top group flex items-start gap-4 rounded-3xl p-5 text-left transition-transform active:scale-[0.98] animate-rise"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <span className="text-iridescent flex size-11 shrink-0 items-center justify-center rounded-2xl bg-glass text-2xl">
              {m.glyph}
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">{m.name}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">{m.description}</span>
            </span>
          </button>
        ))}
      </div>

      <section className="mt-10">
        <SectionTitle
          action={
            <Button variant="glass" size="sm" className="h-9 px-4" disabled={pending} onClick={() => start("amiga")}>
              <Plus /> Nueva
            </Button>
          }
        >
          Historial
        </SectionTitle>

        {threads.length === 0 ? (
          <div className="glass flex flex-col items-center rounded-3xl px-6 py-10 text-center">
            <LunariaMark className="size-12" glow />
            <p className="mt-4 font-medium">Aún no hay conversaciones</p>
            <p className="mt-1 text-sm text-muted-foreground">Elige un modo arriba para empezar a hablar.</p>
          </div>
        ) : (
          <ul className="glass divide-y divide-border overflow-hidden rounded-3xl">
            {threads.map((t) => {
              const mode = getMode(t.mode);
              return (
                <li key={t.id} className="flex items-center gap-2 pr-2">
                  <Link
                    to="/chat/$threadId"
                    params={{ threadId: t.id }}
                    search={{ q: undefined }}
                    className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3.5 transition-colors hover:bg-glass"
                  >
                    <span className="text-iridescent w-6 text-center text-lg">{mode.glyph}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium">{t.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {mode.short} · {formatDistanceToNow(new Date(t.updated_at), { addSuffix: true, locale: es })}
                      </span>
                    </span>
                    <MessageCircle className="size-4 text-muted-foreground" />
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Borrar conversación"
                    onClick={() => remove(t.id)}
                    className="rounded-full text-muted-foreground"
                  >
                    <Trash2 />
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </PageShell>
  );
}
