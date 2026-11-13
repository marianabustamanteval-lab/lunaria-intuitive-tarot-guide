import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Check, Plus, RotateCcw, Sparkles as Spark, Trash2, Wind } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AskLunariaButton } from "@/components/lunaria/AskLunaria";
import { PageHeader, SectionTitle } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { Segmented, selectClass } from "@/components/lunaria/Segmented";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { AFFIRMATIONS, localISODate, pickDaily } from "@/lib/daily";
import { intentionsQuery, journalQuery, type Intention, type JournalEntry } from "@/lib/queries";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Tab = "diario" | "afirmaciones" | "intenciones";

export const Route = createFileRoute("/_authenticated/manifestacion")({
  validateSearch: (search: Record<string, unknown>): { tab?: Tab | undefined } => {
    const t = search["tab"];
    return { tab: t === "diario" || t === "afirmaciones" || t === "intenciones" ? t : undefined };
  },
  head: () =>
    pageHead(
      "Manifestación — LUNARIA",
      "Diario de manifestación, registro de afirmaciones y seguimiento de intenciones y objetivos.",
    ),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(journalQuery("manifestacion")),
      context.queryClient.ensureQueryData(journalQuery("afirmacion")),
      context.queryClient.ensureQueryData(intentionsQuery()),
    ]),
  component: ManifestPage,
});

const METHODS = [
  { id: "libre", name: "Escritura libre", tip: "Escribe lo que deseas como si te lo contaras a ti misma." },
  { id: "369", name: "Método 369", tip: "Tu intención 3 veces por la mañana, 6 por la tarde y 9 por la noche." },
  { id: "55x5", name: "Método 55×5", tip: "Una afirmación breve, 55 veces al día durante 5 días." },
  { id: "scripting", name: "Scripting", tip: "Narra en pasado o presente un día en el que ya lo vives." },
  { id: "gratitud", name: "Gratitud", tip: "Agradece lo que ya tienes y lo que estás construyendo." },
  { id: "visualizacion", name: "Visualización", tip: "Describe con los cinco sentidos la escena que imaginas." },
] as const;

const CATEGORIES = ["personal", "amor", "trabajo", "salud", "abundancia", "espiritual"] as const;

function methodName(id: string | null) {
  return METHODS.find((m) => m.id === id)?.name ?? "Escritura libre";
}

function formatDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

function ManifestPage() {
  const { tab = "diario" } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <PageShell>
      <PageHeader
        eyebrow="Manifestación"
        title="Lo que eliges"
        accent="crear."
        description="La manifestación es enfoque, intención y acción. No garantiza resultados, pero te ayuda a clarificar lo que quieres y a dar pasos hacia ello."
      />

      <Segmented
        className="mt-6"
        value={tab}
        onChange={(t) => navigate({ search: { tab: t }, replace: true })}
        options={[
          { id: "diario", label: "Diario" },
          { id: "afirmaciones", label: "Afirmaciones" },
          { id: "intenciones", label: "Intenciones" },
        ]}
      />

      <div className="mt-6">
        {tab === "diario" && <JournalTab />}
        {tab === "afirmaciones" && <AffirmationsTab />}
        {tab === "intenciones" && <IntentionsTab />}
      </div>

      <Link
        to="/biblioteca"
        search={{ cat: "manifestacion" }}
        className="glass mt-10 flex items-center justify-between rounded-3xl p-5"
      >
        <span>
          <span className="block font-medium">Aprende los métodos</span>
          <span className="block text-sm text-muted-foreground">369, 55×5, scripting, almohada, vision board…</span>
        </span>
        <span className="text-iridescent text-2xl">❦</span>
      </Link>
    </PageShell>
  );
}

/* ---------------- Diario ---------------- */

function JournalTab() {
  const queryClient = useQueryClient();
  const { data: entries } = useSuspenseQuery(journalQuery("manifestacion"));
  const [open, setOpen] = useState(entries.length === 0);
  const [method, setMethod] = useState<string>("libre");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState(localISODate());
  const [saving, setSaving] = useState(false);
  const tip = METHODS.find((m) => m.id === method)?.tip;

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setSaving(true);
    const { error } = await supabase.from("journal_entries").insert({
      kind: "manifestacion",
      method,
      title: title.trim() || methodName(method),
      content: content.trim(),
      entry_date: date,
    });
    setSaving(false);
    if (error) {
      toast.error("No se pudo guardar la entrada.");
      return;
    }
    setTitle("");
    setContent("");
    setOpen(false);
    queryClient.invalidateQueries({ queryKey: ["journal", "manifestacion"] });
    toast.success("Intención escrita ✧");
  }

  return (
    <>
      {open ? (
        <form onSubmit={save} className="glass-strong space-y-4 rounded-[2rem] p-5 animate-rise">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="mm">Método</Label>
              <select id="mm" value={method} onChange={(e) => setMethod(e.target.value)} className={selectClass}>
                {METHODS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="md">Fecha</Label>
              <Input id="md" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-11 rounded-xl" />
            </div>
          </div>
          {tip && <p className="text-sm text-lavender">{tip}</p>}
          <div className="space-y-1.5">
            <Label htmlFor="mt">Título</Label>
            <Input id="mt" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Mi nueva etapa" className="h-11 rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc">Tu escritura</Label>
            <Textarea
              id="mc"
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Estoy tan agradecida ahora que…"
              className="min-h-36 rounded-xl"
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" variant="hero" size="lg" className="h-11 flex-1" disabled={saving}>
              {saving ? "Guardando…" : "Guardar entrada"}
            </Button>
            {entries.length > 0 && (
              <Button type="button" variant="glass" size="lg" className="h-11" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
            )}
          </div>
        </form>
      ) : (
        <Button variant="hero" size="xl" className="w-full" onClick={() => setOpen(true)}>
          <Plus /> Nueva entrada
        </Button>
      )}

      <section className="mt-8">
        <SectionTitle>Tu diario ({entries.length})</SectionTitle>
        {entries.length === 0 ? (
          <Empty text="Tu diario de manifestación está vacío. Escribe tu primera intención." />
        ) : (
          <div className="space-y-3">
            {entries.map((e) => (
              <EntryCard key={e.id} entry={e} badge={methodName(e.method)} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function EntryCard({ entry, badge }: { entry: JournalEntry; badge?: string }) {
  const queryClient = useQueryClient();
  async function remove() {
    const { error } = await supabase.from("journal_entries").delete().eq("id", entry.id);
    if (error) {
      toast.error("No se pudo borrar.");
      return;
    }
    queryClient.invalidateQueries({ queryKey: ["journal", entry.kind] });
  }
  return (
    <article className="surface-card hairline-top rounded-3xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow">{formatDate(entry.entry_date)}</p>
          <h3 className="mt-1 font-semibold">{entry.title}</h3>
        </div>
        <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground" aria-label="Borrar" onClick={remove}>
          <Trash2 />
        </Button>
      </div>
      <p className="mt-2 line-clamp-5 text-sm whitespace-pre-line text-muted-foreground">{entry.content}</p>
      {badge && <span className="glass mt-3 inline-block rounded-full px-2.5 py-1 text-xs">{badge}</span>}
    </article>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="glass rounded-3xl p-6 text-center text-sm text-muted-foreground">{text}</p>;
}

/* ---------------- Afirmaciones ---------------- */

function AffirmationsTab() {
  const queryClient = useQueryClient();
  const { data: entries } = useSuspenseQuery(journalQuery("afirmacion"));
  const [offset, setOffset] = useState(0);
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const daily = pickDaily(AFFIRMATIONS, new Date(), offset);

  async function add(content: string) {
    const clean = content.trim();
    if (!clean) return;
    setSaving(true);
    const { error } = await supabase.from("journal_entries").insert({
      kind: "afirmacion",
      title: clean.slice(0, 80),
      content: clean,
    });
    setSaving(false);
    if (error) {
      toast.error("No se pudo guardar la afirmación.");
      return;
    }
    setText("");
    queryClient.invalidateQueries({ queryKey: ["journal", "afirmacion"] });
    toast.success("Afirmación guardada ✧");
  }

  return (
    <>
      <section className="surface-card hairline-top rounded-[2rem] p-6 text-center animate-rise">
        <p className="eyebrow">Afirmación del día</p>
        <p className="serif-accent mt-4 text-2xl leading-snug">“{daily}”</p>
        <div className="mt-5 flex justify-center gap-2">
          <Button variant="glass" size="sm" className="h-9 px-4" onClick={() => setOffset((o) => o + 1)}>
            <RotateCcw /> Otra
          </Button>
          <Button variant="hero" size="sm" className="h-9 px-4" disabled={saving} onClick={() => add(daily)}>
            <Plus /> Guardar
          </Button>
        </div>
      </section>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          add(text);
        }}
        className="glass-strong mt-4 flex items-center gap-2 rounded-full p-1.5 pl-5"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe tu propia afirmación, en presente"
          className="min-w-0 flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
          aria-label="Nueva afirmación"
        />
        <Button type="submit" variant="hero" size="icon-lg" aria-label="Añadir" disabled={saving || !text.trim()}>
          <Plus />
        </Button>
      </form>

      <section className="mt-8">
        <SectionTitle>Tu registro ({entries.length})</SectionTitle>
        {entries.length === 0 ? (
          <Empty text="Aquí guardarás las frases que quieres repetirte." />
        ) : (
          <ul className="glass divide-y divide-border overflow-hidden rounded-3xl">
            {entries.map((a) => (
              <AffirmationRow key={a.id} entry={a} />
            ))}
          </ul>
        )}
      </section>

      <AskLunariaButton
        className="mt-6 w-full"
        mode="manifestadora"
        label="Crear afirmaciones conmigo"
        prompt="Ayúdame a crear afirmaciones personales y creíbles para mí. Hazme primero un par de preguntas sobre lo que quiero trabajar."
      />
    </>
  );
}

function AffirmationRow({ entry }: { entry: JournalEntry }) {
  const queryClient = useQueryClient();
  async function remove() {
    const { error } = await supabase.from("journal_entries").delete().eq("id", entry.id);
    if (error) {
      toast.error("No se pudo borrar.");
      return;
    }
    queryClient.invalidateQueries({ queryKey: ["journal", "afirmacion"] });
  }
  return (
    <li className="flex items-center gap-3 py-3 pr-2 pl-5">
      <span className="text-iridescent">✧</span>
      <p className="min-w-0 flex-1 text-[15px]">{entry.content}</p>
      <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground" aria-label="Borrar" onClick={remove}>
        <Trash2 />
      </Button>
    </li>
  );
}

/* ---------------- Intenciones ---------------- */

function IntentionsTab() {
  const queryClient = useQueryClient();
  const { data: intentions } = useSuspenseQuery(intentionsQuery());
  const [open, setOpen] = useState(intentions.length === 0);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("personal");
  const [target, setTarget] = useState("");
  const [saving, setSaving] = useState(false);

  const active = intentions.filter((i) => i.status === "activa");
  const closed = intentions.filter((i) => i.status !== "activa");

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    const { error } = await supabase.from("intentions").insert({
      title: title.trim(),
      description: description.trim(),
      category,
      target_date: target || null,
    });
    setSaving(false);
    if (error) {
      toast.error("No se pudo guardar la intención.");
      return;
    }
    setTitle("");
    setDescription("");
    setTarget("");
    setOpen(false);
    queryClient.invalidateQueries({ queryKey: ["intentions"] });
    toast.success("Intención sembrada ✧");
  }

  return (
    <>
      {open ? (
        <form onSubmit={save} className="glass-strong space-y-4 rounded-[2rem] p-5 animate-rise">
          <div className="space-y-1.5">
            <Label htmlFor="it">Intención u objetivo</Label>
            <Input id="it" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Mudarme a una casa con luz" className="h-11 rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="id">¿Por qué es importante y qué pasos darás?</Label>
            <Textarea id="id" value={description} onChange={(e) => setDescription(e.target.value)} className="min-h-24 rounded-xl" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="ic">Área</Label>
              <select id="ic" value={category} onChange={(e) => setCategory(e.target.value)} className={cn(selectClass, "capitalize")}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ig">Fecha objetivo</Label>
              <Input id="ig" type="date" value={target} onChange={(e) => setTarget(e.target.value)} className="h-11 rounded-xl" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="submit" variant="hero" size="lg" className="h-11 flex-1" disabled={saving}>
              {saving ? "Guardando…" : "Sembrar intención"}
            </Button>
            {intentions.length > 0 && (
              <Button type="button" variant="glass" size="lg" className="h-11" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
            )}
          </div>
        </form>
      ) : (
        <Button variant="hero" size="xl" className="w-full" onClick={() => setOpen(true)}>
          <Plus /> Nueva intención
        </Button>
      )}

      <section className="mt-8">
        <SectionTitle>Activas ({active.length})</SectionTitle>
        {active.length === 0 ? (
          <Empty text="No tienes intenciones activas. Siembra una y sigue tu progreso aquí." />
        ) : (
          <div className="space-y-3">
            {active.map((i) => (
              <IntentionCard key={i.id} intention={i} onChanged={() => queryClient.invalidateQueries({ queryKey: ["intentions"] })} />
            ))}
          </div>
        )}
      </section>

      {closed.length > 0 && (
        <section className="mt-8">
          <SectionTitle>Cumplidas y soltadas</SectionTitle>
          <div className="space-y-3">
            {closed.map((i) => (
              <IntentionCard key={i.id} intention={i} onChanged={() => queryClient.invalidateQueries({ queryKey: ["intentions"] })} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function IntentionCard({ intention, onChanged }: { intention: Intention; onChanged: () => void }) {
  const [progress, setProgress] = useState(intention.progress);
  const isActive = intention.status === "activa";

  async function update(patch: { progress?: number; status?: string }) {
    const { error } = await supabase.from("intentions").update(patch).eq("id", intention.id);
    if (error) {
      toast.error("No se pudo actualizar.");
      return;
    }
    onChanged();
  }

  async function remove() {
    const { error } = await supabase.from("intentions").delete().eq("id", intention.id);
    if (error) {
      toast.error("No se pudo borrar.");
      return;
    }
    onChanged();
  }

  return (
    <article className={cn("surface-card hairline-top rounded-3xl p-5", !isActive && "opacity-75")}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow capitalize">
            {intention.category}
            {intention.target_date && ` · para el ${formatDate(intention.target_date)}`}
          </p>
          <h3 className="mt-1 font-semibold">{intention.title}</h3>
        </div>
        <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground" aria-label="Borrar" onClick={remove}>
          <Trash2 />
        </Button>
      </div>
      {intention.description && (
        <p className="mt-2 text-sm whitespace-pre-line text-muted-foreground">{intention.description}</p>
      )}

      {isActive ? (
        <>
          <div className="mt-4 flex items-center gap-3">
            <Slider
              value={[progress]}
              max={100}
              step={5}
              onValueChange={(v) => setProgress(v[0] ?? 0)}
              onValueCommit={(v) => update({ progress: v[0] ?? 0 })}
              aria-label="Progreso"
            />
            <span className="w-10 text-right text-sm text-lavender">{progress}%</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="glass" size="sm" className="h-9 px-4" onClick={() => update({ status: "cumplida", progress: 100 })}>
              <Check /> Cumplida
            </Button>
            <Button variant="glass" size="sm" className="h-9 px-4" onClick={() => update({ status: "soltada" })}>
              <Wind /> Soltar
            </Button>
            <AskLunariaButton
              className="h-9 px-4 text-xs"
              mode="manifestadora"
              label="Plan con LUNARIA"
              prompt={`Tengo esta intención: "${intention.title}". ${intention.description ? `Contexto: ${intention.description}. ` : ""}Voy por un ${progress}%. ¿Me ayudas con pasos concretos y un ritual de enfoque?`}
            />
          </div>
        </>
      ) : (
        <div className="mt-3 flex items-center justify-between">
          <span className="glass inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs capitalize">
            {intention.status === "cumplida" ? <Spark className="size-3" /> : <Wind className="size-3" />} {intention.status}
          </span>
          <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => update({ status: "activa" })}>
            <RotateCcw /> Reactivar
          </Button>
        </div>
      )}
    </article>
  );
}
