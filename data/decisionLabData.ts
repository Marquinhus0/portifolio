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
    eyebrow: "UX Decision Lab · Simulador de decisões",
    pageTitle: "Tome as decisões de produto de um sistema B2B",
    pageSubtitle:
      "Três cenários autorais: frente de caixa, estoque e CRM. Você escolhe o que resolver primeiro, decide entre soluções que sempre custam alguma coisa e define o que testar. No fim, compara seu caminho com o que eu faria e por quê.",
    ndaNotice:
      "Exercício autoral. Os cenários foram criados para mostrar como penso decisões de produto, sem dados nem telas de clientes. Leva uns 5 minutos por cenário.",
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
    eyebrow: "UX Decision Lab · Decision simulator",
    pageTitle: "Make the product decisions for a B2B system",
    pageSubtitle:
      "Three original scenarios: checkout, inventory and CRM. You pick what to fix first, choose between solutions that always cost something and define what to test. At the end, compare your path with what I'd do and why.",
    ndaNotice:
      "Original exercise. The scenarios were made to show how I think about product decisions, with no client data or screens. About 5 minutes per scenario.",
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
