"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  KanbanSquare,
  MessageCircle,
  Phone,
  Plus,
  RotateCcw,
  Search,
  StickyNote,
  Sun,
  Trophy,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  IDLE_LIMIT,
  INITIAL_DEALS,
  LOSS_REASONS,
  NEXT_SUGGESTIONS,
  STAGES,
  WHATS_TEMPLATES,
  brl,
  brlShort,
  normalize,
  type Deal,
  type EventKind,
  type LossReason,
  type Stage,
  type Txt,
} from "./flowData";

const AMBER = "#E8A317";
const INK = "#18181B";

type View = "hoje" | "funil";
type Lang = "pt" | "en";
type CallOutcome = "avancou" | "naoAtendeu" | "retorno";

const UI = {
  pt: {
    app: "Flow",
    views: { hoje: "Hoje", funil: "Funil" } as Record<View, string>,
    date: "Quarta, 12 de junho",
    searchPh: "Buscar empresa ou contato",
    newDeal: "Negócio",
    reset: "Recomeçar",
    scrollHint: "O protótipo é de desktop. Arraste para o lado para ver a tela inteira.",
    // hoje
    hello: "Bom dia, João",
    todaySub: (n: number) => (n === 0 ? "Nenhum retorno pendente." : n === 1 ? "1 negócio pede atenção hoje." : `${n} negócios pedem atenção hoje.`),
    done: (d: number, total: number) => `${d} de ${total} feitos`,
    groups: { atrasados: "Atrasados", hoje: "Para hoje", parados: "Parados há 3 dias ou mais" },
    caughtUp: "Você está em dia",
    caughtUpSub: "Todos os retornos de hoje foram feitos. Que tal revisar os negócios em Proposta?",
    seeProposals: "Ver propostas no funil",
    call: "Ligar",
    whats: "WhatsApp",
    open: "Abrir",
    outcomes: { avancou: "Atendeu e avançou", naoAtendeu: "Não atendeu", retorno: "Pediu retorno" } as Record<CallOutcome, string>,
    howWasCall: "Como foi a ligação?",
    // due/idle
    due: (d: number) => (d < -1 ? `Atrasado ${-d} dias` : d === -1 ? "Atrasado 1 dia" : d === 0 ? "Hoje" : d === 1 ? "Amanhã" : `Em ${d} dias`),
    idle: (d: number) => `${d} dias sem contato`,
    noNext: "Sem próximo passo",
    // funil
    open_: "Em aberto",
    idleCount: "Parados",
    lost: "Perdas do mês",
    noLosses: "nenhuma ainda",
    empty: "Arraste um negócio para cá",
    // drawer
    nextStep: "Próximo passo",
    whenLabel: "Quando",
    dueOpts: [
      { d: 0, l: "Hoje" },
      { d: 1, l: "Amanhã" },
      { d: 3, l: "Em 3 dias" },
      { d: 7, l: "Próxima semana" },
    ],
    nextPh: "O que fazer a seguir?",
    save: "Salvar",
    edit: "Alterar",
    needNext: (s: string) => `Negócio movido para ${s}. Qual o próximo passo?`,
    stage: "Etapa",
    timeline: "Linha do tempo",
    ago: (d: number) => (d === 0 ? "hoje" : d === 1 ? "ontem" : `há ${d} dias`),
    template: "Mensagem pronta",
    send: "Enviar pelo WhatsApp",
    markLost: "Marcar como perdido",
    source: "Origem",
    // modals
    lostTitle: "Por que perdemos este negócio?",
    lostSub: "Um clique. Isso ajuda a equipe a ajustar a oferta.",
    lostNotePh: "Observação (opcional)",
    cancel: "Cancelar",
    newTitle: "Novo negócio",
    newSub: "Só o essencial. O resto você completa depois.",
    company: "Empresa",
    value: "Valor estimado",
    create: "Criar negócio",
    // toasts
    toasts: {
      call: "Ligação registrada",
      whats: "Mensagem enviada e registrada",
      moved: (s: string) => `Movido para ${s}`,
      won: "Negócio ganho",
      lost: (r: string) => `Perdido por ${r.toLowerCase()}`,
      saved: "Próximo passo salvo",
      created: "Negócio criado",
    },
    events: {
      call: (o: string) => `Ligação: ${o.toLowerCase()}`,
      whats: (l: string) => `WhatsApp: ${l.toLowerCase()}`,
      stage: (s: string) => `Movido para ${s}`,
      created: "Negócio criado",
      next: (s: string) => `Próximo passo: ${s}`,
    },
  },
  en: {
    app: "Flow",
    views: { hoje: "Today", funil: "Pipeline" } as Record<View, string>,
    date: "Wednesday, June 12",
    searchPh: "Search company or contact",
    newDeal: "Deal",
    reset: "Start over",
    scrollHint: "This is a desktop prototype. Swipe sideways to see the whole screen.",
    hello: "Good morning, João",
    todaySub: (n: number) => (n === 0 ? "No follow-ups pending." : n === 1 ? "1 deal needs attention today." : `${n} deals need attention today.`),
    done: (d: number, total: number) => `${d} of ${total} done`,
    groups: { atrasados: "Overdue", hoje: "Due today", parados: "Idle for 3+ days" },
    caughtUp: "You're all caught up",
    caughtUpSub: "Every follow-up for today is done. How about reviewing the deals in Proposal?",
    seeProposals: "See proposals in the pipeline",
    call: "Call",
    whats: "WhatsApp",
    open: "Open",
    outcomes: { avancou: "Answered, moved forward", naoAtendeu: "No answer", retorno: "Asked to call back" } as Record<CallOutcome, string>,
    howWasCall: "How did the call go?",
    due: (d: number) => (d < -1 ? `${-d} days overdue` : d === -1 ? "1 day overdue" : d === 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d} days`),
    idle: (d: number) => `${d} days no contact`,
    noNext: "No next step",
    open_: "Open",
    idleCount: "Idle",
    lost: "Lost this month",
    noLosses: "none yet",
    empty: "Drag a deal here",
    nextStep: "Next step",
    whenLabel: "When",
    dueOpts: [
      { d: 0, l: "Today" },
      { d: 1, l: "Tomorrow" },
      { d: 3, l: "In 3 days" },
      { d: 7, l: "Next week" },
    ],
    nextPh: "What happens next?",
    save: "Save",
    edit: "Change",
    needNext: (s: string) => `Deal moved to ${s}. What's the next step?`,
    stage: "Stage",
    timeline: "Timeline",
    ago: (d: number) => (d === 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`),
    template: "Ready-made message",
    send: "Send on WhatsApp",
    markLost: "Mark as lost",
    source: "Source",
    lostTitle: "Why did we lose this deal?",
    lostSub: "One click. It helps the team adjust the offer.",
    lostNotePh: "Note (optional)",
    cancel: "Cancel",
    newTitle: "New deal",
    newSub: "Just the essentials. Fill in the rest later.",
    company: "Company",
    value: "Estimated value",
    create: "Create deal",
    toasts: {
      call: "Call logged",
      whats: "Message sent and logged",
      moved: (s: string) => `Moved to ${s}`,
      won: "Deal won",
      lost: (r: string) => `Lost: ${r.toLowerCase()}`,
      saved: "Next step saved",
      created: "Deal created",
    },
    events: {
      call: (o: string) => `Call: ${o.toLowerCase()}`,
      whats: (l: string) => `WhatsApp: ${l.toLowerCase()}`,
      stage: (s: string) => `Moved to ${s}`,
      created: "Deal created",
      next: (s: string) => `Next step: ${s}`,
    },
  },
};

type T = (typeof UI)["pt"];

const NOTES: Record<Lang, Record<View, string[]>> = {
  pt: {
    hoje: [
      "O app abre aqui, não no funil: atrasados primeiro, depois hoje, depois parados.",
      "Registrar a ligação é um clique e já define o próximo passo.",
      "Quando a lista zera, a tela diz que você está em dia.",
    ],
    funil: [
      "Todo card mostra o próximo passo com data e, a partir de 3 dias, há quanto tempo está parado.",
      "Arraste para outra etapa: o painel abre pedindo o próximo passo.",
      "A faixa do topo soma o funil e mostra as perdas por motivo.",
    ],
  },
  en: {
    hoje: [
      "The app opens here, not on the pipeline: overdue first, then today, then idle.",
      "Logging a call is one click and sets the next step.",
      "When the list is empty, the screen tells you you're caught up.",
    ],
    funil: [
      "Every card shows the next step with a date and, after 3 days, how long it's been idle.",
      "Drag to another stage: the panel opens asking for the next step.",
      "The top strip totals the pipeline and shows losses by reason.",
    ],
  },
};

const stageLabel = (s: Stage, L: Lang) => STAGES.find((x) => x.id === s)!.label[L];
const same = (s: string): Txt => ({ pt: s, en: s });

export default function FlowWorkspace() {
  const { locale } = useLanguage();
  const L = locale as Lang;
  const t = UI[L];

  const [view, setView] = useState<View>("hoje");
  const [deals, setDeals] = useState<Deal[]>(INITIAL_DEALS);
  const [lostLog, setLostLog] = useState<Record<LossReason, number>>({ preco: 0, concorrente: 0, orcamento: 0, prazo: 0, resposta: 0 });
  const [openId, setOpenId] = useState<string | null>(null);
  const [askNext, setAskNext] = useState(false);
  const [lostId, setLostId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [callFor, setCallFor] = useState<string | null>(null);
  const [handled, setHandled] = useState<string[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const r = rootRef.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const reset = () => {
    setView("hoje");
    setDeals(INITIAL_DEALS);
    setLostLog({ preco: 0, concorrente: 0, orcamento: 0, prazo: 0, resposta: 0 });
    setOpenId(null);
    setAskNext(false);
    setLostId(null);
    setCreating(false);
    setQuery("");
    setCallFor(null);
    setHandled([]);
  };

  // ---------- helpers ----------
  const inToday = (id: string) => {
    const d = deals.find((x) => x.id === id);
    return !!d && d.stage !== "ganho" && ((!!d.next && d.next.due <= 0) || d.idle >= IDLE_LIMIT);
  };
  const markHandled = (id: string) => {
    if (inToday(id)) setHandled((h) => (h.includes(id) ? h : [...h, id]));
  };
  const update = (id: string, fn: (d: Deal) => Deal) => setDeals((ds) => ds.map((d) => (d.id === id ? fn(d) : d)));
  const addEvent = (d: Deal, kind: EventKind, text: Txt): Deal => ({ ...d, timeline: [{ kind, text, ago: 0 }, ...d.timeline] });

  const logCall = (id: string, o: CallOutcome) => {
    update(id, (d) => {
      const next =
        o === "naoAtendeu"
          ? { text: { pt: "Tentar ligar de novo", en: "Try calling again" }, due: 1 }
          : o === "retorno"
            ? { text: { pt: "Retornar a ligação", en: "Call back" }, due: 2 }
            : d.next
              ? { ...d.next, due: Math.max(d.next.due, 3) }
              : null;
      const ev = { pt: UI.pt.events.call(UI.pt.outcomes[o]), en: UI.en.events.call(UI.en.outcomes[o]) };
      return { ...addEvent(d, "call", ev), idle: 0, next };
    });
    markHandled(id);
    setCallFor(null);
    setToast(t.toasts.call);
  };

  const sendWhats = (id: string, tplId: string) => {
    const tpl = WHATS_TEMPLATES.find((x) => x.id === tplId)!;
    update(id, (d) => {
      const ev = { pt: UI.pt.events.whats(tpl.label.pt), en: UI.en.events.whats(tpl.label.en) };
      const next = d.next && d.next.due <= 0 ? { ...d.next, due: 2 } : d.next;
      return { ...addEvent(d, "whats", ev), idle: 0, next };
    });
    markHandled(id);
    setToast(t.toasts.whats);
  };

  const moveTo = (id: string, stage: Stage) => {
    const deal = deals.find((d) => d.id === id);
    if (!deal || deal.stage === stage) return;
    const ev = { pt: UI.pt.events.stage(stageLabel(stage, "pt")), en: UI.en.events.stage(stageLabel(stage, "en")) };
    update(id, (d) => ({ ...addEvent(d, "stage", ev), stage, idle: 0, next: null }));
    if (stage === "ganho") {
      setToast(t.toasts.won);
    } else {
      setOpenId(id);
      setAskNext(true);
      setToast(t.toasts.moved(stageLabel(stage, L)));
    }
  };

  const saveNext = (id: string, text: string, due: number) => {
    update(id, (d) => ({
      ...addEvent(d, "note", { pt: UI.pt.events.next(text), en: UI.en.events.next(text) }),
      next: { text: same(text), due },
    }));
    setAskNext(false);
    setToast(t.toasts.saved);
  };

  const markLost = (id: string, reason: LossReason) => {
    markHandled(id);
    setDeals((ds) => ds.filter((d) => d.id !== id));
    setLostLog((l) => ({ ...l, [reason]: l[reason] + 1 }));
    setLostId(null);
    setOpenId(null);
    setToast(t.toasts.lost(LOSS_REASONS.find((r) => r.id === reason)!.label[L]));
  };

  const createDeal = (company: string, value: number, next: string, due: number) => {
    const id = `n${Date.now()}`;
    const d: Deal = {
      id,
      company,
      contact: "—",
      role: same("—"),
      value,
      stage: "novo",
      next: { text: same(next), due },
      idle: 0,
      source: { pt: "Cadastro manual", en: "Manual entry" },
      timeline: [{ kind: "created", text: { pt: UI.pt.events.created, en: UI.en.events.created }, ago: 0 }],
    };
    setDeals((ds) => [d, ...ds]);
    setCreating(false);
    setView("funil");
    setOpenId(id);
    setToast(t.toasts.created);
  };

  // ---------- derived ----------
  const visible = useMemo(() => {
    const q = normalize(query);
    if (!q) return deals;
    return deals.filter((d) => normalize(d.company).includes(q) || normalize(d.contact).includes(q));
  }, [deals, query]);

  const active = visible.filter((d) => d.stage !== "ganho");
  const overdue = active.filter((d) => d.next && d.next.due < 0).sort((a, b) => a.next!.due - b.next!.due);
  const dueToday = active.filter((d) => d.next && d.next.due === 0);
  const idleOnly = active.filter((d) => d.idle >= IDLE_LIMIT && !(d.next && d.next.due <= 0));
  const todayTotal = overdue.length + dueToday.length + idleOnly.length;
  const totalTasks = todayTotal + handled.length;

  const openDeal = deals.find((d) => d.id === openId) ?? null;
  const lostDeal = deals.find((d) => d.id === lostId) ?? null;

  const openSum = deals.filter((d) => d.stage !== "ganho").reduce((a, d) => a + d.value, 0);
  const idleCount = deals.filter((d) => d.stage !== "ganho" && d.idle >= IDLE_LIMIT).length;

  return (
    <div className="space-y-5" ref={rootRef}>
      <div className="flex flex-wrap items-center gap-3">
        <div role="tablist" aria-label={L === "en" ? "CRM screens" : "Telas do CRM"} className="flex rounded-full bg-[#121A17] p-1 ring-1 ring-[#24302B]">
          {(["hoje", "funil"] as View[]).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                view === v ? "bg-[#F2F5F3] text-[#0B100E]" : "text-[#BCC8C2] hover:text-white"
              }`}
            >
              {t.views[v]}
            </button>
          ))}
        </div>
        <button
          onClick={reset}
          className="ml-auto inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-[#8C9C95] ring-1 ring-[#24302B] hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t.reset}
        </button>
      </div>

      <p className="text-xs text-[#8C9C95] lg:hidden">{t.scrollHint}</p>

      <div className="overflow-x-auto rounded-2xl ring-1 ring-white/10">
        <div className="relative flex min-w-[1080px] overflow-hidden bg-[#FAFAF7] text-[#18181B]" style={{ height: 660 }}>
          {/* sidebar */}
          <nav className="flex w-[200px] shrink-0 flex-col gap-1 border-r border-[#E7E5DF] bg-white p-3">
            <div className="mb-4 flex items-center gap-2 px-2 pt-1">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[13px] font-bold" style={{ background: AMBER, color: INK }}>
                F
              </span>
              <span className="text-[15px] font-semibold tracking-tight">{t.app}</span>
            </div>
            {(
              [
                ["hoje", Sun, todayTotal],
                ["funil", KanbanSquare, active.length],
              ] as const
            ).map(([v, Icon, n]) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] ${
                  view === v ? "bg-[#F4F1E8] font-semibold" : "text-[#52525B] hover:bg-[#F7F6F2]"
                }`}
              >
                <Icon className="h-4 w-4" style={view === v ? { color: "#B7791F" } : undefined} />
                {t.views[v]}
                <span
                  className={`ml-auto rounded-full px-1.5 text-[11px] tabular-nums ${v === "hoje" && n > 0 ? "font-semibold" : "text-[#A1A1AA]"}`}
                  style={v === "hoje" && n > 0 ? { background: AMBER, color: INK } : undefined}
                >
                  {n}
                </span>
              </button>
            ))}
            <div className="mt-auto rounded-xl bg-[#F7F6F2] p-3 text-[12px] text-[#52525B]">
              <p className="flex items-center gap-1.5 font-semibold text-[#18181B]">
                <Users className="h-3.5 w-3.5" />
                João Pires
              </p>
              <p className="mt-0.5">{L === "en" ? "Inside sales" : "Vendas internas"}</p>
            </div>
          </nav>

          {/* main */}
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex h-14 shrink-0 items-center gap-3 border-b border-[#E7E5DF] bg-white px-5">
              <label className="flex h-9 w-[320px] items-center gap-2 rounded-lg bg-[#F4F4F1] px-3 ring-1 ring-transparent focus-within:bg-white focus-within:ring-[#E8A317]">
                <Search className="h-4 w-4 text-[#A1A1AA]" />
                <input
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPh}
                  aria-label={t.searchPh}
                  className="flex-1 bg-transparent text-[13px] placeholder:text-[#A1A1AA] focus-visible:outline-none"
                />
                {query ? (
                  <button onClick={() => setQuery("")} aria-label={t.cancel} className="text-[#A1A1AA] hover:text-[#18181B]">
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <kbd className="rounded border border-[#E4E4E0] bg-white px-1.5 text-[10px] text-[#71717A]">/</kbd>
                )}
              </label>
              <span className="text-[12.5px] text-[#71717A]">{t.date}</span>
              <button
                onClick={() => setCreating(true)}
                className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-white"
                style={{ background: INK }}
              >
                <Plus className="h-4 w-4" />
                {t.newDeal}
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto">
              {view === "hoje" ? (
                <TodayView
                  t={t}
                  L={L}
                  groups={[
                    ["atrasados", overdue],
                    ["hoje", dueToday],
                    ["parados", idleOnly],
                  ]}
                  todayTotal={todayTotal}
                  doneCount={handled.length}
                  totalTasks={totalTasks}
                  callFor={callFor}
                  setCallFor={setCallFor}
                  logCall={logCall}
                  open={(id) => {
                    setOpenId(id);
                    setAskNext(false);
                  }}
                  goProposals={() => setView("funil")}
                />
              ) : (
                <PipelineView
                  t={t}
                  L={L}
                  deals={visible}
                  openSum={openSum}
                  idleCount={idleCount}
                  lostLog={lostLog}
                  moveTo={moveTo}
                  open={(id) => {
                    setOpenId(id);
                    setAskNext(false);
                  }}
                />
              )}
            </div>
          </div>

          {/* drawer */}
          {openDeal && (
            <DealPanel
              key={openDeal.id + String(askNext)}
              t={t}
              L={L}
              deal={openDeal}
              askNext={askNext}
              close={() => {
                setOpenId(null);
                setAskNext(false);
              }}
              saveNext={saveNext}
              moveTo={moveTo}
              logCall={logCall}
              sendWhats={sendWhats}
              askLost={() => setLostId(openDeal.id)}
            />
          )}

          {lostDeal && <LostModal t={t} L={L} deal={lostDeal} cancel={() => setLostId(null)} pick={(r) => markLost(lostDeal.id, r)} />}
          {creating && <NewDealModal t={t} L={L} cancel={() => setCreating(false)} create={createDeal} />}

          {toast && (
            <div role="status" className="pointer-events-none absolute bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-sm font-medium text-white shadow-lg" style={{ background: INK }}>
              {toast}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
        <p className="text-sm font-semibold">{L === "en" ? "What to notice on this screen" : "O que observar nesta tela"}</p>
        <ol className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-3">
          {NOTES[L][view].map((n, i) => (
            <li key={n} className="flex gap-3 text-sm leading-relaxed text-[#BCC8C2]">
              <span className="font-mono text-xs tabular-nums text-[#F5C76A]">0{i + 1}</span>
              {n}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function DueChip({ t, due }: { t: T; due: number }) {
  const cls = due < 0 ? "bg-[#FEE2E2] text-[#B91C1C]" : due === 0 ? "bg-[#FDF1D6] text-[#8A5A00]" : "bg-[#F4F4F1] text-[#52525B]";
  return (
    <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${cls}`}>
      <CalendarClock className="h-3 w-3" />
      {t.due(due)}
    </span>
  );
}

function IdleChip({ t, idle }: { t: T; idle: number }) {
  if (idle < IDLE_LIMIT) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-[#FEF3C7] px-1.5 py-0.5 text-[11px] font-semibold text-[#92400E]">
      <Clock className="h-3 w-3" />
      {t.idle(idle)}
    </span>
  );
}

function CallMenu({ t, onPick, onClose }: { t: T; onPick: (o: CallOutcome) => void; onClose: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg bg-[#F7F6F2] px-3 py-2">
      <span className="text-[12px] font-medium text-[#52525B]">{t.howWasCall}</span>
      {(["avancou", "naoAtendeu", "retorno"] as CallOutcome[]).map((o) => (
        <button key={o} onClick={() => onPick(o)} className="rounded-md bg-white px-2.5 py-1 text-[12px] font-medium ring-1 ring-[#E4E4E0] hover:ring-[#E8A317]">
          {t.outcomes[o]}
        </button>
      ))}
      <button onClick={onClose} className="ml-auto text-[#A1A1AA] hover:text-[#18181B]" aria-label={t.cancel}>
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function TodayView({
  t,
  L,
  groups,
  todayTotal,
  doneCount,
  totalTasks,
  callFor,
  setCallFor,
  logCall,
  open,
  goProposals,
}: {
  t: T;
  L: Lang;
  groups: [keyof T["groups"], Deal[]][];
  todayTotal: number;
  doneCount: number;
  totalTasks: number;
  callFor: string | null;
  setCallFor: (id: string | null) => void;
  logCall: (id: string, o: CallOutcome) => void;
  open: (id: string) => void;
  goProposals: () => void;
}) {
  const pct = totalTasks ? Math.round((doneCount / totalTasks) * 100) : 100;
  return (
    <div className="mx-auto max-w-[760px] px-6 py-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="text-[22px] font-semibold tracking-tight">{t.hello}</h3>
          <p className="mt-0.5 text-[13.5px] text-[#71717A]">{t.todaySub(todayTotal)}</p>
        </div>
        <div className="w-44 text-right">
          <p className="text-[12px] text-[#71717A]">{t.done(doneCount, totalTasks)}</p>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#ECEAE3]">
            <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: AMBER }} />
          </div>
        </div>
      </div>

      {todayTotal === 0 ? (
        <div className="mt-16 flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ECFDF3]">
            <CheckCircle2 className="h-7 w-7 text-[#15803D]" />
          </span>
          <p className="mt-4 text-[18px] font-semibold">{t.caughtUp}</p>
          <p className="mt-1 max-w-sm text-[13.5px] text-[#71717A]">{t.caughtUpSub}</p>
          <button onClick={goProposals} className="mt-5 rounded-lg px-4 py-2 text-[13px] font-semibold text-white" style={{ background: INK }}>
            {t.seeProposals}
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {groups.map(([key, list]) =>
            list.length === 0 ? null : (
              <section key={key}>
                <p className={`mb-2 flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider ${key === "atrasados" ? "text-[#B91C1C]" : "text-[#71717A]"}`}>
                  {key === "atrasados" && <AlertTriangle className="h-3.5 w-3.5" />}
                  {t.groups[key]} · {list.length}
                </p>
                <div className="space-y-2">
                  {list.map((d) => (
                    <div key={d.id} className="rounded-xl bg-white p-3.5 ring-1 ring-[#E7E5DF]">
                      <div className="flex items-center gap-3">
                        <button onClick={() => open(d.id)} className="min-w-0 flex-1 text-left">
                          <p className="flex items-center gap-2">
                            <span className="truncate text-[14px] font-semibold">{d.company}</span>
                            <span className="text-[12px] text-[#A1A1AA]">· {d.contact}</span>
                          </p>
                          <p className="mt-0.5 truncate text-[13px] text-[#52525B]">{d.next ? d.next.text[L] : t.noNext}</p>
                          <p className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            {d.next && <DueChip t={t} due={d.next.due} />}
                            <IdleChip t={t} idle={d.idle} />
                            <span className="text-[12px] tabular-nums text-[#71717A]">{brlShort(d.value, L)}</span>
                          </p>
                        </button>
                        <div className="flex shrink-0 gap-1.5">
                          <button
                            onClick={() => setCallFor(callFor === d.id ? null : d.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold text-white"
                            style={{ background: INK }}
                          >
                            <Phone className="h-3.5 w-3.5" />
                            {t.call}
                          </button>
                          <button
                            onClick={() => open(d.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium ring-1 ring-[#E4E4E0] hover:bg-[#F7F6F2]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-[#15803D]" />
                            {t.whats}
                          </button>
                        </div>
                      </div>
                      {callFor === d.id && (
                        <div className="mt-3">
                          <CallMenu t={t} onPick={(o) => logCall(d.id, o)} onClose={() => setCallFor(null)} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )
          )}
        </div>
      )}
    </div>
  );
}

function PipelineView({
  t,
  L,
  deals,
  openSum,
  idleCount,
  lostLog,
  moveTo,
  open,
}: {
  t: T;
  L: Lang;
  deals: Deal[];
  openSum: number;
  idleCount: number;
  lostLog: Record<LossReason, number>;
  moveTo: (id: string, s: Stage) => void;
  open: (id: string) => void;
}) {
  const [dragId, setDragId] = useState<string | null>(null);
  const [over, setOver] = useState<Stage | null>(null);
  const losses = LOSS_REASONS.filter((r) => lostLog[r.id] > 0);

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-6 border-b border-[#E7E5DF] bg-white px-5 py-2.5 text-[12.5px]">
        <span className="text-[#71717A]">
          {t.open_} <span className="ml-1 font-semibold tabular-nums text-[#18181B]">{brl(openSum)}</span>
        </span>
        <span className="text-[#71717A]">
          {t.idleCount} <span className={`ml-1 font-semibold tabular-nums ${idleCount ? "text-[#92400E]" : "text-[#18181B]"}`}>{idleCount}</span>
        </span>
        <span className="flex items-center gap-1.5 text-[#71717A]">
          {t.lost}
          {losses.length === 0 ? (
            <span className="text-[#A1A1AA]">· {t.noLosses}</span>
          ) : (
            losses.map((r) => (
              <span key={r.id} className="rounded-md bg-[#FEE2E2] px-1.5 py-0.5 text-[11px] font-semibold text-[#B91C1C]">
                {r.label[L]} · {lostLog[r.id]}
              </span>
            ))
          )}
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-5 gap-3 overflow-hidden p-4">
        {STAGES.map((s) => {
          const list = deals.filter((d) => d.stage === s.id);
          const sum = list.reduce((a, d) => a + d.value, 0);
          return (
            <div
              key={s.id}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(s.id);
              }}
              onDragLeave={() => setOver((o) => (o === s.id ? null : o))}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/plain") || dragId;
                if (id) moveTo(id, s.id);
                setDragId(null);
                setOver(null);
              }}
              data-stage={s.id}
              className={`flex min-h-0 flex-col rounded-xl p-2 transition-colors ${over === s.id ? "bg-[#FDF1D6]" : "bg-[#F1F0EB]"}`}
            >
              <div className="px-1.5 pb-2 pt-1">
                <p className="flex items-center gap-1.5 text-[12.5px] font-semibold">
                  {s.id === "ganho" && <Trophy className="h-3.5 w-3.5 text-[#15803D]" />}
                  {s.label[L]}
                  <span className="ml-auto rounded-full bg-white px-1.5 text-[11px] font-medium text-[#71717A]">{list.length}</span>
                </p>
                <p className="mt-0.5 text-[11.5px] tabular-nums text-[#71717A]">{brlShort(sum, L)}</p>
              </div>
              <div className="min-h-0 flex-1 space-y-2 overflow-y-auto">
                {list.length === 0 && (
                  <p className="rounded-lg border border-dashed border-[#D9D6CC] px-2 py-6 text-center text-[11.5px] text-[#A1A1AA]">{t.empty}</p>
                )}
                {list.map((d) => (
                  <div
                    key={d.id}
                    draggable
                    data-deal={d.id}
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", d.id);
                      setDragId(d.id);
                    }}
                    onDragEnd={() => setDragId(null)}
                    onClick={() => open(d.id)}
                    className={`cursor-grab rounded-lg bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-[#E7E5DF] hover:ring-[#E8A317] active:cursor-grabbing ${
                      dragId === d.id ? "opacity-40" : ""
                    }`}
                  >
                    <p className="truncate text-[13px] font-semibold">{d.company}</p>
                    <p className="text-[12px] tabular-nums text-[#52525B]">{brl(d.value)}</p>
                    {d.stage !== "ganho" && (
                      <>
                        <p className={`mt-1.5 line-clamp-2 text-[12px] leading-snug ${d.next ? "text-[#3F3F46]" : "font-semibold text-[#B91C1C]"}`}>
                          {d.next ? d.next.text[L] : t.noNext}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {d.next && <DueChip t={t} due={d.next.due} />}
                          <IdleChip t={t} idle={d.idle} />
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DealPanel({
  t,
  L,
  deal,
  askNext,
  close,
  saveNext,
  moveTo,
  logCall,
  sendWhats,
  askLost,
}: {
  t: T;
  L: Lang;
  deal: Deal;
  askNext: boolean;
  close: () => void;
  saveNext: (id: string, text: string, due: number) => void;
  moveTo: (id: string, s: Stage) => void;
  logCall: (id: string, o: CallOutcome) => void;
  sendWhats: (id: string, tpl: string) => void;
  askLost: () => void;
}) {
  const [editing, setEditing] = useState(askNext || !deal.next);
  const [text, setText] = useState(deal.next?.text[L] ?? "");
  const [due, setDue] = useState(deal.next?.due && deal.next.due > 0 ? deal.next.due : 1);
  const [calling, setCalling] = useState(false);
  const [tpl, setTpl] = useState(WHATS_TEMPLATES[0].id);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const template = WHATS_TEMPLATES.find((x) => x.id === tpl)!;
  const firstName = deal.contact.split(" ")[0];
  const icons: Record<EventKind, typeof Phone> = {
    call: Phone,
    whats: MessageCircle,
    meeting: Users,
    note: StickyNote,
    stage: KanbanSquare,
    created: Plus,
  };
  const won = deal.stage === "ganho";

  return (
    <div className="absolute inset-0 z-30 flex justify-end bg-black/20" onClick={close}>
      <aside
        className="flex h-full w-[440px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        aria-label={deal.company}
      >
        <div className="border-b border-[#E7E5DF] px-5 pb-4 pt-4">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[17px] font-semibold tracking-tight">{deal.company}</p>
              <p className="text-[12.5px] text-[#71717A]">
                {deal.contact} · {deal.role[L]}
              </p>
            </div>
            <button onClick={close} className="rounded-md p-1 text-[#A1A1AA] hover:bg-[#F4F4F1] hover:text-[#18181B]" aria-label={t.cancel}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-3 text-[12.5px]">
            <span className="text-[18px] font-semibold tabular-nums">{brl(deal.value)}</span>
            <IdleChip t={t} idle={deal.idle} />
            <span className="ml-auto text-[#A1A1AA]">
              {t.source}: {deal.source[L]}
            </span>
          </div>
          <div className="mt-3 flex gap-1" role="group" aria-label={t.stage}>
            {STAGES.map((s, i) => {
              const idx = STAGES.findIndex((x) => x.id === deal.stage);
              const on = i <= idx;
              return (
                <button
                  key={s.id}
                  onClick={() => moveTo(deal.id, s.id)}
                  title={s.label[L]}
                  aria-pressed={deal.stage === s.id}
                  className={`h-7 flex-1 truncate rounded-md px-1 text-[10.5px] font-semibold ${on ? "" : "bg-[#F1F0EB] text-[#A1A1AA] hover:text-[#52525B]"}`}
                  style={on ? { background: deal.stage === s.id ? INK : "#F4E3B5", color: deal.stage === s.id ? "#fff" : "#8A5A00" } : undefined}
                >
                  {s.label[L]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {!won && (
            <section className={`rounded-xl p-3.5 ring-1 ${askNext ? "bg-[#FFFBEB] ring-[#E8A317]" : "ring-[#E7E5DF]"}`}>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">{t.nextStep}</p>
              {askNext && <p className="mt-1 text-[12.5px] font-medium text-[#8A5A00]">{t.needNext(stageLabel(deal.stage, L))}</p>}
              {editing ? (
                <form
                  className="mt-2 space-y-2.5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (text.trim()) {
                      saveNext(deal.id, text.trim(), due);
                      setEditing(false);
                    }
                  }}
                >
                  <input
                    ref={inputRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={t.nextPh}
                    className="h-9 w-full rounded-lg bg-white px-3 text-[13px] ring-1 ring-[#E4E4E0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A317]"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {NEXT_SUGGESTIONS[deal.stage].map((s) => (
                      <button
                        type="button"
                        key={s.pt}
                        onClick={() => setText(s[L])}
                        className="rounded-full bg-[#F4F4F1] px-2.5 py-1 text-[11.5px] text-[#52525B] hover:bg-[#ECEAE3]"
                      >
                        {s[L]}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="mr-1 text-[12px] text-[#71717A]">{t.whenLabel}</span>
                    {t.dueOpts.map((o) => (
                      <button
                        type="button"
                        key={o.d}
                        onClick={() => setDue(o.d)}
                        aria-pressed={due === o.d}
                        className={`rounded-md px-2 py-1 text-[11.5px] font-medium ring-1 ${due === o.d ? "ring-[#E8A317]" : "ring-[#E4E4E0] text-[#52525B]"}`}
                        style={due === o.d ? { background: "#FDF1D6", color: "#8A5A00" } : undefined}
                      >
                        {o.l}
                      </button>
                    ))}
                    <button
                      type="submit"
                      disabled={!text.trim()}
                      className="ml-auto rounded-lg px-3 py-1.5 text-[12.5px] font-semibold text-white disabled:opacity-40"
                      style={{ background: INK }}
                    >
                      {t.save}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-1.5 flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-medium">{deal.next?.text[L]}</p>
                    {deal.next && (
                      <div className="mt-1">
                        <DueChip t={t} due={deal.next.due} />
                      </div>
                    )}
                  </div>
                  <button onClick={() => setEditing(true)} className="text-[12px] font-medium text-[#8A5A00] hover:underline">
                    {t.edit}
                  </button>
                </div>
              )}
            </section>
          )}

          {!won && (
            <section className="space-y-2.5">
              <div className="flex gap-2">
                <button
                  onClick={() => setCalling((c) => !c)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[13px] font-semibold text-white"
                  style={{ background: INK }}
                >
                  <Phone className="h-4 w-4" />
                  {t.call}
                </button>
                <button
                  onClick={askLost}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#B91C1C] ring-1 ring-[#FECACA] hover:bg-[#FEF2F2]"
                >
                  <XCircle className="h-4 w-4" />
                  {t.markLost}
                </button>
              </div>
              {calling && (
                <CallMenu
                  t={t}
                  onPick={(o) => {
                    logCall(deal.id, o);
                    setCalling(false);
                  }}
                  onClose={() => setCalling(false)}
                />
              )}

              <div className="rounded-xl bg-[#F0FDF4] p-3 ring-1 ring-[#BBF7D0]">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  {t.template}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {WHATS_TEMPLATES.map((w) => (
                    <button
                      key={w.id}
                      onClick={() => setTpl(w.id)}
                      aria-pressed={tpl === w.id}
                      className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium ${tpl === w.id ? "bg-[#15803D] text-white" : "bg-white text-[#166534] ring-1 ring-[#BBF7D0]"}`}
                    >
                      {w.label[L]}
                    </button>
                  ))}
                </div>
                <p className="mt-2.5 rounded-lg rounded-tl-sm bg-white px-3 py-2 text-[12.5px] leading-relaxed text-[#27272A] ring-1 ring-[#DCFCE7]">
                  {template.body[L].replace("{nome}", firstName)}
                </p>
                <button
                  onClick={() => sendWhats(deal.id, tpl)}
                  className="mt-2.5 w-full rounded-lg bg-[#15803D] py-2 text-[12.5px] font-semibold text-white hover:bg-[#166534]"
                >
                  {t.send}
                </button>
              </div>
            </section>
          )}

          <section>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">{t.timeline}</p>
            <ol className="space-y-0">
              {deal.timeline.map((ev, i) => {
                const Icon = icons[ev.kind];
                return (
                  <li key={i} className="relative flex gap-3 pb-3">
                    {i < deal.timeline.length - 1 && <span className="absolute left-[11px] top-6 h-full w-px bg-[#E7E5DF]" aria-hidden />}
                    <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F4F4F1]">
                      <Icon className="h-3 w-3 text-[#52525B]" />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-[12.5px]">{ev.text[L]}</p>
                      <p className="text-[11px] text-[#A1A1AA]">{t.ago(ev.ago)}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      </aside>
    </div>
  );
}

function Modal({ children, onClose, label }: { children: React.ReactNode; onClose: () => void; label: string }) {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/30" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={label} className="w-[420px] rounded-2xl bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

function LostModal({ t, L, deal, cancel, pick }: { t: T; L: Lang; deal: Deal; cancel: () => void; pick: (r: LossReason) => void }) {
  return (
    <Modal onClose={cancel} label={t.lostTitle}>
      <p className="text-[16px] font-semibold">{t.lostTitle}</p>
      <p className="mt-0.5 text-[12.5px] text-[#71717A]">
        {deal.company} · {brl(deal.value)}
      </p>
      <p className="mt-3 text-[12.5px] text-[#52525B]">{t.lostSub}</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {LOSS_REASONS.map((r) => (
          <button
            key={r.id}
            onClick={() => pick(r.id)}
            className="rounded-lg px-3 py-2.5 text-left text-[13px] font-medium ring-1 ring-[#E4E4E0] hover:bg-[#FEF2F2] hover:ring-[#FCA5A5]"
          >
            {r.label[L]}
          </button>
        ))}
      </div>
      <input
        placeholder={t.lostNotePh}
        className="mt-3 h-9 w-full rounded-lg bg-white px-3 text-[13px] text-[#18181B] ring-1 ring-[#E4E4E0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A317]"
      />
      <div className="mt-4 flex justify-end">
        <button onClick={cancel} className="rounded-lg px-3 py-1.5 text-[13px] text-[#52525B] hover:bg-[#F4F4F1]">
          {t.cancel}
        </button>
      </div>
    </Modal>
  );
}

function NewDealModal({
  t,
  L,
  cancel,
  create,
}: {
  t: T;
  L: Lang;
  cancel: () => void;
  create: (company: string, value: number, next: string, due: number) => void;
}) {
  const [company, setCompany] = useState("");
  const [value, setValue] = useState("");
  const [next, setNext] = useState("");
  const [due, setDue] = useState(0);
  const ok = company.trim() && Number(value) > 0 && next.trim();
  const field = "h-9 w-full rounded-lg bg-white px-3 text-[13px] text-[#18181B] ring-1 ring-[#E4E4E0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A317]";
  return (
    <Modal onClose={cancel} label={t.newTitle}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (ok) create(company.trim(), Number(value), next.trim(), due);
        }}
      >
        <p className="text-[16px] font-semibold">{t.newTitle}</p>
        <p className="mt-0.5 text-[12.5px] text-[#71717A]">{t.newSub}</p>
        <div className="mt-4 space-y-3">
          <label className="block text-[12px] font-medium text-[#52525B]">
            1. {t.company}
            <input autoFocus value={company} onChange={(e) => setCompany(e.target.value)} className={`mt-1 ${field}`} />
          </label>
          <label className="block text-[12px] font-medium text-[#52525B]">
            2. {t.value} (R$)
            <input inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))} className={`mt-1 ${field}`} />
          </label>
          <label className="block text-[12px] font-medium text-[#52525B]">
            3. {t.nextStep}
            <input value={next} onChange={(e) => setNext(e.target.value)} placeholder={NEXT_SUGGESTIONS.novo[0][L]} className={`mt-1 ${field}`} />
          </label>
          <div className="flex items-center gap-1.5">
            {t.dueOpts.map((o) => (
              <button
                type="button"
                key={o.d}
                onClick={() => setDue(o.d)}
                aria-pressed={due === o.d}
                className={`rounded-md px-2 py-1 text-[11.5px] font-medium ring-1 ${due === o.d ? "ring-[#E8A317]" : "ring-[#E4E4E0] text-[#52525B]"}`}
                style={due === o.d ? { background: "#FDF1D6", color: "#8A5A00" } : undefined}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={cancel} className="rounded-lg px-3 py-2 text-[13px] text-[#52525B] hover:bg-[#F4F4F1]">
            {t.cancel}
          </button>
          <button type="submit" disabled={!ok} className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-40" style={{ background: INK }}>
            <Check className="h-4 w-4" />
            {t.create}
          </button>
        </div>
      </form>
    </Modal>
  );
}
