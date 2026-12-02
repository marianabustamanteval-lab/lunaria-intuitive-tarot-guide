import { useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { PageShell } from "@/components/lunaria/PageShell";
import { PageHeader } from "@/components/lunaria/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { selectClass } from "@/components/lunaria/Segmented";
import { supabase } from "@/integrations/supabase/client";
import { profileQuery } from "@/lib/queries";
import { MODES } from "@/lib/modes";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/_authenticated/perfil")({
  head: () =>
    pageHead("Perfil — LUNARIA", "Personaliza tu perfil y controla la memoria de LUNARIA."),
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery()),
  component: Profile,
});
function Profile() {
  const { user } = Route.useRouteContext();
  const { data: p } = useSuspenseQuery(profileQuery());
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [name, setName] = useState(p?.display_name ?? "");
  const [date, setDate] = useState(p?.birth_date ?? "");
  const [about, setAbout] = useState(p?.about ?? "");
  const [mode, setMode] = useState(p?.preferred_mode ?? "amiga");
  const [memory, setMemory] = useState(p?.memory_enabled ?? false);
  const [notes, setNotes] = useState(p?.memory_notes ?? "");
  const [saving, setSaving] = useState(false);
  async function save(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        display_name: name.trim(),
        birth_date: date || null,
        about: about.trim(),
        preferred_mode: mode,
        memory_enabled: memory,
        memory_notes: notes,
      });
    setSaving(false);
    if (error) {
      toast.error("No se pudo guardar el perfil.");
      return;
    }
    await qc.invalidateQueries({ queryKey: ["profile"] });
    toast.success("Perfil guardado");
  }
  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("No se pudo cerrar sesión.");
      return;
    }
    qc.clear();
    await navigate({ to: "/auth" });
  }
  return (
    <PageShell>
      <PageHeader eyebrow="Tu espacio" title="A tu" accent="manera." />
      <form onSubmit={save} className="mt-6 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="pn">Nombre</Label>
          <Input id="pn" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pd">Fecha de nacimiento</Label>
          <Input id="pd" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pa">Sobre ti</Label>
          <Textarea id="pa" value={about} onChange={(e) => setAbout(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pm">Modo preferido</Label>
          <select
            id="pm"
            className={selectClass}
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            {MODES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <label className="flex items-center justify-between gap-4">
          <span>Permitir recuerdos de LUNARIA</span>
          <Switch checked={memory} onCheckedChange={setMemory} />
        </label>
        <p className="text-sm text-muted-foreground">
          Desactivar los recuerdos impide guardar y usar la memoria personal; tus conversaciones
          permanecen en el historial.
        </p>
        <div className="space-y-2">
          <Label htmlFor="pr">Tus recuerdos guardados</Label>
          <Textarea id="pr" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Button type="button" variant="ghost" onClick={() => setNotes("")}>
            Vaciar recuerdos
          </Button>
        </div>
        <Button type="submit" variant="hero" className="w-full" disabled={saving}>
          {saving ? "Guardando…" : "Guardar perfil"}
        </Button>
      </form>
      <Button variant="outline" className="mt-8 w-full" onClick={logout}>
        Cerrar sesión
      </Button>
    </PageShell>
  );
}
