export type Goal = "pesquisa" | "planejamento" | "programacao" | "marketing";
export type AgentId = "pesquisador" | "planejador" | "programador" | "critico" | "redator" | "analista";

export const GOALS: { id: Goal; label: string; desc: string }[] = [
  { id: "pesquisa", label: "Pesquisa", desc: "Investigar um tema e sintetizar achados" },
  { id: "planejamento", label: "Planejamento", desc: "Transformar uma meta em plano de ação" },
  { id: "programacao", label: "Programação", desc: "Projetar e revisar uma solução de código" },
  { id: "marketing", label: "Marketing", desc: "Criar uma campanha com mensagens e canais" },
];

export const AGENTS: { id: AgentId; name: string; role: string }[] = [
  { id: "pesquisador", name: "Pesquisador", role: "Coleta e organiza informações relevantes" },
  { id: "planejador", name: "Planejador", role: "Divide o objetivo em etapas e prioridades" },
  { id: "programador", name: "Programador", role: "Propõe estruturas, código e testes" },
  { id: "analista", name: "Analista", role: "Avalia dados, riscos e métricas" },
  { id: "redator", name: "Redator", role: "Transforma resultados em texto claro" },
  { id: "critico", name: "Crítico", role: "Revisa, aponta falhas e pede ajustes" },
];

export interface SimParams { creativity: number; depth: number; speed: number; humanReview: boolean }
export interface SimStep { id: string; agent: AgentId | "orquestrador"; title: string; logs: string[]; ms: number }

const ACTIONS: Record<AgentId, Record<Goal, string>> = {
  pesquisador: { pesquisa: "Mapeia perguntas-chave e tipos de fonte", planejamento: "Levanta referências e restrições", programacao: "Identifica bibliotecas e padrões aplicáveis", marketing: "Mapeia público, concorrentes e tendências" },
  planejador: { pesquisa: "Estrutura o roteiro de investigação", planejamento: "Cria marcos, prazos e dependências", programacao: "Quebra a solução em módulos", marketing: "Define fases da campanha e canais" },
  programador: { pesquisa: "Esboça script para organizar fontes", planejamento: "Modela o plano como checklist automatizável", programacao: "Escreve a estrutura e casos de teste", marketing: "Prepara automações e rastreamento de links" },
  analista: { pesquisa: "Compara evidências e lacunas", planejamento: "Avalia riscos e esforço por etapa", programacao: "Analisa complexidade e desempenho", marketing: "Define métricas e hipóteses de teste" },
  redator: { pesquisa: "Redige a síntese com pontos principais", planejamento: "Escreve o plano em linguagem clara", programacao: "Documenta a solução e o uso", marketing: "Escreve mensagens e chamadas" },
  critico: { pesquisa: "Questiona vieses e afirmações sem fonte", planejamento: "Testa o plano contra cenários adversos", programacao: "Revisa bordas, erros e segurança", marketing: "Checa tom, clareza e promessas exageradas" },
};

export function buildSteps(goal: Goal, agents: AgentId[], p: SimParams): SimStep[] {
  const base = 1400 / Math.max(0.25, p.speed);
  const style = p.creativity >= 67 ? "exploratória" : p.creativity >= 34 ? "equilibrada" : "conservadora";
  const steps: SimStep[] = [{ id: "s0", agent: "orquestrador", title: "Decompor objetivo", ms: base, logs: [`Objetivo: ${GOALS.find((g) => g.id === goal)?.label}`, `Abordagem ${style} · profundidade ${p.depth}`, `Delegando para ${agents.length} agente(s)`] }];
  for (let round = 1; round <= Math.min(p.depth, 3); round++) {
    for (const a of agents) {
      const name = AGENTS.find((x) => x.id === a)?.name ?? a;
      steps.push({ id: `s${steps.length}`, agent: a, title: round === 1 ? ACTIONS[a][goal] : `Refinamento ${round}: ${name}`, ms: base, logs: [`[${name}] ${ACTIONS[a][goal]}`, round > 1 ? `[${name}] Incorpora feedback da rodada ${round - 1}` : `[${name}] Envia rascunho ao orquestrador`] });
    }
  }
  if (p.humanReview) steps.push({ id: `s${steps.length}`, agent: "orquestrador", title: "Pausa para revisão humana", ms: base, logs: ["Checkpoint: ação de impacto requer aprovação", "Aprovação simulada automaticamente nesta demo"] });
  steps.push({ id: `s${steps.length}`, agent: "orquestrador", title: "Consolidar resultado", ms: base, logs: ["Unindo contribuições", "Resultado pronto"] });
  return steps;
}

const RESULTS: Record<Goal, string[]> = {
  pesquisa: ["Defina 3 a 5 perguntas centrais antes de buscar", "Priorize fontes primárias e registre a data de cada uma", "Separe fatos, interpretações e lacunas abertas"],
  planejamento: ["Comece por um marco pequeno e verificável", "Liste dependências e quem é responsável por cada etapa", "Reserve revisões semanais para ajustar o plano"],
  programacao: ["Escreva testes para os casos de borda primeiro", "Mantenha módulos pequenos com responsabilidades únicas", "Revise segurança de entradas e tratamento de erros"],
  marketing: ["Uma mensagem central, adaptada por canal", "Defina métrica principal antes do lançamento", "Teste duas variações e compare com o mesmo público"],
};

export function buildResult(goal: Goal, agents: AgentId[], p: SimParams) {
  const recs = [...RESULTS[goal]];
  if (agents.includes("critico")) recs.push("Crítico: inclua uma etapa de revisão independente antes de concluir");
  if (agents.includes("analista")) recs.push("Analista: acompanhe ao menos um indicador quantitativo real");
  if (p.creativity >= 67) recs.push("Alta criatividade: explore uma alternativa fora do padrão como piloto");
  return { summary: `Equipe de ${agents.length} agente(s) gerou um roteiro de ${GOALS.find((g) => g.id === goal)?.label.toLowerCase()} em ${Math.min(p.depth, 3)} rodada(s).`, recommendations: recs };
}

export function exportPayload(goal: Goal, agents: AgentId[], p: SimParams, steps: SimStep[]) {
  return { app: "NEXUS AI", simulacao_local: true, aviso: "Simulação local ilustrativa. Nenhum modelo de IA real foi executado.", objetivo: goal, agentes: agents, parametros: p, etapas: steps, resultado: buildResult(goal, agents, p) };
}
