import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { LunariaMark } from "@/components/lunaria/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Nueva contraseña — LUNARIA" },
      { name: "description", content: "Elige una nueva contraseña para tu cuenta de LUNARIA." },
      { property: "og:title", content: "Nueva contraseña — LUNARIA" },
      { property: "og:description", content: "Elige una nueva contraseña para tu cuenta de LUNARIA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (window.location.hash.includes("type=recovery")) setReady(true);
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
    supabase.auth.getSession().then(({ data: s }) => {
      if (s.session) setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Contraseña actualizada ✦");
    navigate({ to: "/inicio", replace: true });
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background bg-aurora px-5">
      <form onSubmit={onSubmit} className="glass-strong w-full max-w-sm space-y-4 rounded-[2rem] p-7 shadow-glow">
        <div className="flex flex-col items-center text-center">
          <LunariaMark className="size-12" glow />
          <h1 className="display-title mt-4 text-3xl text-gradient">Nueva contraseña</h1>
          {!ready && <p className="mt-2 text-sm text-muted-foreground">Abre esta página desde el enlace de tu correo.</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pw">Contraseña nueva</Label>
          <Input id="pw" type="password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 rounded-xl" />
        </div>
        <Button type="submit" variant="hero" size="xl" className="w-full" disabled={!ready || loading}>
          {loading ? "Guardando…" : "Guardar"}
        </Button>
      </form>
    </div>
  );
}
