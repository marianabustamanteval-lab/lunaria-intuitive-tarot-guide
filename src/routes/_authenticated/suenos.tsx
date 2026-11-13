import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Repeat, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AskLunariaButton } from "@/components/lunaria/AskLunaria";
import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { localISODate } from "@/lib/daily";
import { journalQuery } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/suenos")({
  head: () => ({
    meta: [
      { title: "Diario de sueños — LUNARIA" },
      { name: "description", content: "Registra tus sueños y explóralos simbólicamente con LUNARIA." },
      { property: "og:title", content: "Diario de sueños — LUNARIA" },
      { property: "og:description", content: "Registra tus sueños y explóralos simbólicamente." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(journalQuery("sueno")),
  component: DreamsPage,
});

const MOODS = ["Paz", "Miedo", "Alegría", "Confusión", "Tristeza", "Asombro", "Ansiedad"];

function DreamsPage() {
  const queryClient = useQueryClient();
  const { data: dreams } = useSuspenseQuery(journalQuery("sueno"));
  const [open, setOpen] = useState(dreams.length === 0);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState<string | null>(null);
  const [recurring, setRecurring] = useState(false);
  const [date, setDate] = useState(localISODate());
  const [saving, setSaving] = useState(false);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setSaving(true);
    const { error } = await supabase.from("journal_entries").insert({
      kind: "sueno",
      title: title.trim() || "Sueño sin título",
      content: content.trim(),
      mood,
      is_recurring: recurring,
      entry_date: date,
    });
    setSaving(false);
    if (error) {
      toast.error("No se pudo guardar el sueño.");
      return;
    }
    setTitle("");
    setContent("");
    setMood(null);
    setRecurring(false);
    setOpen(false);
    queryClient.invalidateQueries({ queryKey: ["journal", "sueno"] });
    toast.success("Sueño guardado ☾");
  }

  async function remove(id: string) {
    const { error } = await supabase.from("journal_entries").delete().eq("id", id);
    if (error) {
      toast.error("No se pudo borrar.");
      return;
    }
    queryClient.invalidateQueries({ queryKey: ["journal", "sueno"] });
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Sueños"
        title="Lo que sueñas"
        accent="te habla."
        description="Anota tus sueños al despertar. Tus símbolos son tuyos: LUNARIA te ayuda a explorarlos, no a predecir."
        action={
          !open && (
            <Button variant="hero" size="icon-lg" aria-label="Nuevo sueño" onClick={() => setOpen(true)}>
              <Plus />
            </Button>
          )
        }
      />

      {open && (
        <form onSubmit={save} className="glass-strong mt-6 space-y-4 rounded-[2rem] p-5 animate-rise">
          <div className="grid gap-3 sm:grid-cols-[1fr_160px]">
            <div className="space-y-1.5">
              <Label htmlFor="dt">Título</Label>
              <Input id="dt" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="El mar de cristal" className="h-11 rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dd">Fecha</Label>
              <Input id="dd" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-11 rounded-xl" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="dc">¿Qué soñaste?</Label>
            <Textarea
              id="dc"
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Describe lugares, personas, colores, lo que sentías…"
              className="min-h-32 rounded-xl"
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">¿Cómo te sentías?</p>
            <div className="flex flex-wrap gap-2">
              {MOODS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMood(mood === m ? null : m)}
                  className={cn("glass rounded-full px-3 py-1.5 text-sm", mood === m && "bg-primary text-primary-foreground")}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-center justify-between gap-3 text-sm">
            Es un sueño recurrente
            <Switch checked={recurring} onCheckedChange={setRecurring} />
          </label>
          <div className="flex gap-2">
            <Button type="submit" variant="hero" size="lg" className="h-11 flex-1" disabled={saving}>
              {saving ? "Guardando…" : "Guardar sueño"}
            </Button>
            {dreams.length > 0 && (
              <Button type="button" variant="glass" size="lg" className="h-11" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
            )}
          </div>
        </form>
      )}

      <section className="mt-10">
        <SectionTitle>Tu diario ({dreams.length})</SectionTitle>
        {dreams.length === 0 ? (
          <p className="glass rounded-3xl p-6 text-center text-sm text-muted-foreground">
            Tu diario de sueños está vacío. El primero que anotes aparecerá aquí.
          </p>
        ) : (
          <div className="space-y-3">
            {dreams.map((d) => (
              <article key={d.id} className="surface-card hairline-top rounded-3xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow">
                      {new Date(d.entry_date + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                    <h3 className="mt-1 font-semibold">{d.title}</h3>
                  </div>
                  <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground" aria-label="Borrar" onClick={() => remove(d.id)}>
                    <Trash2 />
                  </Button>
                </div>
                <p className="mt-2 line-clamp-4 text-sm whitespace-pre-line text-muted-foreground">{d.content}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  {d.mood && <span className="glass rounded-full px-2.5 py-1">{d.mood}</span>}
                  {d.is_recurring && (
                    <span className="glass inline-flex items-center gap-1 rounded-full px-2.5 py-1">
                      <Repeat className="size-3" /> Recurrente
                    </span>
                  )}
                </div>
                <AskLunariaButton
                  className="mt-4"
                  mode="maestra"
                  label="Explorar este sueño"
                  prompt={`Quiero explorar un sueño${d.is_recurring ? " recurrente" : ""}. Título: "${d.title}". ${
                    d.mood ? `Me sentía: ${d.mood}. ` : ""
                  }Lo que soñé: ${d.content}\n\nAyúdame a explorar sus símbolos y emociones, y hazme preguntas para conectarlo con mi vida.`}
                />
              </article>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
