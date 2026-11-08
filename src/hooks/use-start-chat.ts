import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import type { ModeId } from "@/lib/modes";

/** Creates a new conversation in the given mode and opens it, optionally sending a first message. */
export function useStartChat() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [pending, setPending] = useState(false);

  const start = useCallback(
    async (mode: ModeId, firstMessage?: string) => {
      if (pending) return;
      setPending(true);
      try {
        const { data, error } = await supabase
          .from("threads")
          .insert({ mode })
          .select("id")
          .single();
        if (error) throw error;
        await queryClient.invalidateQueries({ queryKey: ["threads"] });
        await navigate({
          to: "/chat/$threadId",
          params: { threadId: data.id },
          search: { q: firstMessage?.trim() || undefined },
        });
      } catch (e) {
        console.error(e);
        toast.error("No pude abrir una nueva conversación. Inténtalo de nuevo.");
      } finally {
        setPending(false);
      }
    },
    [navigate, pending, queryClient],
  );

  return { start, pending };
}
