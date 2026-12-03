import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Play, RotateCcw, Square, Cpu } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { PageIntro } from "@/components/nexus/SiteHeader";
import { AGENTS, GOALS, buildResult, buildSteps, exportPayload, type AgentId, type Goal, type SimParams } from "@/lib/simulation";

export const Route = createFileRoute("/laboratorio")({
  head: () => ({
    meta: [
      { title: "Laboratório de agentes — NEXUS AI" },
      { name: "description", content: "Simulador local de equipes de agentes de IA com grafo interativo, logs e exportação JSON." },
      { property: "og:title", content: "Laboratório de agentes — NEXUS AI" },
      { property: "og:description", content: "Monte uma equipe de agentes de IA e simule localmente." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Lab,
});

type Status = "idle" | "running" | "done";

function Lab() {
  const [goal, setGoal] = useState<Goal>("pesquisa");
  const [agents, setAgents] = useState<AgentId[]>(["pesquisador", "analista", "redator"]);
  const [params, setParams] = useState<SimParams>({ creativity: 50, depth: 2, speed: 1, humanReview: true });
  const [status, setStatus] = useState<Status>("idle");
  const [cur, setCur] = useState(-1);
  const [node, setNode] = useState<string>("orquestrador");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const steps = useMemo(() => buildSteps(goal, agents, params), [goal, agents, params]);
  const result = useMemo(() => buildResult(goal, agents, params), [goal, agents, params]);
  const locked = status === "running";

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" }); }, [cur]);

  const advance = (i: number) => {
    setCur(i);
    if (i >= steps.length) { setStatus("done"); toast.success("Simulação concluída"); return; }
    setNode(steps[i]!.agent);
    timer.current = setTimeout(() => advance(i + 1), steps[i]!.ms);
  };
  const run = () => {
    if (agents.length === 0) { toast.error("Selecione ao menos um agente."); return; }
    setStatus("running"); advance(0);
  };
  const stop = () => { if (timer.current) clearTimeout(timer.current); setStatus("done"); toast("Simulação interrompida"); };
  const reset = () => { if (timer.current) clearTimeout(timer.current); setStatus("idle"); setCur(-1); setNode("orquestrador"); toast("Laboratório reiniciado"); };
  const exportJson = () => {
    const data = exportPayload(goal, agents, params, steps.slice(0, Math.max(cur, 0)));
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = `nexus-simulacao-${goal}.json`; a.click();
    URL.revokeObjectURL(url); toast.success("JSON exportado");
  };
  const toggleAgent = (id: AgentId) => setAgents((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const doneLogs = steps.slice(0, Math.max(cur + 1, 0)).filter((_, i) => i <= cur && i < steps.length);
  const activeAgent = cur >= 0 && cur < steps.length ? steps[cur]!.agent : null;
  const touched = new Set(steps.slice(0, Math.max(cur, 0)).map((s) => s.agent));

  // graph layout
  const W = 400, H = 300, cx = W / 2, cy = H / 2;
  const nodes = agents.map((id, i) => {
    const a = (i / agents.length) * Math.PI * 2 - Math.PI / 2;
    return { id, x: cx + Math.cos(a) * 115, y: cy + Math.sin(a) * 105, label: AGENTS.find((x) => x.id === id)!.name };
  });
  const nodeInfo = node === "orquestrador" ? { name: "Orquestrador", role: "Divide o objetivo, delega e consolida resultados" } : AGENTS.find((a) => a.id === node);
  const nodeLogs = steps.slice(0, Math.max(cur + 1, 0)).filter((s) => s.agent === node && cur >= 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Laboratório" title="Simulador de agentes">Monte uma equipe e observe como ela colaboraria. <strong className="text-warn">Simulação local e ilustrativa:</strong> nenhum modelo de IA real é executado e nenhum dado sai do seu navegador.</PageIntro>

      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <aside className="space-y-6 rounded-2xl border bg-card p-5">
          <fieldset disabled={locked}>
            <legend className="text-sm font-semibold">1. Objetivo</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {GOALS.map((g) => (
                <button key={g.id} onClick={() => setGoal(g.id)} aria-pressed={goal === g.id} className={`rounded-xl border p-3 text-left text-sm transition-colors disabled:opacity-50 ${goal === g.id ? "border-primary bg-primary/10" : "hover:border-primary/50"}`}>
                  <span className="font-medium">{g.label}</span><span className="mt-1 block text-xs text-muted-foreground">{g.desc}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset disabled={locked}>
            <legend className="text-sm font-semibold">2. Agentes ({agents.length})</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {AGENTS.map((a) => (
                <button key={a.id} title={a.role} onClick={() => toggleAgent(a.id)} aria-pressed={agents.includes(a.id)} className={`rounded-full border px-3 py-1.5 text-sm transition-colors disabled:opacity-50 ${agents.includes(a.id) ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/50"}`}>{a.name}</button>
              ))}
            </div>
          </fieldset>
          <fieldset disabled={locked} className="space-y-5">
            <legend className="text-sm font-semibold">3. Parâmetros</legend>
            <div><div className="flex justify-between text-sm"><Label>Criatividade</Label><span className="font-mono text-primary">{params.creativity}</span></div>
              <Slider className="mt-3" disabled={locked} value={[params.creativity]} min={0} max={100} step={1} onValueChange={([v]) => setParams({ ...params, creativity: v ?? 50 })} aria-label="Criatividade" /></div>
            <div><div className="flex justify-between text-sm"><Label>Profundidade (rodadas)</Label><span className="font-mono text-primary">{params.depth}</span></div>
              <Slider className="mt-3" disabled={locked} value={[params.depth]} min={1} max={3} step={1} onValueChange={([v]) => setParams({ ...params, depth: v ?? 1 })} aria-label="Profundidade" /></div>
            <div><div className="flex justify-between text-sm"><Label>Velocidade da animação</Label><span className="font-mono text-primary">{params.speed}x</span></div>
              <Slider className="mt-3" disabled={locked} value={[params.speed]} min={0.5} max={3} step={0.5} onValueChange={([v]) => setParams({ ...params, speed: v ?? 1 })} aria-label="Velocidade" /></div>
            <div className="flex items-center justify-between"><Label htmlFor="hr">Revisão humana</Label><Switch id="hr" disabled={locked} checked={params.humanReview} onCheckedChange={(v) => setParams({ ...params, humanReview: v })} /></div>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            {locked ? <Button variant="destructive" onClick={stop}><Square className="size-4" /> Parar</Button>
              : <Button onClick={run} className="shadow-glow"><Play className="size-4" /> Executar simulação</Button>}
            <Button variant="outline" onClick={reset} disabled={status === "idle"}><RotateCcw className="size-4" /> Reiniciar</Button>
            <Button variant="outline" onClick={exportJson}><Download className="size-4" /> JSON</Button>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
            <div className="rounded-2xl border bg-card bg-grid p-4">
              <div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Grafo de agentes</h2><span className="font-mono text-xs text-muted-foreground">clique nos nós</span></div>
              <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="group" aria-label="Grafo de agentes">
                {nodes.map((n) => <line key={n.id} x1={cx} y1={cy} x2={n.x} y2={n.y} className={activeAgent === n.id ? "stroke-primary" : touched.has(n.id) ? "stroke-cyan" : "stroke-border"} strokeWidth={activeAgent === n.id ? 2.5 : 1.5} strokeDasharray={activeAgent === n.id ? "6 4" : undefined}>{activeAgent === n.id && <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.6s" repeatCount="indefinite" />}</line>)}
                {[{ id: "orquestrador", x: cx, y: cy, label: "Orquestrador" }, ...nodes].map((n) => {
                  const active = activeAgent === n.id, sel = node === n.id;
                  return (
                    <g key={n.id} role="button" tabIndex={0} aria-label={`Ver detalhes de ${n.label}`} onClick={() => setNode(n.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setNode(n.id)} className="cursor-pointer outline-none">
                      {active && <circle cx={n.x} cy={n.y} r={30} className="fill-primary/20 animate-pulse-ring" />}
                      <circle cx={n.x} cy={n.y} r={n.id === "orquestrador" ? 24 : 20} className={`${active ? "fill-primary" : touched.has(n.id as AgentId) ? "fill-secondary stroke-cyan" : "fill-card stroke-border"} ${sel ? "stroke-primary" : ""}`} strokeWidth={sel ? 3 : 1.5} />
                      {n.id === "orquestrador" && <circle cx={n.x} cy={n.y} r={6} className={active ? "fill-primary-foreground" : "fill-primary"} />}
                      <text x={n.x} y={n.y + 38} textAnchor="middle" className="fill-foreground text-[11px]">{n.label}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <p className="font-mono text-xs text-primary">Nó selecionado</p>
              <h3 className="mt-1 text-lg font-semibold">{nodeInfo?.name}</h3>
              <p className="text-sm text-muted-foreground">{nodeInfo?.role}</p>
              <div className="mt-4 space-y-1 font-mono text-xs">
                {nodeLogs.length === 0 ? <p className="text-muted-foreground">Sem atividade ainda.</p> : nodeLogs.map((s) => <p key={s.id}>› {s.title}</p>)}
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Etapas</h2><span className="font-mono text-xs text-muted-foreground">{Math.min(Math.max(cur, 0), steps.length)}/{steps.length}</span></div>
              <ol className="mt-3 max-h-72 space-y-2 overflow-auto pr-1">
                {steps.map((s, i) => {
                  const st = i < cur ? "done" : i === cur ? "now" : "todo";
                  return (
                    <li key={s.id} className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-all ${st === "now" ? "border-primary bg-primary/10" : st === "done" ? "opacity-80" : "opacity-45"}`}>
                      <span className={`size-2 shrink-0 rounded-full ${st === "now" ? "bg-primary animate-pulse-ring" : st === "done" ? "bg-cyan" : "bg-muted-foreground"}`} />
                      <span className="flex-1">{s.title}</span>
                      <span className="font-mono text-[10px] uppercase text-muted-foreground">{s.agent === "orquestrador" ? "orq" : s.agent.slice(0, 4)}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold"><Cpu className="size-4 text-primary" /> Logs (simulados)</h2>
              <div ref={logRef} className="mt-3 h-72 overflow-auto rounded-lg bg-background p-3 font-mono text-xs leading-relaxed" aria-live="polite">
                {cur < 0 ? <p className="text-muted-foreground">$ aguardando execução…</p> : doneLogs.flatMap((s, i) => s.logs.map((l, j) => <p key={`${i}-${j}`} className="animate-rise"><span className="text-cyan">[{String(i).padStart(2, "0")}]</span> {l}</p>))}
                {status === "done" && <p className="mt-2 text-primary">✓ fim da simulação</p>}
              </div>
            </div>
          </div>

          {status === "done" && cur >= steps.length && (
            <div className="animate-rise rounded-2xl border border-primary/40 bg-card p-6 shadow-glow">
              <p className="font-mono text-xs text-warn">Resultado ilustrativo · gerado localmente</p>
              <h2 className="mt-2 text-xl font-semibold">{result.summary}</h2>
              <ul className="mt-4 space-y-2">{result.recommendations.map((r) => <li key={r} className="flex gap-2 text-sm"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />{r}</li>)}</ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
