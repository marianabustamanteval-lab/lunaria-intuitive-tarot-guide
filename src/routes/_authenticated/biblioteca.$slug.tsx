import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ChevronLeft, Clock } from "lucide-react";

import { AskLunariaButton } from "@/components/lunaria/AskLunaria";
import { MarkdownBody } from "@/components/lunaria/MarkdownBody";
import { SectionTitle } from "@/components/lunaria/PageHeader";
import { PageShell } from "@/components/lunaria/PageShell";
import { ARTICLES, categoryName, getArticle, modeForCategory } from "@/lib/library";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/biblioteca/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(`${loaderData.article.title} — LUNARIA`, loaderData.article.summary)
      : pageHead("Biblioteca — LUNARIA", "Biblioteca de conocimientos de LUNARIA."),
  notFoundComponent: () => (
    <PageShell className="flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
      <p className="text-lg font-semibold">Este artículo no existe</p>
      <Link to="/biblioteca" search={{ cat: undefined }} className="text-lavender">
        Volver a la biblioteca
      </Link>
    </PageShell>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const related = ARTICLES.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 3);

  return (
    <PageShell>
      <div className="pt-4">
        <Link
          to="/biblioteca"
          search={{ cat: article.category }}
          className="glass inline-flex items-center gap-1 rounded-full py-1.5 pr-4 pl-2 text-sm"
        >
          <ChevronLeft className="size-4" /> {categoryName(article.category)}
        </Link>
      </div>

      <header className="pt-8 pb-4 animate-rise">
        <p className="eyebrow flex items-center gap-2">
          {categoryName(article.category)} · <Clock className="size-3" /> {article.minutes} min
        </p>
        <h1 className="display-title mt-3 text-4xl text-gradient sm:text-5xl">{article.title}</h1>
        <p className="mt-3 text-[15px] text-muted-foreground">{article.summary}</p>
      </header>

      <article className="surface-card hairline-top rounded-[2rem] p-6 animate-rise">
        <MarkdownBody>{article.body}</MarkdownBody>
      </article>

      <AskLunariaButton
        className="mt-6 w-full"
        variant="hero"
        mode={modeForCategory(article.category)}
        label="Profundizar con LUNARIA"
        prompt={`Acabo de leer "${article.title}" en la biblioteca. ¿Me lo explicas aplicado a mi vida y me propones un ejercicio para empezar?`}
      />

      {related.length > 0 && (
        <section className="mt-10">
          <SectionTitle>Sigue leyendo</SectionTitle>
          <div className="space-y-3">
            {related.map((a) => (
              <Link
                key={a.slug}
                to="/biblioteca/$slug"
                params={{ slug: a.slug }}
                className="glass block rounded-3xl p-4"
              >
                <p className="font-medium">{a.title}</p>
                <p className="text-sm text-muted-foreground">{a.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
