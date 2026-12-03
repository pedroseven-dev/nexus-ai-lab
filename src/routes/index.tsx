import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FlaskConical, GitCompare, Search, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NeuralSphere } from "@/components/nexus/NeuralSphere";
import { Quiz } from "@/components/nexus/Quiz";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NEXUS AI — O futuro não espera. Ele aprende." },
      { name: "description", content: "Laboratório interativo para entender e simular agentes de inteligência artificial." },
      { property: "og:title", content: "NEXUS AI — O futuro não espera. Ele aprende." },
      { property: "og:description", content: "Simule equipes de agentes de IA, explore ferramentas e teste seus conhecimentos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES = [
  { to: "/laboratorio", icon: FlaskConical, title: "Laboratório", text: "Monte uma equipe de agentes e assista à simulação local passo a passo." },
  { to: "/explorar", icon: Search, title: "Explorar", text: "Catálogo de ferramentas com busca, filtros e favoritos." },
  { to: "/comparador", icon: GitCompare, title: "Comparador", text: "Compare até 3 ferramentas por critérios qualitativos." },
  { to: "/tendencias", icon: TrendingUp, title: "Tendências", text: "Curadoria editorial sobre agentes, IA física e multimodalidade." },
] as const;

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-grid">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">
              <span className="size-2 rounded-full bg-primary animate-pulse-ring" /> Laboratório de agentes de IA
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
              O futuro não espera.<br /><span className="text-gradient">Ele aprende.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">Entenda como agentes de inteligência artificial colaboram, planejam e decidem — simulando tudo localmente, sem login e sem chaves.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="shadow-glow"><Link to="/laboratorio">Abrir laboratório <ArrowRight className="size-4" /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/explorar">Explorar ferramentas</Link></Button>
            </div>
          </div>
          <NeuralSphere className="aspect-square w-full max-w-[560px] justify-self-center touch-pan-y" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <Link key={f.to} to={f.to} className="group rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow">
              <f.icon className="size-6 text-primary" />
              <h2 className="mt-4 text-lg font-semibold">{f.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary">Acessar <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="quiz" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-20 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Quiz</p>
        <h2 className="mb-6 mt-2 text-3xl font-bold">Quanto você sabe sobre agentes de IA?</h2>
        <Quiz />
      </section>
    </>
  );
}
