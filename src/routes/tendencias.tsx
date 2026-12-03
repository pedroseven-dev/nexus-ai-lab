import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { PageIntro } from "@/components/nexus/SiteHeader";
import { SOURCES, TRENDS } from "@/lib/data";

export const Route = createFileRoute("/tendencias")({
  head: () => ({
    meta: [
      { title: "Tendências em IA — NEXUS AI" },
      { name: "description", content: "Painel editorial sobre agentes, IA física e multimodalidade, com links para Gartner e McKinsey." },
      { property: "og:title", content: "Tendências em IA — NEXUS AI" },
      { property: "og:description", content: "Curadoria editorial sobre agentes, IA física e multimodalidade." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tendencias,
});

function Tendencias() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Tendências" title="Para onde a IA está indo">Painel editorial escrito pela NEXUS AI. Não é um feed ao vivo e não apresenta números de mercado — para dados e análises completas, leia as fontes originais abaixo.</PageIntro>
      <div className="grid gap-5 md:grid-cols-2">
        {TRENDS.map((t, i) => (
          <article key={t.title} className="animate-rise rounded-2xl border bg-card p-6" style={{ animationDelay: `${i * 80}ms` }}>
            <span className="rounded-full border border-primary/40 px-3 py-1 font-mono text-xs text-primary">{t.tag}</span>
            <h2 className="mt-4 text-xl font-semibold">{t.title}</h2>
            <p className="mt-2 text-muted-foreground">{t.body}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {t.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <section className="mt-12 rounded-2xl border bg-grid p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Fontes para aprofundar</h2>
        <p className="mt-1 text-sm text-muted-foreground">Relatórios externos. Os conteúdos pertencem aos respectivos autores.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {SOURCES.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border bg-card p-4 transition-colors hover:border-primary/60">
              <span>{s.name}</span><ExternalLink className="size-4 text-primary" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
