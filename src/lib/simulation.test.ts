import { describe, it, expect } from "vitest";
import { buildSteps, exportPayload } from "./simulation";
const p = { creativity: 50, depth: 2, speed: 1, humanReview: false };
describe("simulação", () => {
  it("só usa os agentes selecionados", () => {
    const s = buildSteps("pesquisa", ["pesquisador", "critico"], p);
    expect(s.every((x) => ["orquestrador", "pesquisador", "critico"].includes(x.agent))).toBe(true);
    expect(s.length).toBe(1 + 2 * 2 + 1);
  });
  it("revisão humana adiciona uma etapa", () => {
    expect(buildSteps("marketing", ["redator"], { ...p, humanReview: true }).length).toBe(buildSteps("marketing", ["redator"], p).length + 1);
  });
  it("exportação é marcada como local", () => {
    expect(exportPayload("planejamento", ["planejador"], p, []).simulacao_local).toBe(true);
  });
});
