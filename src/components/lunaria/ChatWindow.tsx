import { useChat } from "@ai-sdk/react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { DefaultChatTransport, type ToolUIPart, type UIMessage } from "ai";
import { BookmarkPlus, Check, ChevronDown, ChevronLeft, Copy, History, Plus } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageAction,
  MessageActions,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Reasoning, ReasoningContent, ReasoningTrigger } from "@/components/ai-elements/reasoning";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@/components/ai-elements/tool";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useStartChat } from "@/hooks/use-start-chat";
import { supabase } from "@/integrations/supabase/client";
import { MODES, getMode, type ModeId } from "@/lib/modes";
import { addFavorite, type Thread } from "@/lib/queries";
import { TAROT_DECK } from "@/lib/tarot";

import { LunariaMark } from "./Logo";
import { TarotCardFace } from "./TarotCardView";

interface DrawnCardOutput {
  id: string;
  nombre: string;
  invertida: boolean;
  posicion: string | null;
  palabras_clave: string;
}

function messageText(m: UIMessage) {
  return m.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("\n")
    .trim();
}

function TarotToolResult({ output }: { output: { cartas?: DrawnCardOutput[] } }) {
  const cards = output.cartas ?? [];
  return (
    <div className="my-2 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
      {cards.map((c, i) => {
        const card = TAROT_DECK.find((d) => d.id === c.id);
        if (!card) return null;
        return (
          <figure key={`${c.id}-${i}`} className="animate-rise" style={{ animationDelay: `${i * 120}ms` }}>
            <TarotCardFace card={card} reversed={c.invertida} />
            <figcaption className="mt-1.5 text-center text-[11px] leading-tight text-muted-foreground">
              {c.posicion && <span className="block font-medium text-foreground/90">{c.posicion}</span>}
              {c.invertida ? "Invertida" : "Al derecho"}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

const TOOL_TITLES: Record<string, string> = {
  "tool-sacar_cartas_tarot": "Cartas del mazo",
  "tool-guardar_recuerdo": "Recuerdo guardado",
};

export function ChatWindow({
  thread,
  initialMessages,
  initialPrompt,
}: {
  thread: Thread;
  initialMessages: UIMessage[];
  initialPrompt?: string | undefined;
}) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { start, pending: creating } = useStartChat();
  const [mode, setMode] = useState<ModeId>(getMode(thread.mode).id);
  const [copied, setCopied] = useState<string | null>(null);
  const composerRef = useRef<HTMLDivElement>(null);
  const sentInitial = useRef(false);

  const { messages, sendMessage, status, stop, error } = useChat({
    id: thread.id,
    messages: initialMessages,
    transport: new DefaultChatTransport({
      api: "/api/chat",
      body: { threadId: thread.id },
      headers: async (): Promise<Record<string, string>> => {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        return token ? { Authorization: `Bearer ${token}` } : {};
      },
    }),
    onError: (err) => {
      let msg = err.message;
      try {
        const parsed = JSON.parse(err.message) as { error?: string };
        if (parsed.error) msg = parsed.error;
      } catch {
        /* plain text */
      }
      toast.error(msg || "No pude responder ahora. Inténtalo de nuevo.");
    },
    onFinish: () => {
      queryClient.invalidateQueries({ queryKey: ["messages", thread.id] });
      queryClient.invalidateQueries({ queryKey: ["threads"] });
      queryClient.invalidateQueries({ queryKey: ["thread", thread.id] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  const busy = status === "submitted" || status === "streaming";
  const currentMode = getMode(mode);

  const focusComposer = useCallback(() => {
    composerRef.current?.querySelector("textarea")?.focus();
  }, []);

  useEffect(() => {
    if (status === "ready" || status === "error") focusComposer();
  }, [status, focusComposer]);

  const send = useCallback(
    (text: string) => {
      const t = text.trim();
      if (!t || busy) return;
      sendMessage({ text: t }, { body: { mode } });
    },
    [busy, mode, sendMessage],
  );

  useEffect(() => {
    if (!initialPrompt || sentInitial.current) return;
    sentInitial.current = true;
    if (initialMessages.length === 0) send(initialPrompt);
    navigate({
      to: "/chat/$threadId",
      params: { threadId: thread.id },
      search: { q: undefined },
      replace: true,
    });
  }, [initialPrompt, initialMessages.length, navigate, send, thread.id]);

  async function changeMode(next: ModeId) {
    setMode(next);
    const { error: e } = await supabase.from("threads").update({ mode: next }).eq("id", thread.id);
    if (e) toast.error("No se pudo cambiar el modo.");
    else {
      toast.success(`Ahora hablas con ${getMode(next).name.toLowerCase()}`);
      queryClient.invalidateQueries({ queryKey: ["threads"] });
    }
    focusComposer();
  }

  async function copy(m: UIMessage) {
    await navigator.clipboard.writeText(messageText(m));
    setCopied(m.id);
    setTimeout(() => setCopied(null), 1500);
  }

  async function favorite(m: UIMessage) {
    const content = messageText(m);
    if (!content) return;
    try {
      await addFavorite({
        kind: m.parts.some((p) => p.type === "tool-sacar_cartas_tarot") ? "lectura" : "respuesta",
        title: thread.title === "Nueva conversación" ? "Respuesta de LUNARIA" : thread.title,
        content,
        source_thread_id: thread.id,
      });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      toast.success("Guardado en favoritos ✦");
    } catch {
      toast.error("No se pudo guardar.");
    }
  }

  function onSubmit(message: PromptInputMessage) {
    send(message.text ?? "");
  }

  const lastAssistantIsEmpty =
    messages.length > 0 && messages[messages.length - 1]?.role === "user" && status === "submitted";

  return (
    <div className="flex h-dvh flex-col">
      {/* Header */}
      <header className="glass-strong z-20 flex items-center gap-2 border-x-0 border-t-0 px-3 pt-[max(env(safe-area-inset-top),10px)] pb-2.5">
        <Button asChild variant="ghost" size="icon" className="rounded-full" aria-label="Volver al historial">
          <Link to="/chat">
            <ChevronLeft className="size-5" />
          </Link>
        </Button>
        <LunariaMark className="size-8" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">LUNARIA</p>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-xs text-lavender">
              {currentMode.glyph} {currentMode.name} <ChevronDown className="size-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72 rounded-2xl">
              <DropdownMenuLabel>Modo de LUNARIA</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {MODES.map((m) => (
                <DropdownMenuItem key={m.id} onSelect={() => changeMode(m.id)} className="items-start gap-3 rounded-xl py-2">
                  <span className="text-iridescent w-5 text-center text-lg">{m.glyph}</span>
                  <span className="flex-1">
                    <span className="block text-sm font-medium">{m.name}</span>
                    <span className="block text-xs text-muted-foreground">{m.description}</span>
                  </span>
                  {m.id === mode && <Check className="mt-1 size-4 text-lavender" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button asChild variant="ghost" size="icon" className="rounded-full" aria-label="Historial">
          <Link to="/chat">
            <History className="size-5" />
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          aria-label="Nueva conversación"
          disabled={creating}
          onClick={() => start(mode)}
        >
          <Plus className="size-5" />
        </Button>
      </header>

      {/* Transcript */}
      <Conversation className="flex-1">
        <ConversationContent className="mx-auto w-full max-w-3xl gap-6 px-4 pt-6 pb-6">
          {messages.length === 0 && !initialPrompt && (
            <div className="flex flex-col items-center pt-10 text-center animate-rise">
              <LunariaMark className="size-20 animate-float" glow />
              <h2 className="display-title mt-6 text-3xl text-gradient">{currentMode.name}</h2>
              <p className="serif-accent mt-3 max-w-sm text-xl text-foreground/85">{currentMode.greeting}</p>
              <div className="mt-8 flex w-full max-w-md flex-col gap-2">
                {currentMode.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="glass rounded-2xl px-4 py-3 text-left text-sm transition-colors hover:bg-glass-strong"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, mi) => {
            const isLast = mi === messages.length - 1;
            const hasText = m.parts.some((p) => p.type === "text" && p.text.trim());
            return (
              <Message key={m.id} from={m.role}>
                {m.role === "user" ? (
                  <MessageContent className="group-[.is-user]:rounded-3xl group-[.is-user]:rounded-br-lg group-[.is-user]:bg-user-bubble group-[.is-user]:text-user-bubble-foreground text-[15px]">
                    {messageText(m)}
                  </MessageContent>
                ) : (
                  <MessageContent className="w-full">
                    {m.parts.map((part, pi) => {
                      if (part.type === "reasoning") {
                        if (!part.text.trim()) return null;
                        return (
                          <Reasoning
                            key={pi}
                            isStreaming={isLast && status === "streaming" && pi === m.parts.length - 1}
                            className="mb-1"
                          >
                            <ReasoningTrigger />
                            <ReasoningContent>{part.text}</ReasoningContent>
                          </Reasoning>
                        );
                      }
                      if (part.type === "text") {
                        return (
                          <MessageResponse
                            key={pi}
                            className="lunaria-prose"
                            isAnimating={isLast && status === "streaming"}
                          >
                            {part.text}
                          </MessageResponse>
                        );
                      }
                      if (part.type.startsWith("tool-")) {
                        const tp = part as ToolUIPart;
                        return (
                          <div key={pi} className="space-y-2">
                            {tp.type === "tool-sacar_cartas_tarot" && tp.state === "output-available" && (
                              <TarotToolResult output={tp.output as { cartas?: DrawnCardOutput[] }} />
                            )}
                            <Tool defaultOpen={false} className="glass rounded-2xl border-0">
                              <ToolHeader
                                type={tp.type}
                                state={tp.state}
                                title={TOOL_TITLES[tp.type] ?? "Herramienta"}
                              />
                              <ToolContent>
                                <ToolInput input={tp.input} />
                                <ToolOutput output={tp.output} errorText={tp.errorText} />
                              </ToolContent>
                            </Tool>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </MessageContent>
                )}
                {m.role === "assistant" && hasText && !(isLast && busy) && (
                  <MessageActions>
                    <MessageAction tooltip="Copiar" label="Copiar" onClick={() => copy(m)}>
                      {copied === m.id ? <Check className="size-4" /> : <Copy className="size-4" />}
                    </MessageAction>
                    <MessageAction tooltip="Guardar en favoritos" label="Guardar" onClick={() => favorite(m)}>
                      <BookmarkPlus className="size-4" />
                    </MessageAction>
                  </MessageActions>
                )}
              </Message>
            );
          })}

          {lastAssistantIsEmpty && (
            <div className="flex items-center gap-3">
              <LunariaMark className="size-6 animate-pulse" />
              <Shimmer className="text-sm">LUNARIA está sintiendo tu pregunta…</Shimmer>
            </div>
          )}

          {error && status === "error" && (
            <p className="glass rounded-2xl px-4 py-3 text-sm text-muted-foreground">
              La conexión se interrumpió. Puedes volver a escribir tu mensaje cuando quieras.
            </p>
          )}
        </ConversationContent>
        <ConversationScrollButton className="glass" />
      </Conversation>

      {/* Composer */}
      <div ref={composerRef} className="mx-auto w-full max-w-3xl px-3 pb-[max(env(safe-area-inset-bottom),12px)]">
        <PromptInput onSubmit={onSubmit} className="glass-strong rounded-[1.75rem] shadow-glow">
          <PromptInputTextarea
            autoFocus
            placeholder={`Escríbele a ${currentMode.name.toLowerCase()}…`}
            className="min-h-12 text-[15px]"
          />
          <PromptInputFooter className="justify-between">
            <span className="pl-1 text-[11px] text-muted-foreground">
              Interpretaciones simbólicas · no sustituye ayuda profesional
            </span>
            <PromptInputSubmit
              status={status}
              onStop={stop}
              className="rounded-full bg-gradient-primary text-primary-foreground"
            />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
