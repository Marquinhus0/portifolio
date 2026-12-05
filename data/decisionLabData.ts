import type { Locale } from "@/context/LanguageContext";
import { DECISION_SIMULATOR_SCENARIOS } from "@/data/decisionLab/scenarios";
import type { DecisionScenarioConfig } from "@/data/decisionLab/types";

export type AxisLevel = "low" | "medium" | "high";

export interface DecisionOption {
  id: "A" | "B" | "C";
  title: string;
  summary: string;
  isRecommended: boolean;
}

export interface DecisionScenarioPreview {
  id: string;
  code: string;
  domain: string;
  originTag: string;
  title: string;
  dilemma: string;
  stakeholders: string[];
  relatedCaseSlug: string;
  relatedCaseLabel: string;
  options: DecisionOption[];
  thinkingFlow: { id: string }[];
}

export const DECISION_LAB_COPY = {
  pt: {
    eyebrow: "[UX Decision Lab • Simulador Prático em 8 Etapas]",
    pageTitle: "Simule decisões reais de produto em ERP, Estoque e CRM.",
    pageSubtitle:
      "Cenários didáticos e autorais para praticar na pele: entenda o problema, escolha o que resolver primeiro, compare soluções, veja o antes e depois do fluxo e defina os testes de qualidade (QA).",
    ndaNotice:
      "Exercício autoral e didático: todos os cenários foram criados para demonstrar como penso decisões de produto, sem usar dados ou telas de clientes.",
    preview: {
      eyebrow: "[UX Decision Lab • Simulador Prático]",
      title: "Tome decisões de produto e veja o impacto na hora.",
      subtitle:
        "Cenários didáticos e autorais em 8 etapas onde cada escolha muda a velocidade de uso, a segurança dos dados e o esforço do time.",
      cta: "Iniciar Simulador",
      promptLabel: "Escolha um cenário:",
      recommendedNote: "Prático • 8 etapas",
    },
  },
  en: {
    eyebrow: "[UX Decision Lab • Practical 8-Step Simulator]",
    pageTitle: "Simulate real product decisions across POS, Inventory & CRM.",
    pageSubtitle:
      "Didactic, authorial scenarios to practice step by step: understand the problem, set priorities, compare solutions, see the before/after flow, and define quality checks (QA).",
    ndaNotice:
      "Authorial, didactic exercise: all scenarios were created to show how I approach product decisions without exposing client screens or data.",
    preview: {
      eyebrow: "[UX Decision Lab • Practical Simulator]",
      title: "Make product decisions and see the impact right away.",
      subtitle:
        "Didactic, authorial 8-step scenarios where every choice affects user speed, data safety, and team effort.",
      cta: "Start Simulator",
      promptLabel: "Choose a scenario:",
      recommendedNote: "Hands-on • 8 steps",
    },
  },
} as const;

function toPreviewScenario(cfg: DecisionScenarioConfig): DecisionScenarioPreview {
  const leadProblem = cfg.problems[0];
  const mappedOptions: DecisionOption[] = leadProblem.alternatives.map((alt) => ({
    id: alt.label,
    title: alt.title,
    summary: alt.description,
    isRecommended: Boolean(alt.isReferenceChoice),
  }));

  return {
    id: cfg.id,
    code: cfg.code,
    domain: cfg.domain,
    originTag: cfg.originTag,
    title: cfg.name,
    dilemma: cfg.dilemma,
    stakeholders: cfg.businessContext.stakeholders,
    relatedCaseSlug: cfg.relatedCaseSlug,
    relatedCaseLabel: cfg.relatedCaseLabel,
    options: mappedOptions,
    thinkingFlow: Array.from({ length: 8 }, (_, idx) => ({ id: `step-${idx + 1}` })),
  };
}

export const DECISION_SCENARIOS: Record<Locale, DecisionScenarioPreview[]> = {
  pt: DECISION_SIMULATOR_SCENARIOS.pt.map(toPreviewScenario),
  en: DECISION_SIMULATOR_SCENARIOS.en.map(toPreviewScenario),
};
