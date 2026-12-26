"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Info,
  Minus,
  Plus,
  RotateCcw,
  TriangleAlert,
} from "lucide-react";
import { useCenterActive } from "@/lib/useCenterActive";
import { useLanguage, type Locale } from "@/context/LanguageContext";
import { DECISION_LAB_COPY } from "@/data/decisionLabData";
import { DECISION_SIMULATOR_SCENARIOS } from "@/data/decisionLab/scenarios";
import { computeAggregateTradeOffs, type SelectedDecisionSummary } from "@/data/decisionLab/evaluationRules";
import { evaluateProblemPriority } from "@/data/decisionLab/prioritizationRules";
import type {
  DecisionScenarioConfig,
  FlowNodeItem,
  QaTestScenarioItem,
  ScenarioCode,
  ScenarioProblem,
  SolutionAlternative,
  TradeOffDelta,
} from "@/data/decisionLab/types";

const ACCENT = "#3DDBB0";
const ON_ACCENT = "#06120E";
const MAX_PRIORITY = 3;
const MIN_PRIORITY = 2;
const MIN_QA = 2;

type Stage = 0 | 1 | 2 | 3 | 4;

const UI = {
  pt: {
    stages: ["Cenário", "Priorizar", "Decidir", "Testar", "Resultado"],
    stageIntro: [
      "Escolha um sistema e entenda as regras do jogo.",
      "Cinco problemas, tempo para resolver dois ou três. Quais primeiro?",
      "Cada problema tem caminhos diferentes. Todos custam alguma coisa.",
      "O que precisa ser testado para a entrega ser aceita?",
      "Seu caminho, lado a lado com o que eu faria e por quê.",
    ],
    how: [
      ["Priorize", "Escolha até 3 problemas com base em impacto, frequência, risco e esforço."],
      ["Decida", "Compare alternativas e veja os trade-offs mudarem a cada escolha."],
      ["Compare", "No fim, veja seu caminho ao lado da minha referência, com o raciocínio."],
    ],
    restart: "Recomeçar",
    back: "Voltar",
    next: "Continuar",
    seeResult: "Ver resultado",
    // stage 0
    scenarioPick: "Escolha um cenário",
    problemsN: (n: number) => `${n} problemas`,
    selected: "Selecionado",
    pick: "Escolher",
    overview: "Situação",
    scale: "Escala",
    people: "Quem é afetado",
    constraints: "Regras que não podem quebrar",
    metrics: "O que acompanhar",
    // stage 1
    queue: "Sua fila",
    queueEmpty: "Nenhum problema escolhido ainda.",
    queueHint: (n: number) => `Escolha de ${MIN_PRIORITY} a ${MAX_PRIORITY}. ${n} de ${MAX_PRIORITY}.`,
    prioritize: "Priorizar",
    prioritized: "Na fila",
    full: "Fila cheia",
    score: "Pontuação",
    scoreHelp: "Impacto no usuário e na operação, frequência e risco somam até 90 pontos. Menos esforço soma até 10.",
    dims: {
      userImpact: "Usuário",
      operationalImpact: "Operação",
      frequency: "Frequência",
      businessRisk: "Risco",
      implementationEffort: "Esforço",
    } as Record<keyof ScenarioProblem["scores"], string>,
    symptom: "Sintoma",
    userImpact: "Para quem usa",
    opImpact: "Para a operação",
    evidence: "Evidência",
    matrix: "Impacto × esforço",
    matrixY: "Impacto",
    matrixX: "Esforço",
    quadrants: ["Ganho rápido", "Projeto estrutural", "Ajuste pontual", "Deixar para depois"],
    up: "Subir",
    down: "Descer",
    remove: "Tirar da fila",
    needPriority: (n: number) => `Escolha pelo menos ${MIN_PRIORITY} problemas para continuar${n ? ` (falta ${MIN_PRIORITY - n})` : ""}.`,
    // stage 2
    benefit: "Ganha",
    limitation: "Perde",
    complexity: "Complexidade",
    depends: "Depende de",
    choose: "Escolher esta",
    chosen: "Escolhida",
    implies: "O que essa escolha implica",
    nextProblem: "Próximo problema",
    profile: "Perfil de trade-offs",
    profileHint: "Média das suas escolhas. O contorno mostra a referência.",
    you: "Você",
    reference: "Referência",
    needSolutions: (n: number) => `Escolha uma alternativa para cada problema da fila (falta ${n}).`,
    // stage 3
    essential: "Essencial",
    recommended: "Recomendado",
    covers: "Cobre",
    expected: "Tela esperada",
    gwt: "Critério",
    coverage: "Cobertura",
    picked: (n: number) => `${n} testes escolhidos`,
    essentials: (a: number, b: number) => `${a} de ${b} essenciais`,
    linked: (a: number, b: number) => `${a} de ${b} problemas da fila cobertos`,
    add: "Incluir",
    added: "Incluído",
    needQa: (n: number) => `Escolha pelo menos ${MIN_QA} testes para continuar${n ? ` (falta ${MIN_QA - n})` : ""}.`,
    categories: {
      normal_operation: "Caminho feliz",
      missing_required: "Dado obrigatório faltando",
      communication_failure: "Falha de comunicação",
      unauthorized_user: "Sem permissão",
      inconsistent_data: "Dado inconsistente",
      duplicate_operation: "Operação duplicada",
      loading_and_error: "Carregamento e erro",
    } as Record<QaTestScenarioItem["category"], string>,
    // stage 4
    resultTitle: "Seu caminho",
    sameProblems: (a: number, b: number) => `${a} de ${b} problemas em comum com a referência`,
    sameSolutions: (a: number, b: number) => `${a} de ${b} soluções iguais às da referência`,
    essentialCovered: (a: number, b: number) => `${a} de ${b} testes essenciais incluídos`,
    notGrade: "Não é nota. Há bons argumentos para outros caminhos; o que importa é saber o que cada escolha custa.",
    yourDecisions: "Suas decisões",
    discarded: "Descartadas",
    refBadge: "Igual à referência",
    refDiffers: (l: string) => `Referência: alternativa ${l}`,
    refPath: "Como eu faria",
    refProblems: "Problemas que eu priorizaria",
    flowTitle: "Como o fluxo muda",
    before: "Antes",
    after: "Depois",
    friction: "Atrito",
    improved: "Melhoria",
    missingEssential: "Testes essenciais que ficaram de fora",
    yourTests: "Critérios de aceite escolhidos",
    tryAgain: "Refazer este cenário",
    otherScenario: "Tentar outro cenário",
    related: "Ver o case relacionado",
  },
  en: {
    stages: ["Scenario", "Prioritize", "Decide", "Test", "Result"],
    stageIntro: [
      "Pick a system and learn the rules of the game.",
      "Five problems, time to fix two or three. Which first?",
      "Each problem has different paths. All of them cost something.",
      "What has to be tested for the delivery to be accepted?",
      "Your path, side by side with what I'd do and why.",
    ],
    how: [
      ["Prioritize", "Pick up to 3 problems based on impact, frequency, risk and effort."],
      ["Decide", "Compare alternatives and watch the trade-offs move with each choice."],
      ["Compare", "At the end, see your path next to my reference, with the reasoning."],
    ],
    restart: "Start over",
    back: "Back",
    next: "Continue",
    seeResult: "See result",
    scenarioPick: "Pick a scenario",
    problemsN: (n: number) => `${n} problems`,
    selected: "Selected",
    pick: "Choose",
    overview: "Situation",
    scale: "Scale",
    people: "Who is affected",
    constraints: "Rules that can't break",
    metrics: "What to track",
    queue: "Your queue",
    queueEmpty: "No problems picked yet.",
    queueHint: (n: number) => `Pick ${MIN_PRIORITY} to ${MAX_PRIORITY}. ${n} of ${MAX_PRIORITY}.`,
    prioritize: "Prioritize",
    prioritized: "Queued",
    full: "Queue full",
    score: "Score",
    scoreHelp: "User and operational impact, frequency and risk add up to 90 points. Less effort adds up to 10.",
    dims: {
      userImpact: "User",
      operationalImpact: "Operation",
      frequency: "Frequency",
      businessRisk: "Risk",
      implementationEffort: "Effort",
    } as Record<keyof ScenarioProblem["scores"], string>,
    symptom: "Symptom",
    userImpact: "For the user",
    opImpact: "For the operation",
    evidence: "Evidence",
    matrix: "Impact × effort",
    matrixY: "Impact",
    matrixX: "Effort",
    quadrants: ["Quick win", "Structural project", "Small fix", "Leave for later"],
    up: "Move up",
    down: "Move down",
    remove: "Remove from queue",
    needPriority: (n: number) => `Pick at least ${MIN_PRIORITY} problems to continue${n ? ` (${MIN_PRIORITY - n} more)` : ""}.`,
    benefit: "Gains",
    limitation: "Loses",
    complexity: "Complexity",
    depends: "Depends on",
    choose: "Choose this",
    chosen: "Chosen",
    implies: "What this choice implies",
    nextProblem: "Next problem",
    profile: "Trade-off profile",
    profileHint: "Average of your choices. The outline shows the reference.",
    you: "You",
    reference: "Reference",
    needSolutions: (n: number) => `Choose an alternative for every queued problem (${n} left).`,
    essential: "Essential",
    recommended: "Recommended",
    covers: "Covers",
    expected: "Expected screen",
    gwt: "Criterion",
    coverage: "Coverage",
    picked: (n: number) => `${n} tests picked`,
    essentials: (a: number, b: number) => `${a} of ${b} essentials`,
    linked: (a: number, b: number) => `${a} of ${b} queued problems covered`,
    add: "Include",
    added: "Included",
    needQa: (n: number) => `Pick at least ${MIN_QA} tests to continue${n ? ` (${MIN_QA - n} more)` : ""}.`,
    categories: {
      normal_operation: "Happy path",
      missing_required: "Missing required data",
      communication_failure: "Connection failure",
      unauthorized_user: "No permission",
      inconsistent_data: "Inconsistent data",
      duplicate_operation: "Duplicate operation",
      loading_and_error: "Loading and error",
    } as Record<QaTestScenarioItem["category"], string>,
    resultTitle: "Your path",
    sameProblems: (a: number, b: number) => `${a} of ${b} problems in common with the reference`,
    sameSolutions: (a: number, b: number) => `${a} of ${b} solutions match the reference`,
    essentialCovered: (a: number, b: number) => `${a} of ${b} essential tests included`,
    notGrade: "This isn't a grade. Other paths have good arguments; what matters is knowing what each choice costs.",
    yourDecisions: "Your decisions",
    discarded: "Discarded",
    refBadge: "Same as reference",
    refDiffers: (l: string) => `Reference: option ${l}`,
    refPath: "What I'd do",
    refProblems: "Problems I'd prioritize",
    flowTitle: "How the flow changes",
    before: "Before",
    after: "After",
    friction: "Friction",
    improved: "Improvement",
    missingEssential: "Essential tests left out",
    yourTests: "Acceptance criteria you picked",
    tryAgain: "Redo this scenario",
    otherScenario: "Try another scenario",
    related: "See the related case",
  },
};
type T = (typeof UI)["pt"];

const RELATED: Record<string, string> = {
  "erp-enterprise-redesign": "ALFA ERP",
  "flow-crm-b2b": "Flow CRM",
  "supplyhub-procurement-b2b": "SupplyHub",
};

const stripPrefix = (s: string) => (s.includes(": ") ? s.slice(s.indexOf(": ") + 2) : s);
const valueOf = (p: ScenarioProblem) =>
  (p.scores.userImpact + p.scores.operationalImpact + p.scores.frequency + p.scores.businessRisk) / 4;

function referenceDecisions(sc: DecisionScenarioConfig): SelectedDecisionSummary[] {
  return sc.referenceStrategy.recommendedProblemIds
    .map((id, i) => {
      const problem = sc.problems.find((p) => p.id === id);
      const alt = problem?.alternatives.find((a) => a.isReferenceChoice);
      if (!problem || !alt) return null;
      return { problem, priorityOrder: i + 1, chosenAlternative: alt, discardedAlternatives: [] as SolutionAlternative[] };
    })
    .filter((d): d is SelectedDecisionSummary => d !== null);
}

export default function UxDecisionLab() {
  const { locale } = useLanguage();
  const L = locale as Locale;
  const t = UI[L];
  const copy = DECISION_LAB_COPY[L];
  const scenarios = DECISION_SIMULATOR_SCENARIOS[L];

  const [code, setCode] = useState<ScenarioCode>("DL-01");
  const [stage, setStage] = useState<Stage>(0);
  const stagesRef = useCenterActive<HTMLOListElement>(stage);
  const [maxStage, setMaxStage] = useState<Stage>(0);
  const [queue, setQueue] = useState<string[]>([]);
  const [solutions, setSolutions] = useState<Record<string, string>>({});
  const [qa, setQa] = useState<string[]>([]);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("scenario")?.toUpperCase();
    if (param === "DL-01" || param === "DL-02" || param === "DL-03") setCode(param);
  }, []);

  const sc = scenarios.find((s) => s.code === code) ?? scenarios[0];

  function reset(next: ScenarioCode = code, toStage: Stage = 0) {
    setCode(next);
    setQueue([]);
    setSolutions({});
    setQa([]);
    setStage(toStage);
    setMaxStage(toStage);
  }

  function go(s: Stage) {
    setStage(s);
    setMaxStage((m) => (s > m ? s : m));
    document.getElementById("lab-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const missingSolutions = queue.filter((id) => !solutions[id]).length;
  const blocker: string | null =
    stage === 1 && queue.length < MIN_PRIORITY
      ? t.needPriority(queue.length)
      : stage === 2 && missingSolutions > 0
        ? t.needSolutions(missingSolutions)
        : stage === 3 && qa.length < MIN_QA
          ? t.needQa(qa.length)
          : null;

  // a stage is reachable if every earlier stage is satisfied
  const satisfied = [true, queue.length >= MIN_PRIORITY, queue.length >= MIN_PRIORITY && missingSolutions === 0, qa.length >= MIN_QA];
  const reachable = (s: number) => s <= maxStage && satisfied.slice(0, s).every(Boolean);

  return (
    <div className="bg-[#0B100E] text-[#F2F5F3]">
      {/* HERO */}
      <header className="relative overflow-hidden border-b border-[#1E2925] bg-[#060807]">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-32 h-[34rem] w-[34rem] rounded-full blur-3xl" style={{ background: `${ACCENT}1A` }} />
        <div className="relative mx-auto max-w-7xl px-6 pb-12 pt-12 sm:px-8 md:pt-16">
          <p className="text-sm font-medium text-[#8C9C95]">{copy.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            {copy.pageTitle}
            <span style={{ color: ACCENT }}>.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#BCC8C2]">{copy.pageSubtitle}</p>
          <ol className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3">
            {t.how.map(([title, body], i) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
                <span className="font-mono text-sm tabular-nums" style={{ color: ACCENT }}>
                  0{i + 1}
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#BCC8C2]">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-[#8C9C95]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
            {copy.ndaNotice}
          </p>
        </div>
      </header>

      {/* STAGE BAR */}
      <nav
        aria-label={L === "en" ? "Lab stages" : "Etapas do lab"}
        className="sticky top-16 z-30 border-b border-[#1E2925] bg-[#0B100E]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-2.5 sm:px-8">
          <span className="hidden shrink-0 rounded-full bg-[#121A17] px-3 py-1 font-mono text-xs text-[#BCC8C2] ring-1 ring-[#24302B] md:inline">
            {sc.code}
          </span>
          <ol ref={stagesRef} className="flex min-w-0 flex-1 gap-1 overflow-x-auto scrollbar-none">
            {t.stages.map((label, i) => {
              const active = stage === i;
              const ok = reachable(i);
              const done = i !== stage && i < maxStage && reachable(i + 1);
              return (
                <li key={label}>
                  <button
                    onClick={() => ok && go(i as Stage)}
                    disabled={!ok}
                    aria-current={active ? "step" : undefined}
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                      active ? "font-semibold" : ok ? "text-[#BCC8C2] hover:bg-[#121A17] hover:text-white" : "cursor-not-allowed text-[#4A5A53]"
                    }`}
                    style={active ? { background: ACCENT, color: ON_ACCENT } : undefined}
                  >
                    <span className="font-mono text-xs tabular-nums">{done && !active ? <Check className="h-3.5 w-3.5" /> : `0${i + 1}`}</span>
                    {label}
                  </button>
                </li>
              );
            })}
          </ol>
          <button
            onClick={() => reset(code)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-sm text-[#8C9C95] ring-1 ring-[#24302B] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.restart}</span>
          </button>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 md:py-16">
        <div id="lab-top" className="mb-10 max-w-3xl scroll-mt-36">
          <p className="flex items-center gap-3 text-sm font-medium" style={{ color: ACCENT }}>
            <span className="h-px w-8" style={{ background: ACCENT }} aria-hidden />
            {L === "en" ? `Step ${stage + 1} of 5` : `Etapa ${stage + 1} de 5`} · {t.stages[stage]}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t.stageIntro[stage]}</h2>
        </div>

        {stage === 0 && <ScenarioStage t={t} scenarios={scenarios} sc={sc} pick={(c) => c !== code && reset(c)} />}
        {stage === 1 && <PriorityStage t={t} L={L} sc={sc} queue={queue} setQueue={setQueue} setSolutions={setSolutions} />}
        {stage === 2 && <DecideStage t={t} sc={sc} queue={queue} solutions={solutions} setSolutions={setSolutions} />}
        {stage === 3 && <TestStage t={t} sc={sc} queue={queue} qa={qa} setQa={setQa} />}
        {stage === 4 && (
          <ResultStage
            t={t}
            L={L}
            sc={sc}
            scenarios={scenarios}
            queue={queue}
            solutions={solutions}
            qa={qa}
            redo={() => reset(code)}
            other={(c) => reset(c)}
          />
        )}

        {stage < 4 && (
          <div className="mt-12 flex flex-col gap-4 border-t border-[#1E2925] pt-6 sm:flex-row sm:items-center">
            <p className="flex-1 text-sm text-[#8C9C95]" aria-live="polite">
              {blocker && (
                <span className="inline-flex items-start gap-2 text-[#F5C76A]">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  {blocker}
                </span>
              )}
            </p>
            <div className="flex gap-3">
              {stage > 0 && (
                <button
                  onClick={() => go((stage - 1) as Stage)}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#BCC8C2] ring-1 ring-[#24302B] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {t.back}
                </button>
              )}
              <button
                onClick={() => !blocker && go((stage + 1) as Stage)}
                disabled={!!blocker}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                style={{ background: ACCENT, color: ON_ACCENT }}
              >
                {stage === 3 ? t.seeResult : t.next}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · Scenario                                                       */
/* ------------------------------------------------------------------ */

function ScenarioStage({ t, scenarios, sc, pick }: { t: T; scenarios: DecisionScenarioConfig[]; sc: DecisionScenarioConfig; pick: (c: ScenarioCode) => void }) {
  const ctx = sc.businessContext;
  return (
    <div className="space-y-10">
      <div role="radiogroup" aria-label={t.scenarioPick} className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {scenarios.map((s) => {
          const on = s.code === sc.code;
          return (
            <button
              key={s.code}
              role="radio"
              aria-checked={on}
              onClick={() => pick(s.code)}
              className={`flex flex-col rounded-3xl p-6 text-left transition-colors ${on ? "bg-[#0F1F1A]" : "bg-[#121A17] hover:bg-[#15201C]"}`}
              style={{ boxShadow: `inset 0 0 0 ${on ? 2 : 1}px ${on ? ACCENT : "#24302B"}` }}
            >
              <span className="flex items-center gap-2 text-xs text-[#8C9C95]">
                <span className="font-mono">{s.code}</span>·<span>{s.domain}</span>
              </span>
              <span className="mt-3 text-xl font-semibold leading-snug tracking-tight">{s.name}</span>
              <span className="mt-3 flex-1 text-sm leading-relaxed text-[#BCC8C2]">{s.dilemma}</span>
              <span className="mt-5 flex items-center justify-between border-t border-[#24302B] pt-4 text-sm">
                <span className="text-[#8C9C95]">{t.problemsN(s.problems.length)}</span>
                <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: on ? ACCENT : "#BCC8C2" }}>
                  {on && <Check className="h-4 w-4" />}
                  {on ? t.selected : t.pick}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-5 rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] lg:col-span-7">
          <Labeled label={t.overview}>
            <p className="text-[15px] leading-relaxed text-[#E1E8E4]">{ctx.overview}</p>
          </Labeled>
          <Labeled label={t.scale}>
            <p className="text-sm leading-relaxed text-[#BCC8C2]">{ctx.operationScale}</p>
          </Labeled>
          <Labeled label={t.people}>
            <div className="flex flex-wrap gap-2">
              {ctx.stakeholders.map((s) => (
                <span key={s} className="rounded-full bg-[#1E2925] px-3 py-1 text-sm text-[#E1E8E4]">
                  {s}
                </span>
              ))}
            </div>
          </Labeled>
        </div>
        <div className="space-y-5 rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] lg:col-span-5">
          <Labeled label={t.constraints}>
            <ul className="space-y-2.5">
              {ctx.constraints.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-relaxed text-[#BCC8C2]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C76A]" />
                  {c}
                </li>
              ))}
            </ul>
          </Labeled>
          <Labeled label={t.metrics}>
            <ul className="space-y-2">
              {ctx.keyMetricsWatch.map((m) => (
                <li key={m} className="flex gap-3 text-sm text-[#BCC8C2]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ACCENT }} />
                  {m}
                </li>
              ))}
            </ul>
          </Labeled>
        </div>
      </div>
      {sc.domainDisclaimer && <p className="max-w-4xl text-xs leading-relaxed text-[#6E7F78]">{sc.domainDisclaimer}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · Prioritize                                                     */
/* ------------------------------------------------------------------ */

function PriorityStage({
  t,
  L,
  sc,
  queue,
  setQueue,
  setSolutions,
}: {
  t: T;
  L: Locale;
  sc: DecisionScenarioConfig;
  queue: string[];
  setQueue: (fn: (q: string[]) => string[]) => void;
  setSolutions: (fn: (s: Record<string, string>) => Record<string, string>) => void;
}) {
  const [open, setOpen] = useState<string | null>(sc.problems[0]?.id ?? null);
  const full = queue.length >= MAX_PRIORITY;

  function toggle(id: string) {
    if (queue.includes(id)) {
      setQueue((q) => q.filter((x) => x !== id));
      setSolutions((s) => {
        const n = { ...s };
        delete n[id];
        return n;
      });
    } else if (!full) {
      setQueue((q) => [...q, id]);
    }
  }
  function move(id: string, dir: -1 | 1) {
    setQueue((q) => {
      const i = q.indexOf(id);
      const j = i + dir;
      if (j < 0 || j >= q.length) return q;
      const n = [...q];
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <ul className="space-y-3 lg:col-span-7">
        {sc.problems.map((p) => {
          const score = evaluateProblemPriority(p, L);
          const inQueue = queue.includes(p.id);
          const isOpen = open === p.id;
          return (
            <li
              key={p.id}
              className={`rounded-2xl ${inQueue ? "bg-[#0F1F1A]" : "bg-[#121A17]"}`}
              style={{ boxShadow: `inset 0 0 0 1px ${inQueue ? `${ACCENT}80` : "#24302B"}` }}
            >
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
                <button
                  onClick={() => setOpen(isOpen ? null : p.id)}
                  aria-expanded={isOpen}
                  className="flex w-full min-w-0 flex-1 items-center gap-3 text-left sm:gap-4"
                >
                  <ScoreRing value={score.compositeScore} />
                  <span className="min-w-0 flex-1">
                    <span className="font-mono text-xs text-[#8C9C95]">{p.code}</span>
                    <span className="block font-semibold leading-snug">{p.title}</span>
                  </span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[#8C9C95] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <button
                  onClick={() => toggle(p.id)}
                  disabled={!inQueue && full}
                  aria-pressed={inQueue}
                  title={!inQueue && full ? t.full : undefined}
                  className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 sm:py-1.5 ${
                    inQueue ? "" : "text-[#E1E8E4] ring-1 ring-[#33433C] hover:ring-[#3DDBB0]"
                  }`}
                  style={inQueue ? { background: ACCENT, color: ON_ACCENT } : undefined}
                >
                  {inQueue ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {inQueue ? t.prioritized : t.prioritize}
                </button>
              </div>
              {isOpen && (
                <div className="space-y-5 border-t border-[#24302B] px-5 pb-6 pt-5">
                  <div className="grid grid-cols-3 gap-x-4 gap-y-3 sm:grid-cols-5 sm:gap-2">
                    {(Object.keys(t.dims) as (keyof ScenarioProblem["scores"])[]).map((k) => (
                      <div key={k}>
                        <p className="text-xs text-[#8C9C95]">{t.dims[k]}</p>
                        <Dots n={p.scores[k]} effort={k === "implementationEffort"} />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Labeled label={t.symptom} className="sm:col-span-2">
                      <p className="text-sm leading-relaxed text-[#E1E8E4]">{p.symptom}</p>
                    </Labeled>
                    <Labeled label={t.userImpact}>
                      <p className="text-sm leading-relaxed text-[#BCC8C2]">{p.userImpactDetail}</p>
                    </Labeled>
                    <Labeled label={t.opImpact}>
                      <p className="text-sm leading-relaxed text-[#BCC8C2]">{p.operationalImpactDetail}</p>
                    </Labeled>
                  </div>
                  <p className="text-xs leading-relaxed text-[#8C9C95]">
                    <span className="font-medium text-[#BCC8C2]">{t.evidence}:</span> {p.evidenceCue}
                  </p>
                </div>
              )}
            </li>
          );
        })}
        <li className="px-1 pt-1 text-xs leading-relaxed text-[#6E7F78]">
          {t.score}: {t.scoreHelp}
        </li>
      </ul>

      <aside className="space-y-4 lg:sticky lg:top-36 lg:col-span-5 lg:self-start">
        <div className="rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-semibold">{t.queue}</h3>
            <span className="text-xs text-[#8C9C95]">{t.queueHint(queue.length)}</span>
          </div>
          {queue.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-[#33433C] px-4 py-6 text-center text-sm text-[#8C9C95]">{t.queueEmpty}</p>
          ) : (
            <ol className="mt-4 space-y-2">
              {queue.map((id, i) => {
                const p = sc.problems.find((x) => x.id === id)!;
                return (
                  <li key={id} className="flex items-center gap-3 rounded-xl bg-[#0B100E] px-3 py-2.5 ring-1 ring-[#24302B]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold" style={{ background: ACCENT, color: ON_ACCENT }}>
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1 text-sm leading-snug">{p.title}</span>
                    <IconBtn label={t.up} disabled={i === 0} onClick={() => move(id, -1)}>
                      <ArrowUp className="h-3.5 w-3.5" />
                    </IconBtn>
                    <IconBtn label={t.down} disabled={i === queue.length - 1} onClick={() => move(id, 1)}>
                      <ArrowDown className="h-3.5 w-3.5" />
                    </IconBtn>
                    <IconBtn label={t.remove} onClick={() => toggle(id)}>
                      <Minus className="h-3.5 w-3.5" />
                    </IconBtn>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
        <Matrix t={t} problems={sc.problems} queue={queue} />
      </aside>
    </div>
  );
}

function Matrix({ t, problems, queue }: { t: T; problems: ScenarioProblem[]; queue: string[] }) {
  // x: effort 1..5 (left = low), y: impact (top = high), scaled to the scenario's range
  const lo = Math.max(1, Math.min(...problems.map(valueOf)) - 1);
  const placed: { id: string; x: number; y: number }[] = [];
  for (const p of problems) {
    let x = ((p.scores.implementationEffort - 1) / 4) * 100;
    const y = 100 - ((valueOf(p) - lo) / (5 - lo)) * 100;
    // push right until it no longer collides with a placed point
    while (placed.some((q) => Math.abs(q.x - x) < 10 && Math.abs(q.y - y) < 14)) x += 10;
    placed.push({ id: p.id, x, y });
  }
  return (
    <figure className="rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
      <figcaption className="font-semibold">{t.matrix}</figcaption>
      <div className="mt-4 flex gap-2">
        <span className="flex w-4 items-center justify-center text-[11px] text-[#8C9C95] [writing-mode:vertical-rl] rotate-180">{t.matrixY} →</span>
        <div className="flex-1">
          <div className="relative aspect-[4/3] rounded-xl bg-[#0B100E] ring-1 ring-[#24302B]">
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
              {t.quadrants.map((q, i) => (
                <span
                  key={q}
                  className={`p-2.5 text-[11px] ${i === 0 ? "text-[#3DDBB0]/70" : "text-[#6E7F78]"} ${i % 2 === 1 ? "text-right" : ""} ${i >= 2 ? "self-end" : ""} ${
                    i === 0 ? "border-b border-r" : i === 1 ? "border-b" : i === 2 ? "border-r" : ""
                  } border-dashed border-[#24302B]`}
                >
                  {q}
                </span>
              ))}
            </div>
            <div className="absolute inset-x-10 bottom-10 top-11">
              {problems.map((p) => {
                const { x, y } = placed.find((q) => q.id === p.id)!;
                const on = queue.includes(p.id);
                return (
                  <span
                    key={p.id}
                    className="absolute flex h-8 min-w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full px-1.5 font-mono text-[10.5px] font-semibold transition-colors"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      background: on ? ACCENT : "#1E2925",
                      color: on ? ON_ACCENT : "#BCC8C2",
                      boxShadow: on ? `0 0 0 4px ${ACCENT}33` : "0 0 0 1px #33433C",
                    }}
                    title={p.title}
                  >
                    {p.code.replace("P-0", "P")}
                  </span>
                );
              })}
            </div>
          </div>
          <p className="mt-1.5 text-right text-[11px] text-[#8C9C95]">{t.matrixX} →</p>
        </div>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · Decide                                                         */
/* ------------------------------------------------------------------ */

function DecideStage({
  t,
  sc,
  queue,
  solutions,
  setSolutions,
}: {
  t: T;
  sc: DecisionScenarioConfig;
  queue: string[];
  solutions: Record<string, string>;
  setSolutions: (fn: (s: Record<string, string>) => Record<string, string>) => void;
}) {
  const [active, setActive] = useState(queue.find((id) => !solutions[id]) ?? queue[0]);
  const p = sc.problems.find((x) => x.id === active)!;
  const chosen = p.alternatives.find((a) => a.id === solutions[p.id]);
  const nextOpen = queue.find((id) => id !== active && !solutions[id]);

  const decisions: SelectedDecisionSummary[] = queue
    .map((id, i) => {
      const prob = sc.problems.find((x) => x.id === id)!;
      const alt = prob.alternatives.find((a) => a.id === solutions[id]);
      return alt ? { problem: prob, priorityOrder: i + 1, chosenAlternative: alt, discardedAlternatives: [] as SolutionAlternative[] } : null;
    })
    .filter((d): d is SelectedDecisionSummary => d !== null);

  return (
    <div className="space-y-8">
      <div role="tablist" className="flex flex-wrap gap-2">
        {queue.map((id, i) => {
          const prob = sc.problems.find((x) => x.id === id)!;
          const on = id === active;
          const done = Boolean(solutions[id]);
          return (
            <button
              key={id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(id)}
              className={`inline-flex max-w-full items-center gap-2.5 rounded-2xl px-4 py-2.5 text-left text-sm transition-colors ${
                on ? "bg-[#F2F5F3] text-[#0B100E]" : "bg-[#121A17] text-[#BCC8C2] ring-1 ring-[#24302B] hover:text-white"
              }`}
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold"
                style={done ? { background: ACCENT, color: ON_ACCENT } : { background: on ? "#0B100E" : "#1E2925", color: on ? "#F2F5F3" : "#BCC8C2" }}
              >
                {done ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <span className="truncate font-medium">{prob.title}</span>
            </button>
          );
        })}
      </div>

      <p className="max-w-3xl text-[15px] leading-relaxed text-[#BCC8C2]">
        <span className="font-mono text-xs text-[#8C9C95]">{p.code} · </span>
        {p.symptom}
      </p>

      <div role="radiogroup" aria-label={p.title} className={`grid grid-cols-1 gap-4 ${p.alternatives.length > 3 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
        {p.alternatives.map((a) => {
          const on = solutions[p.id] === a.id;
          return (
            <div
              key={a.id}
              className={`flex flex-col rounded-3xl p-6 ${on ? "bg-[#0F1F1A]" : "bg-[#121A17]"}`}
              style={{ boxShadow: `inset 0 0 0 ${on ? 2 : 1}px ${on ? ACCENT : "#24302B"}` }}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1E2925] font-mono text-sm font-semibold">{a.label}</span>
                <span className="text-xs text-[#8C9C95]">
                  {t.complexity}: <span className="text-[#E1E8E4]">{a.estimatedComplexity}</span>
                </span>
              </div>
              <p className="mt-4 font-semibold leading-snug">{a.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#BCC8C2]">{a.description}</p>
              <dl className="mt-4 flex-1 space-y-3 border-t border-[#24302B] pt-4 text-sm">
                <div>
                  <dt className="text-xs font-medium" style={{ color: ACCENT }}>
                    + {t.benefit}
                  </dt>
                  <dd className="mt-0.5 leading-relaxed text-[#BCC8C2]">{a.expectedBenefit}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#F5C76A]">− {t.limitation}</dt>
                  <dd className="mt-0.5 leading-relaxed text-[#BCC8C2]">{a.limitation}</dd>
                </div>
                {a.dependencies.length > 0 && (
                  <div>
                    <dt className="text-xs font-medium text-[#8C9C95]">{t.depends}</dt>
                    <dd className="mt-1 flex flex-wrap gap-1.5">
                      {a.dependencies.map((d) => (
                        <span key={d} className="rounded-md bg-[#1E2925] px-2 py-0.5 text-xs text-[#BCC8C2]">
                          {d}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
              <button
                role="radio"
                aria-checked={on}
                onClick={() => setSolutions((s) => ({ ...s, [p.id]: a.id }))}
                className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  on ? "" : "text-[#E1E8E4] ring-1 ring-[#33433C] hover:ring-[#3DDBB0]"
                }`}
                style={on ? { background: ACCENT, color: ON_ACCENT } : undefined}
              >
                {on && <Check className="h-4 w-4" />}
                {on ? t.chosen : t.choose}
              </button>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B] lg:col-span-6" aria-live="polite">
          <h3 className="font-semibold">{t.implies}</h3>
          {chosen ? (
            <>
              <p className="mt-3 text-[15px] leading-relaxed text-[#E1E8E4]">{chosen.consequenceAnalysis}</p>
              {nextOpen && (
                <button
                  onClick={() => setActive(nextOpen)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[#E1E8E4] ring-1 ring-[#33433C] hover:ring-[#3DDBB0]"
                >
                  {t.nextProblem}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </>
          ) : (
            <p className="mt-3 text-sm text-[#8C9C95]">—</p>
          )}
        </div>
        <div className="lg:col-span-6">
          <TradeOffProfile t={t} sc={sc} you={decisions.length ? computeAggregateTradeOffs(decisions) : null} />
        </div>
      </div>
    </div>
  );
}

function TradeOffProfile({ t, sc, you, title }: { t: T; sc: DecisionScenarioConfig; you: TradeOffDelta | null; title?: string }) {
  const ref = computeAggregateTradeOffs(referenceDecisions(sc));
  const pct = (v: number) => ((v + 2) / 4) * 100;
  return (
    <figure className="h-full rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-semibold">{title ?? t.profile}</span>
        <span className="flex items-center gap-4 text-xs text-[#8C9C95]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: ACCENT }} />
            {t.you}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full ring-2 ring-[#F2F5F3]" />
            {t.reference}
          </span>
        </span>
      </figcaption>
      <p className="mt-1 text-xs text-[#8C9C95]">{t.profileHint}</p>
      <ul className="mt-5 space-y-5">
        {sc.tradeOffAxes.map((ax) => (
          <li key={ax.id}>
            <div className="flex justify-between gap-4 text-xs text-[#BCC8C2]">
              <span>{ax.leftPole}</span>
              <span className="text-right">{ax.rightPole}</span>
            </div>
            <div className="relative mt-2 h-2 rounded-full bg-[#1E2925]">
              {[0, 25, 50, 75, 100].map((x) => (
                <span key={x} className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-[#33433C]" style={{ left: `${x}%` }} />
              ))}
              <span
                className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#F2F5F3]"
                style={{ left: `${pct(ref[ax.id])}%` }}
                aria-label={`${t.reference}: ${ref[ax.id]}`}
              />
              {you && (
                <span
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left] duration-300"
                  style={{ left: `${pct(you[ax.id])}%`, background: ACCENT, boxShadow: `0 0 0 4px ${ACCENT}33` }}
                  aria-label={`${t.you}: ${you[ax.id]}`}
                />
              )}
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · Test                                                           */
/* ------------------------------------------------------------------ */

function TestStage({
  t,
  sc,
  queue,
  qa,
  setQa,
}: {
  t: T;
  sc: DecisionScenarioConfig;
  queue: string[];
  qa: string[];
  setQa: (fn: (q: string[]) => string[]) => void;
}) {
  const queueCodes = queue.map((id) => sc.problems.find((p) => p.id === id)!.code);
  const essentials = sc.qaScenarios.filter((q) => q.recommendedCriticality === "essential");
  const pickedItems = sc.qaScenarios.filter((q) => qa.includes(q.id));
  const coveredCodes = new Set(pickedItems.flatMap((q) => q.linkedProblemCodes));
  const linkedCovered = queueCodes.filter((c) => coveredCodes.has(c)).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl bg-[#121A17] px-5 py-4 text-sm ring-1 ring-[#24302B]" aria-live="polite">
        <span className="font-semibold">{t.coverage}</span>
        <span className="text-[#BCC8C2]">{t.picked(qa.length)}</span>
        <span className="text-[#BCC8C2]">{t.essentials(essentials.filter((q) => qa.includes(q.id)).length, essentials.length)}</span>
        <span className="text-[#BCC8C2]">{t.linked(linkedCovered, queueCodes.length)}</span>
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {sc.qaScenarios.map((q) => {
          const on = qa.includes(q.id);
          const relevant = q.linkedProblemCodes.some((c) => queueCodes.includes(c));
          return (
            <li
              key={q.id}
              className={`flex flex-col rounded-3xl p-6 ${on ? "bg-[#0F1F1A]" : "bg-[#121A17]"}`}
              style={{ boxShadow: `inset 0 0 0 ${on ? 2 : 1}px ${on ? ACCENT : "#24302B"}` }}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-[#1E2925] px-2.5 py-0.5 text-[#E1E8E4]">{t.categories[q.category]}</span>
                {q.recommendedCriticality === "essential" ? (
                  <span className="rounded-full px-2.5 py-0.5 font-medium text-[#F5C76A] ring-1 ring-[#F5C76A]/40">{t.essential}</span>
                ) : (
                  <span className="text-[#8C9C95]">{t.recommended}</span>
                )}
              </div>
              <p className="mt-3 font-semibold leading-snug">{stripPrefix(q.title)}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#BCC8C2]">{q.scenarioDescription}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#BCC8C2]">
                <span className="text-xs font-medium text-[#8C9C95]">{t.expected}: </span>
                {q.expectedUiState}
              </p>
              <div className="mt-4 flex flex-1 items-end justify-between gap-3 border-t border-[#24302B] pt-4">
                <span className="flex flex-wrap items-center gap-1.5 text-xs text-[#8C9C95]">
                  {t.covers}
                  {q.linkedProblemCodes.map((c) => (
                    <span
                      key={c}
                      className={`rounded-md px-1.5 py-0.5 font-mono ${queueCodes.includes(c) ? "font-semibold" : "bg-[#1E2925] text-[#8C9C95]"}`}
                      style={queueCodes.includes(c) ? { background: `${ACCENT}26`, color: ACCENT } : undefined}
                    >
                      {c}
                    </span>
                  ))}
                  {!relevant && <span className="sr-only">—</span>}
                </span>
                <button
                  onClick={() => setQa((x) => (on ? x.filter((i) => i !== q.id) : [...x, q.id]))}
                  aria-pressed={on}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    on ? "" : "text-[#E1E8E4] ring-1 ring-[#33433C] hover:ring-[#3DDBB0]"
                  }`}
                  style={on ? { background: ACCENT, color: ON_ACCENT } : undefined}
                >
                  {on ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {on ? t.added : t.add}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 05 · Result                                                         */
/* ------------------------------------------------------------------ */

function ResultStage({
  t,
  L,
  sc,
  scenarios,
  queue,
  solutions,
  qa,
  redo,
  other,
}: {
  t: T;
  L: Locale;
  sc: DecisionScenarioConfig;
  scenarios: DecisionScenarioConfig[];
  queue: string[];
  solutions: Record<string, string>;
  qa: string[];
  redo: () => void;
  other: (c: ScenarioCode) => void;
}) {
  const refIds = sc.referenceStrategy.recommendedProblemIds;
  const decisions = useMemo(
    () =>
      queue.map((id, i) => {
        const problem = sc.problems.find((p) => p.id === id)!;
        const alt = problem.alternatives.find((a) => a.id === solutions[id])!;
        return { problem, priorityOrder: i + 1, chosenAlternative: alt, discardedAlternatives: problem.alternatives.filter((a) => a.id !== alt.id) };
      }),
    [queue, solutions, sc],
  );
  const commonProblems = queue.filter((id) => refIds.includes(id)).length;
  const sameSolutions = decisions.filter((d) => d.chosenAlternative.isReferenceChoice).length;
  const essentials = sc.qaScenarios.filter((q) => q.recommendedCriticality === "essential");
  const missing = essentials.filter((q) => !qa.includes(q.id));
  const picked = sc.qaScenarios.filter((q) => qa.includes(q.id));
  const flow = sc.asIsToBe;
  const others = scenarios.filter((s) => s.code !== sc.code);

  return (
    <div className="space-y-12">
      {/* summary */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {[
          [commonProblems, refIds.length, t.sameProblems(commonProblems, refIds.length)],
          [sameSolutions, decisions.length, t.sameSolutions(sameSolutions, decisions.length)],
          [essentials.length - missing.length, essentials.length, t.essentialCovered(essentials.length - missing.length, essentials.length)],
        ].map(([a, b, label]) => (
          <div key={label as string} className="rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
            <p className="text-4xl font-semibold tabular-nums tracking-tight" style={{ color: ACCENT }}>
              {a}
              <span className="text-2xl text-[#4A5A53]">/{b}</span>
            </p>
            <p className="mt-2 text-sm text-[#BCC8C2]">{label}</p>
          </div>
        ))}
      </div>
      <p className="-mt-8 text-sm text-[#8C9C95]">{t.notGrade}</p>

      {/* decisions */}
      <div className="space-y-4">
        <h3 className="text-2xl font-semibold tracking-tight">{t.yourDecisions}</h3>
        <ol className="space-y-3">
          {decisions.map((d) => {
            const ref = d.problem.alternatives.find((a) => a.isReferenceChoice);
            const same = d.chosenAlternative.isReferenceChoice;
            return (
              <li key={d.problem.id} className="rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B] sm:p-7">
                <div className="flex flex-wrap items-start gap-4">
                  <span className="order-first flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm font-semibold sm:order-none" style={{ background: ACCENT, color: ON_ACCENT }}>
                    {d.priorityOrder}
                  </span>
                  <div className="min-w-0 basis-full sm:flex-1 sm:basis-0">
                    <p className="text-xs text-[#8C9C95]">
                      <span className="font-mono">{d.problem.code}</span> · {d.problem.title}
                    </p>
                    <p className="mt-1 text-lg font-semibold leading-snug">
                      <span className="font-mono text-[#8C9C95]">{d.chosenAlternative.label} · </span>
                      {d.chosenAlternative.title}
                    </p>
                  </div>
                  <span
                    className={`order-first ml-auto rounded-full px-3 py-1 text-xs font-medium sm:order-none ${same ? "" : "text-[#F5C76A] ring-1 ring-[#F5C76A]/40"}`}
                    style={same ? { background: `${ACCENT}26`, color: ACCENT } : undefined}
                  >
                    {same ? t.refBadge : ref ? t.refDiffers(ref.label) : ""}
                  </span>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#BCC8C2] sm:pl-12">{d.chosenAlternative.consequenceAnalysis}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#8C9C95] sm:pl-12">
                  {t.discarded}: {d.discardedAlternatives.map((a) => `${a.label} · ${a.title}`).join("  /  ")}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* profile + reference */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <TradeOffProfile t={t} sc={sc} you={computeAggregateTradeOffs(decisions)} />
        </div>
        <div className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] lg:col-span-7" style={{ boxShadow: `inset 4px 0 0 ${ACCENT}, inset 0 0 0 1px #24302B` }}>
          <p className="text-sm font-medium" style={{ color: ACCENT }}>
            {t.refPath}
          </p>
          <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight">{sc.referenceStrategy.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[#BCC8C2]">{sc.referenceStrategy.summary}</p>
          <p className="mt-5 text-xs font-medium text-[#8C9C95]">{t.refProblems}</p>
          <ol className="mt-2 flex flex-wrap gap-2">
            {refIds.map((id, i) => {
              const p = sc.problems.find((x) => x.id === id)!;
              const mine = queue.includes(id);
              return (
                <li key={id} className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm ${mine ? "" : "bg-[#1E2925] text-[#BCC8C2]"}`} style={mine ? { background: `${ACCENT}26`, color: "#E1E8E4" } : undefined}>
                  <span className="font-mono text-xs">{i + 1}</span>
                  {p.title}
                  {mine && <Check className="h-3.5 w-3.5" style={{ color: ACCENT }} />}
                </li>
              );
            })}
          </ol>
          <ul className="mt-5 space-y-2 border-t border-[#24302B] pt-4">
            {sc.referenceStrategy.reasoning.map((r) => (
              <li key={r} className="flex gap-3 text-sm leading-relaxed text-[#BCC8C2]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ACCENT }} />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* flow */}
      {flow && (
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold tracking-tight">{t.flowTitle}</h3>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <FlowColumn title={t.before} subtitle={flow.asIsSubtitle} nodes={flow.asIsNodes} tag={t.friction} tone="before" />
            <FlowColumn title={t.after} subtitle={flow.toBeSubtitle} nodes={flow.toBeNodes} tag={t.improved} tone="after" />
          </div>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {flow.keyDifferences.map((k) => (
              <li key={k} className="flex gap-3 rounded-2xl bg-[#121A17] p-4 text-sm leading-relaxed text-[#BCC8C2] ring-1 ring-[#24302B]">
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                {k}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* tests */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] lg:col-span-8">
          <h3 className="font-semibold">{t.yourTests}</h3>
          <ul className="mt-4 space-y-4">
            {picked.map((q) => (
              <li key={q.id} className="border-t border-[#24302B] pt-4 first:border-0 first:pt-0">
                <p className="text-sm font-medium">{stripPrefix(q.title)}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BCC8C2]">{q.givenWhenThen}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] lg:col-span-4">
          <h3 className="font-semibold">{t.missingEssential}</h3>
          {missing.length === 0 ? (
            <p className="mt-4 inline-flex items-center gap-2 text-sm" style={{ color: ACCENT }}>
              <Check className="h-4 w-4" />
              {L === "en" ? "None. Every essential test is in." : "Nenhum. Todos os essenciais estão incluídos."}
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {missing.map((q) => (
                <li key={q.id} className="flex gap-3 text-sm leading-relaxed text-[#BCC8C2]">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                  {stripPrefix(q.title)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* actions */}
      <div className="flex flex-wrap items-center gap-3 border-t border-[#1E2925] pt-8">
        <button onClick={redo} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#E1E8E4] ring-1 ring-[#33433C] hover:ring-[#3DDBB0]">
          <RotateCcw className="h-4 w-4" />
          {t.tryAgain}
        </button>
        {others.map((s) => (
          <button
            key={s.code}
            onClick={() => other(s.code)}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            style={{ background: ACCENT, color: ON_ACCENT }}
          >
            {s.code} · {s.name}
            <ArrowRight className="h-4 w-4" />
          </button>
        ))}
        {RELATED[sc.relatedCaseSlug] && (
          <Link href={`/work/${sc.relatedCaseSlug}`} className="inline-flex items-center gap-2 px-2 py-2.5 text-sm font-medium text-[#BCC8C2] underline-offset-4 hover:text-white hover:underline sm:ml-auto">
            {t.related}: {RELATED[sc.relatedCaseSlug]}
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

function FlowColumn({ title, subtitle, nodes, tag, tone }: { title: string; subtitle: string; nodes: FlowNodeItem[]; tag: string; tone: "before" | "after" }) {
  const color = tone === "before" ? "#F5C76A" : ACCENT;
  return (
    <div className="rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
      <p className="font-semibold" style={{ color }}>
        {title}
      </p>
      <p className="mt-1 text-sm text-[#8C9C95]">{subtitle}</p>
      <ol className="relative mt-5 space-y-4 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-px before:bg-[#24302B]">
        {nodes.map((n) => {
          const flag = tone === "before" ? n.isFriction : n.isImproved;
          return (
            <li key={n.id} className="relative flex gap-4">
              <span
                className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold"
                style={flag ? { background: color, color: ON_ACCENT } : { background: "#1E2925", color: "#BCC8C2" }}
              >
                {n.step.replace(/^0/, "")}
              </span>
              <div>
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  {n.label}
                  {flag && (
                    <span className="rounded px-1.5 py-0.5 text-[10.5px] font-medium" style={{ background: `${color}1F`, color }}>
                      {tag}
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#BCC8C2]">{n.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bits                                                                */
/* ------------------------------------------------------------------ */

function Labeled({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-1.5 text-xs font-medium text-[#8C9C95]">{label}</p>
      {children}
    </div>
  );
}

function ScoreRing({ value }: { value: number }) {
  const r = 17;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center" aria-label={`${value}/100`}>
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90">
        <circle cx="20" cy="20" r={r} fill="none" stroke="#1E2925" strokeWidth="3" />
        <circle cx="20" cy="20" r={r} fill="none" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} />
      </svg>
      <span className="font-mono text-xs font-semibold tabular-nums">{value}</span>
    </span>
  );
}

function Dots({ n, effort }: { n: number; effort?: boolean }) {
  return (
    <span className="mt-1.5 flex gap-1" aria-label={`${n}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= n ? (effort ? "#F5C76A" : ACCENT) : "#1E2925" }} />
      ))}
    </span>
  );
}

function IconBtn({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#8C9C95] ring-1 ring-[#24302B] hover:text-white disabled:opacity-30"
    >
      {children}
    </button>
  );
}
