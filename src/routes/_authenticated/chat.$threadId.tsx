import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { ChatWindow } from "@/components/lunaria/ChatWindow";
import { messagesQuery, threadQuery } from "@/lib/queries";

export const Route = createFileRoute("/_authenticated/chat/$threadId")({
  validateSearch: (search: Record<string, unknown>): { q?: string | undefined } => ({
    q: typeof search["q"] === "string" && search["q"].trim() ? search["q"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Conversación — LUNARIA" },
      { name: "description", content: "Conversa con LUNARIA." },
      { property: "og:title", content: "Conversación — LUNARIA" },
      { property: "og:description", content: "Conversa con LUNARIA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: async ({ context, params }) => {
    const thread = await context.queryClient.ensureQueryData(threadQuery(params.threadId));
    if (!thread) throw notFound();
    await context.queryClient.ensureQueryData(messagesQuery(params.threadId));
  },
  notFoundComponent: () => (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-lg font-semibold">Esta conversación no existe</p>
      <Link to="/chat" className="text-lavender">
        Volver al historial
      </Link>
    </div>
  ),
  component: ThreadPage,
});

function ThreadPage() {
  const { threadId } = Route.useParams();
  const { q } = Route.useSearch();
  const { data: thread } = useSuspenseQuery(threadQuery(threadId));
  const { data: messages } = useSuspenseQuery(messagesQuery(threadId));

  if (!thread) return null;
  return <ChatWindow key={threadId} thread={thread} initialMessages={messages} initialPrompt={q} />;
}
