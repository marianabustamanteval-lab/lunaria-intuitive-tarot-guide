import { queryOptions } from "@tanstack/react-query";
import type { UIMessage } from "ai";

import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Thread = Database["public"]["Tables"]["threads"]["Row"];
export type Favorite = Database["public"]["Tables"]["favorites"]["Row"];
export type JournalEntry = Database["public"]["Tables"]["journal_entries"]["Row"];
export type Intention = Database["public"]["Tables"]["intentions"]["Row"];

async function currentUserId(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  const id = data.session?.user.id;
  if (!id) throw new Error("No hay sesión activa");
  return id;
}

export const profileQuery = () =>
  queryOptions({
    queryKey: ["profile"],
    queryFn: async (): Promise<Profile | null> => {
      const id = await currentUserId();
      const { data, error } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const threadsQuery = () =>
  queryOptions({
    queryKey: ["threads"],
    queryFn: async (): Promise<Thread[]> => {
      const { data, error } = await supabase
        .from("threads")
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return data;
    },
  });

export const threadQuery = (threadId: string) =>
  queryOptions({
    queryKey: ["thread", threadId],
    queryFn: async (): Promise<Thread | null> => {
      const { data, error } = await supabase.from("threads").select("*").eq("id", threadId).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const messagesQuery = (threadId: string) =>
  queryOptions({
    queryKey: ["messages", threadId],
    queryFn: async (): Promise<UIMessage[]> => {
      const { data, error } = await supabase
        .from("messages")
        .select("message_id, role, parts, created_at")
        .eq("thread_id", threadId)
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data.map((row) => ({
        id: row.message_id,
        role: row.role as UIMessage["role"],
        parts: (row.parts ?? []) as unknown as UIMessage["parts"],
      }));
    },
  });

export const favoritesQuery = () =>
  queryOptions({
    queryKey: ["favorites"],
    queryFn: async (): Promise<Favorite[]> => {
      const { data, error } = await supabase
        .from("favorites")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

export const journalQuery = (kind: "manifestacion" | "afirmacion" | "sueno") =>
  queryOptions({
    queryKey: ["journal", kind],
    queryFn: async (): Promise<JournalEntry[]> => {
      const { data, error } = await supabase
        .from("journal_entries")
        .select("*")
        .eq("kind", kind)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

export const intentionsQuery = () =>
  queryOptions({
    queryKey: ["intentions"],
    queryFn: async (): Promise<Intention[]> => {
      const { data, error } = await supabase
        .from("intentions")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

export async function addFavorite(input: {
  kind: string;
  title: string;
  content: string;
  source_thread_id?: string | null;
}) {
  const { error } = await supabase.from("favorites").insert({
    kind: input.kind,
    title: input.title,
    content: input.content,
    source_thread_id: input.source_thread_id ?? null,
  });
  if (error) throw error;
}
