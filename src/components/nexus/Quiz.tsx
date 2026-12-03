import { useState } from "react";
import { Check, X, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { QUIZ } from "@/lib/data";

export function Quiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= QUIZ.length;
  const q = QUIZ[i];
  const pick = (n: number) => {
    if (picked !== null || !q) return;
    setPicked(n);
    if (n === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (i + 1 >= QUIZ.length) toast.success(`Quiz concluído: ${score}/${QUIZ.length}`);
    setI(i + 1); setPicked(null);
  };
  const reset = () => { setI(0); setPicked(null); setScore(0); };
  return (
    <div className="rounded-2xl border bg-card p-6 sm:p-8">
      {done || !q ? (
        <div className="text-center" aria-live="polite">
          <p className="font-mono text-sm text-muted-foreground">Resultado</p>
          <p className="mt-2 text-6xl font-bold text-gradient">{score}/{QUIZ.length}</p>
          <p className="mt-3 text-muted-foreground">{score === QUIZ.length ? "Perfeito! Você domina os fundamentos." : score >= 4 ? "Muito bom! Base sólida." : "Continue explorando o laboratório para aprender mais."}</p>
          <Button className="mt-6" onClick={reset}><RotateCcw className="size-4" /> Refazer quiz</Button>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
            <span>Pergunta {i + 1} de {QUIZ.length}</span><span>Pontos: {score}</span>
          </div>
          <div className="mt-2 h-1 rounded bg-secondary"><div className="h-1 rounded bg-gradient-brand transition-all" style={{ width: `${(i / QUIZ.length) * 100}%` }} /></div>
          <h3 className="mt-6 text-xl font-semibold">{q.q}</h3>
          <div className="mt-5 grid gap-3" role="radiogroup">
            {q.options.map((o, n) => {
              const state = picked === null ? "" : n === q.answer ? "border-primary bg-primary/10" : n === picked ? "border-destructive bg-destructive/10" : "opacity-60";
              return (
                <button key={o} role="radio" aria-checked={picked === n} disabled={picked !== null} onClick={() => pick(n)} className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all hover:border-primary/60 ${state}`}>
                  {o}
                  {picked !== null && n === q.answer && <Check className="size-4 text-primary" />}
                  {picked === n && n !== q.answer && <X className="size-4 text-destructive" />}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="animate-rise mt-5 rounded-xl border bg-secondary/50 p-4" aria-live="polite">
              <p className="font-semibold">{picked === q.answer ? "Correto!" : "Não exatamente."}</p>
              <p className="mt-1 text-sm text-muted-foreground">{q.why}</p>
              <Button className="mt-4" onClick={next}>{i + 1 >= QUIZ.length ? "Ver resultado" : "Próxima"}</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
