import { Outlet, createFileRoute, redirect, useLocation } from "@tanstack/react-router";

import { BottomNav } from "@/components/lunaria/BottomNav";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      throw redirect({ to: "/auth" });
    }
    return { user: data.user };
  },
  component: AppLayout,
});

function AppLayout() {
  const location = useLocation();
  const inThread = location.pathname.startsWith("/chat/");

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 bg-aurora" aria-hidden />
      <div className="pointer-events-none fixed inset-0 starfield opacity-60 animate-twinkle" aria-hidden />
      <div className="relative">
        <Outlet />
      </div>
      {!inThread && <BottomNav />}
    </div>
  );
}
