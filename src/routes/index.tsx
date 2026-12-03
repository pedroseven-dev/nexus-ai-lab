import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowRight, FlaskConical, GitCompare, Search,
  TrendingUp, Trophy, Zap, Target, Activity,
  CheckCircle2, BrainCircuit, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NeuralSphere } from "@/components/nexus/NeuralSphere";
import { Quiz } from "@/components/nexus/Quiz";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NEXUS AI 2.0 — O futuro não espera. Ele aprende." },
      { name: "description", content: "Explore o universo da inteligência artificial." },
    ],
  }),
  component: Index,
});

const FEATURES = [
  {
    to: "/laboratorio",
    icon: FlaskConical,
    title: "Laboratório",
    text: "Simule equipes de agentes inteligentes.",
    xp: 100,
  },
  {
    to: "/explorar",
    icon: Search,
    title: "Explorar",
    text: "Descubra novas ferramentas de inteligência artificial.",
    xp: 50,
  },
  {
    to: "/comparador",
    icon: GitCompare,
    title: "Comparador",
    text: "Compare diferentes tecnologias de IA.",
    xp: 75,
  },
  {
    to: "/tendencias",
    icon: TrendingUp,
    title: "Tendências",
    text: "Conheça o futuro da tecnologia.",
    xp: 50,
  },
] as const;

const MISSIONS = [
  {
    id: "lab",
    title: "Primeira exploração",
    text: "Acesse o laboratório de agentes.",
    to: "/laboratorio",
    xp: 100,
  },
  {
    id: "tools",
    title: "Explorador digital",
    text: "Conheça o catálogo de ferramentas.",
    to: "/explorar",
    xp: 50,
  },
  {
    id: "compare",
    title: "Analista de IA",
    text: "Visite o comparador de tecnologias.",
    to: "/comparador",
    xp: 75,
  },
  {
    id: "future",
    title: "Visionário",
    text: "Explore as tendências tecnológicas.",
    to: "/tendencias",
    xp: 50,
  },
] as const;

type Progress = {
  xp: number;
  visited: string[];
};

function Index() {
  const [progress, setProgress] = useState<Progress>({
    xp: 0,
    visited: [],
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nexus-progress-v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.xp === "number" && Array.isArray(parsed.visited)) {
          setProgress(parsed);
        }
      }
    } catch {}
  }, []);

  const level = Math.floor(progress.xp / 100) + 1;
  const percentage = progress.xp % 100;

  function registerVisit(to: string, xp: number) {
    setProgress((previous) => {
      if (previous.visited.includes(to)) return previous;

      const updated = {
        xp: previous.xp + xp,
        visited: [...previous.visited, to],
      };

      try {
        localStorage.setItem(
          "nexus-progress-v2",
          JSON.stringify(updated)
        );
      } catch {}

      return updated;
    });
  }

  const achievements = [
    {
      title: "Iniciante",
      text: "Acesse sua primeira área.",
      unlocked: progress.visited.length >= 1,
    },
    {
      title: "Explorador",
      text: "Conheça duas áreas.",
      unlocked: progress.visited.length >= 2,
    },
    {
      title: "Especialista",
      text: "Acumule 200 XP.",
      unlocked: progress.xp >= 200,
    },
    {
      title: "Mestre Nexus",
      text: "Explore todas as áreas.",
      unlocked: progress.visited.length >= 4,
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-grid">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_60%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="animate-rise">
            <div className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse-ring" />
              NEXUS AI 2.0 — ONLINE
            </div>

            <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
              O futuro não espera.
              <br />
              <span className="text-gradient">Ele aprende.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Explore, experimente e evolua no universo da
              inteligência artificial. Desbloqueie conquistas
              enquanto conhece novas tecnologias.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="shadow-glow">
                <Link
                  to="/laboratorio"
                  onClick={() => registerVisit("/laboratorio", 100)}
                >
                  Iniciar experiência
                  <ArrowRight className="size-4" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline">
                <a href="#dashboard">Meu progresso</a>
              </Button>
            </div>
          </div>

          <NeuralSphere className="aspect-square w-full max-w-[560px] justify-self-center touch-pan-y" />
        </div>
      </section>

      <section id="dashboard" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Painel de controle
        </p>

        <h2 className="mt-3 text-3xl font-bold">
          Sua evolução no Nexus
        </h2>

        <p className="mt-2 text-muted-foreground">
          Acompanhe seu progresso de exploração.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { icon: Zap, label: "Experiência", value: `${progress.xp} XP` },
            { icon: Activity, label: "Nível atual", value: level },
            { icon: Target, label: "Áreas visitadas", value: `${progress.visited.length}/4` },
            { icon: Trophy, label: "Conquistas", value: `${achievements.filter(a => a.unlocked).length}/4` },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-glow">
              <item.icon className="size-6 text-primary" />
              <p className="mt-4 text-xs text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 text-3xl font-bold">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border bg-card p-6">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Nível {level}</p>
            <p className="font-mono text-sm text-primary">
              {percentage}/100 XP
            </p>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-gradient-brand transition-all duration-700"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            Faltam {100 - percentage} XP para o próximo nível.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Centro de operações
        </p>

        <h2 className="mb-8 mt-3 text-3xl font-bold">
          Explore o Nexus
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <Link
              key={f.to}
              to={f.to}
              onClick={() => registerVisit(f.to, f.xp)}
              className="group rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
            >
              <f.icon className="size-7 text-primary" />

              <h3 className="mt-5 text-xl font-semibold">
                {f.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {f.text}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm text-primary">
                  Acessar
                </span>

                <span className="rounded-full bg-secondary px-3 py-1 font-mono text-xs">
                  {progress.visited.includes(f.to)
                    ? "Visitado"
                    : `+${f.xp} XP`}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center gap-3">
              <Target className="size-6 text-primary" />
              <h2 className="text-2xl font-bold">
                Missões
              </h2>
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Visite novas áreas para ganhar experiência.
            </p>

            <div className="mt-6 space-y-3">
              {MISSIONS.map((mission) => {
                const done = progress.visited.includes(mission.to);

                return (
                  <Link
                    key={mission.id}
                    to={mission.to}
                    onClick={() => registerVisit(mission.to, mission.xp)}
                    className="flex items-center gap-4 rounded-xl border p-4 transition-all hover:border-primary/50"
                  >
                    {done ? (
                      <CheckCircle2 className="size-6 shrink-0 text-primary" />
                    ) : (
                      <Target className="size-6 shrink-0 text-muted-foreground" />
                    )}

                    <div className="flex-1">
                      <p className="font-semibold">
                        {mission.title}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {mission.text}
                      </p>
                    </div>

                    <span className="font-mono text-xs text-primary">
                      {done ? "Feito" : `+${mission.xp} XP`}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <div className="flex items-center gap-3">
              <Trophy className="size-6 text-primary" />
              <h2 className="text-2xl font-bold">
                Conquistas
              </h2>
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Desbloqueie medalhas explorando a plataforma.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className={`rounded-xl border p-4 text-center ${
                    achievement.unlocked
                      ? "border-primary/50 shadow-glow"
                      : "opacity-50"
                  }`}
                >
                  <Trophy className="mx-auto size-8 text-primary" />

                  <p className="mt-3 font-semibold">
                    {achievement.title}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {achievement.text}
                  </p>

                  <p className="mt-3 font-mono text-xs text-primary">
                    {achievement.unlocked
                      ? "DESBLOQUEADO"
                      : "BLOQUEADO"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border bg-card p-8">
          <BrainCircuit className="size-10 text-primary" />

          <h2 className="mt-5 text-3xl font-bold">
            Inteligência artificial na prática
          </h2>

          <p className="mt-4 max-w-2xl text-muted-foreground">
            Descubra como agentes inteligentes podem dividir
            tarefas, analisar informações e colaborar para
            alcançar objetivos. Todas as simulações do Nexus
            são educativas e executadas localmente.
          </p>

          <Button asChild className="mt-6">
            <Link
              to="/laboratorio"
              onClick={() => registerVisit("/laboratorio", 100)}
            >
              Experimentar laboratório
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="quiz" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles className="size-5" />
          <p className="font-mono text-xs uppercase tracking-widest">
            Desafio de conhecimento
          </p>
        </div>

        <h2 className="mb-6 mt-3 text-3xl font-bold">
          Quanto você sabe sobre IA?
        </h2>

        <Quiz />
      </section>
    </>
  );
}
