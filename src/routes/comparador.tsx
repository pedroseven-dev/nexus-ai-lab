import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/nexus/SiteHeader";
import { TOOLS, type Tool } from "@/lib/data";

export const Route = createFileRoute("/comparador")({
  head: () => ({
    meta: [
      { title: "Comparador de ferramentas de IA — NEXUS AI" },
      { name: "description", content: "Compare até 3 ferramentas de IA por critérios qualitativos, sem benchmarks inventados." },
      { property: "og:title", content: "Comparador de ferramentas de IA — NEXUS AI" },
      { property: "og:description", content: "Compare até 3 ferramentas de IA lado a lado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Comparador,
});

const ROWS: { label: string; get: (t: Tool) => string }[] = [
  { label: "Categoria", get: (t) => t.category },
  { label: "Empresa", get: (t) => t.maker },
  { label: "Modalidades", get: (t) => t.modalities.join(", ") },
  { label: "Ideal para", get: (t) => t.idealFor },
  { label: "Autonomia (editorial)", get: (t) => t.autonomy },
  { label: "Curva de aprendizado (editorial)", get: (t) => t.learning },
  { label: "Código aberto", get: (t) => t.openSource },
  { label: "Ponto de atenção", get: (t) => t.attention },
];

function Comparador() {
  const [sel, setSel] = useState<string[]>(["chatgpt", "claude"]);
  const toggle = (id: string) => {
    if (sel.includes(id)) { setSel(sel.filter((x) => x !== id)); return; }
    if (sel.length >= 3) { toast.error("Limite de 3 ferramentas. Remova uma para adicionar outra."); return; }
    setSel([...sel, id]);
  };
  const tools = sel.map((id) => TOOLS.find((t) => t.id === id)!).filter(Boolean);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Comparador" title="Lado a lado">Escolha até 3 ferramentas. Os critérios são qualitativos e editoriais — não há pontuações de desempenho ou benchmarks.</PageIntro>
      <div className="flex flex-wrap gap-2" aria-label="Selecionar ferramentas">
        {TOOLS.map((t) => (
          <button key={t.id} onClick={() => toggle(t.id)} aria-pressed={sel.includes(t.id)} className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${sel.includes(t.id) ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/60"}`}>{t.name}</button>
        ))}
      </div>
      <p className="mt-3 font-mono text-xs text-muted-foreground">{sel.length}/3 selecionadas</p>
      {tools.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed p-10 text-center text-muted-foreground">Selecione ferramentas acima para comparar.</p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b">
                <th className="w-48 p-4 text-left font-mono text-xs text-muted-foreground">Critério</th>
                {tools.map((t) => (
                  <th key={t.id} className="p-4 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-semibold">{t.name}</span>
                      <Button variant="ghost" size="icon" onClick={() => toggle(t.id)} aria-label={`Remover ${t.name}`}><X className="size-4" /></Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label} className="border-b last:border-0">
                  <td className="p-4 text-muted-foreground">{r.label}</td>
                  {tools.map((t) => <td key={t.id} className="p-4 align-top">{r.get(t)}</td>)}
                </tr>
              ))}
              <tr>
                <td className="p-4 text-muted-foreground">Site oficial</td>
                {tools.map((t) => <td key={t.id} className="p-4"><a href={t.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Visitar <ExternalLink className="size-3" /></a></td>)}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
