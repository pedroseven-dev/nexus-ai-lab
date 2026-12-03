import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Heart, Search } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { PageIntro } from "@/components/nexus/SiteHeader";
import { ToolDialog } from "@/components/nexus/ToolDialog";
import { CATEGORIES, TOOLS } from "@/lib/data";
import { useFavorites } from "@/lib/favorites";

export const Route = createFileRoute("/explorar")({
  validateSearch: (s: Record<string, unknown>): { tool?: string } => (typeof s["tool"] === "string" ? { tool: s["tool"] } : {}),
  head: () => ({
    meta: [
      { title: "Explorar ferramentas de IA — NEXUS AI" },
      { name: "description", content: "Catálogo de ferramentas de IA com busca, filtros por categoria e favoritos." },
      { property: "og:title", content: "Explorar ferramentas de IA — NEXUS AI" },
      { property: "og:description", content: "Busque, filtre e favorite ferramentas de inteligência artificial." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Explorar,
});

function Explorar() {
  const { tool } = Route.useSearch();
  const navigate = useNavigate({ from: "/explorar" });
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("Todas");
  const [onlyFav, setOnlyFav] = useState(false);
  const { favs, toggle } = useFavorites();
  const list = useMemo(() => TOOLS.filter((t) =>
    (cat === "Todas" || t.category === cat) && (!onlyFav || favs.includes(t.id)) &&
    `${t.name} ${t.maker} ${t.summary}`.toLowerCase().includes(q.toLowerCase())), [q, cat, onlyFav, favs]);
  const selected = TOOLS.find((t) => t.id === tool) ?? null;
  const fav = (id: string, name: string) => { const added = toggle(id); toast(added ? `${name} adicionado aos favoritos` : `${name} removido dos favoritos`); };
  const chip = (active: boolean) => `rounded-full border px-4 py-1.5 text-sm transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/60"}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Catálogo" title="Explorar ferramentas">Seleção curada de ferramentas reais. Descrições são editoriais e qualitativas; confira detalhes atualizados nos sites oficiais.</PageIntro>
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nome, empresa ou uso..." className="pl-9" aria-label="Buscar ferramentas" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["Todas", ...CATEGORIES].map((c) => <button key={c} className={chip(cat === c)} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        <button className={chip(onlyFav)} aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)}><Heart className="mr-1 inline size-3" />Favoritos ({favs.length})</button>
      </div>
      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">{list.length} ferramenta(s)</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <article key={t.id} className="group relative flex flex-col rounded-2xl border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-glow">
            <div className="flex items-start justify-between gap-2">
              <div><p className="font-mono text-xs text-primary">{t.category}</p><h2 className="mt-1 text-lg font-semibold">{t.name}</h2><p className="text-xs text-muted-foreground">{t.maker}</p></div>
              <button onClick={() => fav(t.id, t.name)} aria-label={favs.includes(t.id) ? `Remover ${t.name} dos favoritos` : `Favoritar ${t.name}`} className="rounded-full p-2 transition-transform hover:bg-secondary active:scale-90">
                <Heart className={`size-5 ${favs.includes(t.id) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
              </button>
            </div>
            <p className="mt-3 flex-1 text-sm text-muted-foreground">{t.summary}</p>
            <button onClick={() => navigate({ search: { tool: t.id } })} className="mt-4 self-start text-sm font-medium text-primary hover:underline">Ver detalhes →</button>
          </article>
        ))}
      </div>
      {list.length === 0 && <p className="mt-10 text-center text-muted-foreground">Nenhuma ferramenta encontrada. Ajuste a busca ou os filtros.</p>}
      <ToolDialog tool={selected} onClose={() => navigate({ search: {} })} fav={!!selected && favs.includes(selected.id)} onFav={() => selected && fav(selected.id, selected.name)} />
    </div>
  );
}
