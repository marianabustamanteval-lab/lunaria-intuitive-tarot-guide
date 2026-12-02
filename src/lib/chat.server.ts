import { createOpenAI } from "@ai-sdk/openai";
import { createClient } from "@supabase/supabase-js";
import {
  APICallError,
  convertToModelMessages,
  isStepCount,
  streamText,
  tool,
  type UIMessage,
} from "ai";
import { z } from "zod";

import type { Database, Json } from "@/integrations/supabase/types";
import { isModeId, type ModeId } from "./modes";
import { buildSystemPrompt } from "./lunaria-prompt";
import { getMoonPhase } from "./moon";
import { drawCards } from "./tarot";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
  withLovableAiGatewayRunIdHeader,
} from "./ai/run-id.server";

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1";
const MODEL = "openai/gpt-6-astra";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function json(status: number, error: string) {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function supabaseFetch(key: string): typeof fetch {
  return (input, init) => {
    const headers = new Headers(
      typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined,
    );
    if (init?.headers) new Headers(init.headers).forEach((v, k) => headers.set(k, v));
    if (
      (key.startsWith("sb_publishable_") || key.startsWith("sb_secret_")) &&
      headers.get("Authorization") === `Bearer ${key}`
    ) {
      headers.delete("Authorization");
    }
    headers.set("apikey", key);
    return fetch(input, { ...init, headers });
  };
}

function textOf(message: UIMessage): string {
  return message.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join(" ")
    .trim();
}

function friendlyError(error: unknown): string {
  if (APICallError.isInstance(error)) {
    if (error.statusCode === 429)
      return "LUNARIA está recibiendo muchas consultas. Espera un momento y vuelve a intentarlo.";
    if (error.statusCode === 402)
      return "Se han agotado los créditos de IA del espacio de trabajo. Añade créditos para seguir conversando.";
    if (error.statusCode === 403)
      return "El acceso al modelo de IA está bloqueado para este espacio de trabajo.";
  }
  return "Algo interrumpió la conexión con LUNARIA. Inténtalo de nuevo.";
}

export async function handleChat(request: Request): Promise<Response> {
  const SUPABASE_URL = process.env["SUPABASE_URL"];
  const SUPABASE_KEY = process.env["SUPABASE_PUBLISHABLE_KEY"];
  const LOVABLE_API_KEY = process.env["LOVABLE_API_KEY"];
  if (!SUPABASE_URL || !SUPABASE_KEY || !LOVABLE_API_KEY) {
    return json(500, "El servidor no está configurado correctamente.");
  }

  // --- Auth
  const authHeader = request.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token || token.split(".").length !== 3)
    return json(401, "Inicia sesión para hablar con LUNARIA.");

  const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_KEY, {
    global: { fetch: supabaseFetch(SUPABASE_KEY), headers: { Authorization: `Bearer ${token}` } },
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
  });
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
  const userId = claimsData?.claims?.sub;
  if (claimsError || !userId) return json(401, "Tu sesión expiró. Vuelve a iniciar sesión.");

  // --- Body
  let body: { messages?: UIMessage[]; threadId?: string; mode?: string };
  try {
    body = await request.json();
  } catch {
    return json(400, "Solicitud inválida.");
  }
  const messages = Array.isArray(body.messages) ? body.messages : [];
  const threadId = body.threadId ?? "";
  if (!UUID_RE.test(threadId) || messages.length === 0) return json(400, "Solicitud inválida.");
  const mode: ModeId = isModeId(body.mode) ? body.mode : "amiga";

  const { data: thread, error: threadError } = await supabase
    .from("threads")
    .select("id, title, mode")
    .eq("id", threadId)
    .maybeSingle();
  if (threadError) {
    console.error("thread lookup failed", threadError);
    return json(500, "No pude abrir esta conversación.");
  }
  if (!thread) return json(404, "Esta conversación no existe.");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  const memoryOn = profile?.memory_enabled !== false;

  // --- Persist latest user message + thread metadata
  const last = messages[messages.length - 1];
  if (last && last.role === "user") {
    const { error: upsertError } = await supabase.from("messages").upsert(
      {
        thread_id: threadId,
        user_id: userId,
        message_id: last.id,
        role: "user",
        parts: last.parts as unknown as Json[],
      },
      { onConflict: "thread_id,message_id" },
    );
    if (upsertError) {
      console.error("save user message failed", upsertError);
      return json(500, "No pude guardar tu mensaje. Inténtalo de nuevo.");
    }
    const update: { mode: string; title?: string } = { mode };
    if (thread.title === "Nueva conversación") {
      const t = textOf(last);
      if (t) update.title = t.length > 60 ? `${t.slice(0, 57)}…` : t;
    }
    const { error: threadUpdateError } = await supabase
      .from("threads")
      .update(update)
      .eq("id", threadId);
    if (threadUpdateError) console.error("thread update failed", threadUpdateError);
  }

  // --- Tools
  const tools = {
    sacar_cartas_tarot: tool({
      description:
        "Saca cartas reales y aleatorias de un mazo de tarot de 78 cartas (con orientación al derecho o invertida). Úsala siempre que la persona pida una lectura o una carta.",
      inputSchema: z.object({
        cantidad: z.number().int().min(1).max(10).describe("Número de cartas (1 a 10)"),
        posiciones: z
          .array(z.string())
          .nullable()
          .describe(
            "Nombre de cada posición de la tirada, p. ej. ['Pasado','Presente','Tendencia']",
          ),
        pregunta: z.string().nullable().describe("La pregunta o tema de la lectura"),
      }),
      execute: async ({ cantidad, posiciones, pregunta }) => {
        const cards = drawCards(cantidad, posiciones ?? undefined);
        return {
          pregunta: pregunta ?? null,
          cartas: cards.map((c) => ({
            id: c.id,
            nombre: c.name,
            arcano: c.arcana,
            numeral: c.numeral,
            simbolo: c.glyph,
            invertida: c.isReversed,
            posicion: c.position ?? null,
            palabras_clave: c.keywords,
            significado: c.isReversed ? c.reversed : c.upright,
          })),
        };
      },
    }),
    ...(memoryOn
      ? {
          guardar_recuerdo: tool({
            description:
              "Guarda un recuerdo breve y duradero sobre la persona para futuras conversaciones (solo si ella permite la memoria).",
            inputSchema: z.object({
              recuerdo: z
                .string()
                .describe(
                  "Frase breve en tercera persona, p. ej. 'Está preparando una mudanza a Madrid'.",
                ),
            }),
            execute: async ({ recuerdo }) => {
              const clean = recuerdo.replace(/\s+/g, " ").trim().slice(0, 240);
              const current = (profile?.memory_notes ?? "").trim();
              const lines = current ? current.split("\n") : [];
              if (!lines.some((l) => l.replace(/^- /, "") === clean)) lines.push(`- ${clean}`);
              const next = lines.slice(-40).join("\n");
              const { error } = await supabase
                .from("profiles")
                .update({ memory_notes: next })
                .eq("id", userId);
              if (error) {
                console.error("memory save failed", error);
                return { guardado: false };
              }
              return { guardado: true, recuerdo: clean };
            },
          }),
        }
      : {}),
  };

  const now = new Date();
  const instructions = buildSystemPrompt({
    mode,
    profile,
    today: now.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    moonPhase: getMoonPhase(now).name,
  });

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  const provider = createOpenAI({
    baseURL: GATEWAY_URL,
    apiKey: LOVABLE_API_KEY,
    headers: { "Lovable-API-Key": LOVABLE_API_KEY, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const result = streamText({
    model: provider.responses(MODEL),
    instructions,
    messages: await convertToModelMessages(messages),
    tools,
    stopWhen: isStepCount(6),
    abortSignal: request.signal,
    providerOptions: {
      openai: {
        store: false,
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        include: ["reasoning.encrypted_content"],
      },
    },
  });

  return withLovableAiGatewayRunIdHeader(
    result.toUIMessageStreamResponse({
      originalMessages: messages,
      sendReasoning: true,
      onError: (error) => {
        console.error("chat stream error", error);
        return friendlyError(error);
      },
      onFinish: async ({ responseMessage, isAborted }) => {
        if (!responseMessage || responseMessage.parts.length === 0) return;
        const { error } = await supabase.from("messages").upsert(
          {
            thread_id: threadId,
            user_id: userId,
            message_id: responseMessage.id,
            role: "assistant",
            parts: responseMessage.parts as unknown as Json[],
          },
          { onConflict: "thread_id,message_id" },
        );
        if (error) console.error("save assistant message failed", { error, isAborted });
        await supabase.from("threads").update({ mode }).eq("id", threadId);
      },
    }),
    runIdFetch,
  );
}
