"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BellRing,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Inbox,
  Lock,
  MessageSquareWarning,
  Package,
  RotateCcw,
  Scale,
  Send,
  Undo2,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ITEMS,
  LIMITS,
  PEOPLE,
  QUOTE,
  REASONS,
  SUPPLIERS,
  brl,
  ipiValue,
  itemsSubtotal,
  totalCost,
  type Supplier,
} from "./supplyData";

const GREEN = "#16845A";
const GREEN_BG = "#E7F5EE";
const GREEN_TX = "#0F6B47";
const BLUE_BG = "#E6EEFF";
const BLUE_TX = "#2251C9";
const INK = "#17201C";

type Lang = "pt" | "en";
type Role = "comprador" | "gerente" | "diretoria";
type View = "cotacao" | "aprovacao" | "ordem";
type Status = "aberta" | "enviada" | "devolvida" | "aprovada";
type CompareBy = "total" | "itens";
type Approver = "gerente" | "diretoria";

interface HistoryEntry {
  when: string;
  who: string;
  text: string;
  tone?: "ok" | "warn";
}

const UI = {
  pt: {
    roles: { comprador: "Comprador", gerente: "Gerente", diretoria: "Diretoria" } as Record<Role, string>,
    roleFull: { comprador: "Comprador", gerente: "Gerente de compras", diretoria: "Diretora financeira" } as Record<Role, string>,
    viewAs: "Ver como",
    reset: "Recomeçar",
    scrollHint: "O protótipo é de desktop. Arraste para o lado para ver a tela inteira.",
    views: { cotacao: "Cotações", aprovacao: "Aprovações", ordem: "Ordens" } as Record<View, string>,
    steps: ["Requisição", "Cotação", "Escolha", "Aprovação", "Ordem"],
    compareBy: "Comparar por",
    compare: { total: "Custo total", itens: "Preço dos itens" } as Record<CompareBy, string>,
    received: (n: number, t: number) => `${n} de ${t} propostas recebidas`,
    item: "Item",
    qty: "Qtd.",
    subtotal: "Subtotal dos itens",
    ipi: "IPI (5%)",
    freight: "Frete",
    cif: "Grátis (CIF)",
    total: "Custo total",
    lead: "Prazo de entrega",
    days: (d: number) => `${d} dias`,
    payment: "Pagamento",
    badgeTotal: "Menor custo total",
    badgeItems: "Menor preço de itens",
    rank: (n: number) => `${n}º`,
    pending: "Aguardando proposta",
    remind: "Lembrar fornecedor",
    reminded: "Lembrete enviado",
    choose: "Escolher",
    chosen: "Escolhido",
    onlyBuyer: "Só o comprador escolhe o fornecedor.",
    lockedSent: "Cotação em aprovação. Para mudar, a gerência precisa devolver.",
    pickOne: "Escolha um fornecedor para continuar.",
    chosenLine: (name: string) => `Escolhido: ${name}`,
    lowest: "menor custo total",
    more: (v: string) => `${v} acima do menor custo`,
    reason: "Motivo",
    send: "Enviar para aprovação",
    resend: "Reenviar para aprovação",
    sentWait: (who: string) => `Em aprovação · aguardando ${who}`,
    approvedDone: "Aprovada · ordem de compra emitida",
    returned: "Devolvido pela gerência",
    returnedFix: "Ajuste a escolha ou o motivo e reenvie.",
    // justify
    justifyTitle: "Por que este fornecedor?",
    justifyBody: (name: string, diff: string) => `${name} custa ${diff} a mais que o menor custo total. O motivo vai junto com o pedido até a ordem de compra.`,
    justifyPh: "Detalhe, se quiser (opcional)",
    cancel: "Cancelar",
    confirm: "Confirmar escolha",
    // approval
    approvalsEmpty: "Nenhuma aprovação pendente",
    approvalsEmptySub: "Quando o comprador enviar a cotação, o resumo aparece aqui.",
    goQuotes: "Ir para cotações",
    summary: "Resumo para aprovação",
    amount: "Valor da compra",
    supplier: "Fornecedor",
    saving: "Contra a média das propostas",
    savingVal: (v: string, up: boolean) => (up ? `${v} acima` : `${v} de economia`),
    reasonNone: "Menor custo total. Não precisa de justificativa.",
    others: "Outras propostas",
    chain: "Alçadas desta compra",
    chainRule: (v: string) => `Acima de ${v}: gerência e diretoria, nesta ordem.`,
    sentBy: "Enviou",
    approved: "Aprovou",
    waiting: "Aguardando",
    next: "Depois",
    approve: "Aprovar",
    sendBack: "Devolver",
    whyBuyer: (v: string) => `Compras acima de ${v} precisam da gerência. Você enviou este pedido.`,
    whyDirWait: "A gerência aprova primeiro. Depois é a sua vez.",
    whyMgrDone: (v: string) => `Você já aprovou. Valor acima de ${v}: agora é a vez da diretoria.`,
    whyNotSent: "Nada para aprovar: a cotação ainda não foi enviada.",
    whyDone: "Compra aprovada. Ordem de compra emitida.",
    whyReturned: "Pedido devolvido ao comprador. Aguardando reenvio.",
    seeTable: "Ver mapa completo",
    // return
    backTitle: "Devolver ao comprador",
    backBody: "Diga o que falta. O comentário aparece no topo da cotação.",
    backPh: "Ex.: negociar o frete com a Embalagens Paraná antes de fechar.",
    backChips: ["Negociar o frete", "Confirmar prazo por escrito", "Incluir a 4ª proposta"],
    backConfirm: "Devolver",
    // order
    ordersEmpty: "Nenhuma ordem ainda",
    ordersEmptySub: "A ordem de compra nasce quando a última alçada aprova.",
    order: "Ordem de compra",
    sentToSupplier: "Enviada ao fornecedor",
    delivery: "Entrega prevista",
    why: "Motivo da escolha",
    history: "Histórico",
    unitPrice: "Preço un.",
    lineTotal: "Total",
    // toasts
    tChosen: (n: string) => `${n} escolhido`,
    tSent: (who: string) => `Enviado para ${who}`,
    tApproved: (who: string) => `Aprovado. Próxima alçada: ${who}`,
    tFinal: "Aprovado. Ordem de compra emitida",
    tBack: "Devolvido ao comprador",
    tRemind: "Lembrete enviado ao Grupo Atlas",
    // history
    hOpen: "Abriu a cotação com 4 fornecedores",
    hReceived: "3 propostas recebidas; Grupo Atlas sem resposta",
    hRemind: "Lembrou o Grupo Atlas do prazo",
    hSent: (n: string, v: string) => `Enviou para aprovação: ${n}, ${v}`,
    hApproved: "Aprovou",
    hBack: (c: string) => `Devolveu: "${c}"`,
    hOrder: (n: string) => `Ordem ${n} emitida e enviada ao fornecedor`,
    now: "agora",
    monday: "seg, 09:10",
    tuesday: "ter, 16:40",
  },
  en: {
    roles: { comprador: "Buyer", gerente: "Manager", diretoria: "CFO" } as Record<Role, string>,
    roleFull: { comprador: "Buyer", gerente: "Purchasing manager", diretoria: "CFO" } as Record<Role, string>,
    viewAs: "View as",
    reset: "Start over",
    scrollHint: "This is a desktop prototype. Swipe sideways to see the whole screen.",
    views: { cotacao: "Quotes", aprovacao: "Approvals", ordem: "Orders" } as Record<View, string>,
    steps: ["Request", "Quote", "Choice", "Approval", "Order"],
    compareBy: "Compare by",
    compare: { total: "Total cost", itens: "Item price" } as Record<CompareBy, string>,
    received: (n: number, t: number) => `${n} of ${t} proposals received`,
    item: "Item",
    qty: "Qty",
    subtotal: "Items subtotal",
    ipi: "IPI tax (5%)",
    freight: "Freight",
    cif: "Free (CIF)",
    total: "Total cost",
    lead: "Lead time",
    days: (d: number) => `${d} days`,
    payment: "Payment",
    badgeTotal: "Lowest total cost",
    badgeItems: "Lowest item price",
    rank: (n: number) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`),
    pending: "Awaiting proposal",
    remind: "Remind supplier",
    reminded: "Reminder sent",
    choose: "Choose",
    chosen: "Chosen",
    onlyBuyer: "Only the buyer chooses the supplier.",
    lockedSent: "Quote under approval. To change it, the manager has to send it back.",
    pickOne: "Choose a supplier to continue.",
    chosenLine: (name: string) => `Chosen: ${name}`,
    lowest: "lowest total cost",
    more: (v: string) => `${v} above the lowest cost`,
    reason: "Reason",
    send: "Send for approval",
    resend: "Resend for approval",
    sentWait: (who: string) => `Under approval · waiting for ${who}`,
    approvedDone: "Approved · purchase order issued",
    returned: "Sent back by the manager",
    returnedFix: "Adjust the choice or the reason and resend.",
    justifyTitle: "Why this supplier?",
    justifyBody: (name: string, diff: string) => `${name} costs ${diff} more than the lowest total. The reason travels with the order all the way to the purchase order.`,
    justifyPh: "Add detail if you want (optional)",
    cancel: "Cancel",
    confirm: "Confirm choice",
    approvalsEmpty: "No pending approvals",
    approvalsEmptySub: "When the buyer sends the quote, the summary shows up here.",
    goQuotes: "Go to quotes",
    summary: "Approval summary",
    amount: "Purchase amount",
    supplier: "Supplier",
    saving: "Against the proposal average",
    savingVal: (v: string, up: boolean) => (up ? `${v} above` : `${v} saved`),
    reasonNone: "Lowest total cost. No justification needed.",
    others: "Other proposals",
    chain: "Approval limits for this purchase",
    chainRule: (v: string) => `Above ${v}: manager, then CFO, in that order.`,
    sentBy: "Sent",
    approved: "Approved",
    waiting: "Waiting",
    next: "Next",
    approve: "Approve",
    sendBack: "Send back",
    whyBuyer: (v: string) => `Purchases above ${v} need the manager. You sent this order.`,
    whyDirWait: "The manager approves first. Then it's your turn.",
    whyMgrDone: (v: string) => `You've approved. Amount above ${v}: now it's the CFO's turn.`,
    whyNotSent: "Nothing to approve: the quote hasn't been sent yet.",
    whyDone: "Purchase approved. Purchase order issued.",
    whyReturned: "Sent back to the buyer. Waiting for resubmission.",
    seeTable: "See the full map",
    backTitle: "Send back to the buyer",
    backBody: "Say what's missing. The comment shows at the top of the quote.",
    backPh: "E.g. negotiate freight with Embalagens Paraná before closing.",
    backChips: ["Negotiate freight", "Confirm lead time in writing", "Include the 4th proposal"],
    backConfirm: "Send back",
    ordersEmpty: "No orders yet",
    ordersEmptySub: "The purchase order is created when the last approver signs off.",
    order: "Purchase order",
    sentToSupplier: "Sent to supplier",
    delivery: "Expected delivery",
    why: "Reason for the choice",
    history: "History",
    unitPrice: "Unit price",
    lineTotal: "Total",
    tChosen: (n: string) => `${n} chosen`,
    tSent: (who: string) => `Sent to ${who}`,
    tApproved: (who: string) => `Approved. Next approver: ${who}`,
    tFinal: "Approved. Purchase order issued",
    tBack: "Sent back to the buyer",
    tRemind: "Reminder sent to Grupo Atlas",
    hOpen: "Opened the quote with 4 suppliers",
    hReceived: "3 proposals received; Grupo Atlas hasn't replied",
    hRemind: "Reminded Grupo Atlas of the deadline",
    hSent: (n: string, v: string) => `Sent for approval: ${n}, ${v}`,
    hApproved: "Approved",
    hBack: (c: string) => `Sent back: "${c}"`,
    hOrder: (n: string) => `Order ${n} issued and sent to the supplier`,
    now: "now",
    monday: "Mon, 9:10",
    tuesday: "Tue, 4:40",
  },
};
type T = (typeof UI)["pt"];

const NOTES: Record<Lang, Record<View, string[]>> = {
  pt: {
    cotacao: [
      "Troque Custo total por Preço dos itens: o 1º lugar muda de fornecedor. Frete e IPI viram o jogo.",
      "O verde marca o melhor preço de cada item, mesmo quando ele está num fornecedor que não vence no total.",
      "Escolher fora do menor custo pede um motivo em um clique. Ele segue com o pedido.",
    ],
    aprovacao: [
      "Quem aprova vê valor, economia, motivo e as outras propostas em um cartão, sem abrir a planilha.",
      "A alçada vem do valor: acima de R$ 50 mil, gerência e diretoria, nesta ordem.",
      "Botão desabilitado sempre diz quem pode aprovar e por quê.",
    ],
    ordem: [
      "A ordem carrega o motivo da escolha, para quem audita depois.",
      "O histórico junta cotação, aprovações e devoluções numa linha do tempo só.",
      "Entrega prevista sai do prazo da proposta escolhida.",
    ],
  },
  en: {
    cotacao: [
      "Switch Total cost to Item price: first place moves to another supplier. Freight and IPI flip the ranking.",
      "Green marks the best price per item, even when it's on a supplier that doesn't win on total.",
      "Choosing outside the lowest cost asks for a reason in one click. It travels with the order.",
    ],
    aprovacao: [
      "Approvers see amount, savings, reason and the other proposals on one card, without opening the sheet.",
      "The limit comes from the amount: above R$ 50k, manager then CFO, in order.",
      "A disabled button always says who can approve and why.",
    ],
    ordem: [
      "The order carries the reason for the choice, for whoever audits it later.",
      "The history puts quote, approvals and send-backs on a single timeline.",
      "Expected delivery comes from the chosen proposal's lead time.",
    ],
  },
};

const ORDER_CODE = "OC-8812";
const QUOTED = SUPPLIERS.filter((s) => s.prices);
const LOWEST_TOTAL = QUOTED.reduce((a, b) => (totalCost(a) <= totalCost(b) ? a : b));
const LOWEST_ITEMS = QUOTED.reduce((a, b) => (itemsSubtotal(a) <= itemsSubtotal(b) ? a : b));
const AVG_TOTAL = QUOTED.reduce((a, s) => a + totalCost(s), 0) / QUOTED.length;
const BEST_PER_ITEM: Record<string, string> = Object.fromEntries(
  ITEMS.map((it) => [it.id, QUOTED.reduce((a, b) => (a.prices![it.id] <= b.prices![it.id] ? a : b)).id]),
);

const requiredApprovers = (amount: number): Approver[] =>
  amount > LIMITS.manager ? ["gerente", "diretoria"] : amount > LIMITS.buyer ? ["gerente"] : [];

export default function SupplyWorkspace() {
  const { locale } = useLanguage();
  const L = locale as Lang;
  const t = UI[L];

  const [role, setRole] = useState<Role>("comprador");
  const [view, setView] = useState<View>("cotacao");
  const [compareBy, setCompareBy] = useState<CompareBy>("total");
  const [status, setStatus] = useState<Status>("aberta");
  const [chosen, setChosen] = useState<string | null>(null);
  const [reasons, setReasons] = useState<string[]>([]);
  const [reasonText, setReasonText] = useState("");
  const [justifyFor, setJustifyFor] = useState<string | null>(null);
  const [approvals, setApprovals] = useState<Approver[]>([]);
  const [backComment, setBackComment] = useState<string | null>(null);
  const [backOpen, setBackOpen] = useState(false);
  const [reminded, setReminded] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  const baseHistory: HistoryEntry[] = [
    { when: t.monday, who: PEOPLE.comprador, text: t.hOpen },
    { when: t.tuesday, who: "SupplyHub", text: t.hReceived },
  ];
  const fullHistory = [...baseHistory, ...history];
  const log = (who: string, text: string, tone?: HistoryEntry["tone"]) =>
    setHistory((h) => [...h, { when: t.now, who, text, tone }]);

  const chosenSup = SUPPLIERS.find((s) => s.id === chosen) ?? null;
  const amount = chosenSup ? totalCost(chosenSup) : 0;
  const required = requiredApprovers(amount);
  const nextApprover = required.find((r) => !approvals.includes(r)) ?? null;
  const isLowest = chosen === LOWEST_TOTAL.id;
  const reasonLabels = reasons.map((id) => REASONS.find((r) => r.id === id)!.label[L]);
  const reasonSummary = [...reasonLabels, reasonText.trim()].filter(Boolean).join(" · ");
  const canEditQuote = role === "comprador" && (status === "aberta" || status === "devolvida");

  const ranking = useMemo(() => {
    const metric = compareBy === "total" ? totalCost : itemsSubtotal;
    const sorted = [...QUOTED].sort((a, b) => metric(a) - metric(b));
    return Object.fromEntries(sorted.map((s, i) => [s.id, i + 1])) as Record<string, number>;
  }, [compareBy]);

  const pendingForRole =
    status === "enviada" && nextApprover === role ? 1 : 0;

  function reset() {
    setRole("comprador");
    setView("cotacao");
    setCompareBy("total");
    setStatus("aberta");
    setChosen(null);
    setReasons([]);
    setReasonText("");
    setJustifyFor(null);
    setApprovals([]);
    setBackComment(null);
    setBackOpen(false);
    setReminded(false);
    setHistory([]);
    setToast(null);
  }

  function pick(id: string) {
    if (!canEditQuote) return;
    const sup = SUPPLIERS.find((s) => s.id === id)!;
    if (id === LOWEST_TOTAL.id) {
      setChosen(id);
      setReasons([]);
      setReasonText("");
      setToast(t.tChosen(sup.name));
    } else {
      setJustifyFor(id);
    }
  }

  function confirmJustify(ids: string[], text: string) {
    if (!justifyFor) return;
    const sup = SUPPLIERS.find((s) => s.id === justifyFor)!;
    setChosen(justifyFor);
    setReasons(ids);
    setReasonText(text);
    setJustifyFor(null);
    setToast(t.tChosen(sup.name));
  }

  function send() {
    if (!chosenSup) return;
    setStatus("enviada");
    setApprovals([]);
    setBackComment(null);
    const first = required[0];
    log(PEOPLE.comprador, t.hSent(chosenSup.name, brl(amount)));
    setToast(t.tSent(first ? PEOPLE[first] : "—"));
  }

  function approve() {
    if (status !== "enviada" || nextApprover !== role) return;
    const next = [...approvals, role as Approver];
    setApprovals(next);
    log(PEOPLE[role], t.hApproved, "ok");
    const after = required.find((r) => !next.includes(r));
    if (after) {
      setToast(t.tApproved(PEOPLE[after]));
    } else {
      setStatus("aprovada");
      log("SupplyHub", t.hOrder(ORDER_CODE), "ok");
      setToast(t.tFinal);
    }
  }

  function sendBack(comment: string) {
    setStatus("devolvida");
    setApprovals([]);
    setBackComment(comment);
    setBackOpen(false);
    log(PEOPLE[role], t.hBack(comment), "warn");
    setToast(t.tBack);
  }

  function remind() {
    setReminded(true);
    log(PEOPLE.comprador, t.hRemind);
    setToast(t.tRemind);
  }

  // why the approve button is blocked, if it is
  const blockedWhy: string | null =
    status === "aberta"
      ? t.whyNotSent
      : status === "aprovada"
        ? t.whyDone
        : status === "devolvida"
          ? t.whyReturned
          : role === "comprador"
            ? t.whyBuyer(brl(LIMITS.buyer).replace(",00", ""))
            : nextApprover === role
              ? null
              : role === "diretoria"
                ? t.whyDirWait
                : t.whyMgrDone(brl(LIMITS.manager).replace(",00", ""));

  const step = status === "aprovada" ? 4 : status === "enviada" ? 3 : chosen ? 2 : 1;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-[#8C9C95]">{t.viewAs}</span>
        <div role="tablist" aria-label={t.viewAs} className="flex rounded-full bg-[#121A17] p-1 ring-1 ring-[#24302B]">
          {(["comprador", "gerente", "diretoria"] as Role[]).map((r) => (
            <button
              key={r}
              role="tab"
              aria-selected={role === r}
              onClick={() => {
                setRole(r);
                if (r !== "comprador" && status === "enviada") setView("aprovacao");
              }}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                role === r ? "bg-[#F2F5F3] text-[#0B100E]" : "text-[#BCC8C2] hover:text-white"
              }`}
            >
              {t.roles[r]}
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
        <div className="relative flex min-w-[1080px] overflow-hidden bg-[#F6F7F6] text-[#17201C]" style={{ height: 744 }}>
          {/* sidebar */}
          <nav className="flex w-[188px] shrink-0 flex-col gap-1 border-r border-[#E3E7E4] bg-white p-3">
            <div className="mb-4 flex items-center gap-2 px-2 pt-1">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[13px] font-bold text-white" style={{ background: GREEN }}>
                S
              </span>
              <span className="text-[15px] font-semibold tracking-tight">SupplyHub</span>
            </div>
            {(
              [
                ["cotacao", Scale, role === "comprador" && (status === "aberta" || status === "devolvida") ? 1 : 0],
                ["aprovacao", Inbox, pendingForRole],
                ["ordem", Package, status === "aprovada" ? 1 : 0],
              ] as const
            ).map(([v, Icon, n]) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] ${
                  view === v ? "bg-[#EEF4F0] font-semibold" : "text-[#4B5852] hover:bg-[#F4F6F5]"
                }`}
              >
                <Icon className="h-4 w-4" style={view === v ? { color: GREEN } : undefined} />
                {t.views[v]}
                {n > 0 && (
                  <span className="ml-auto rounded-full px-1.5 text-[11px] font-semibold text-white tabular-nums" style={{ background: GREEN }}>
                    {n}
                  </span>
                )}
              </button>
            ))}
            <div className="mt-auto rounded-xl bg-[#F4F6F5] p-3 text-[12px] text-[#4B5852]">
              <p className="font-semibold text-[#17201C]">{PEOPLE[role]}</p>
              <p className="mt-0.5">{t.roleFull[role]}</p>
            </div>
          </nav>

          {/* main */}
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex h-14 shrink-0 items-center gap-3 border-b border-[#E3E7E4] bg-white px-5">
              <span className="rounded-md bg-[#F1F3F2] px-2 py-0.5 font-mono text-[12px] text-[#4B5852]">{QUOTE.code}</span>
              <span className="text-[14px] font-semibold">{QUOTE.title[L]}</span>
              <span className="text-[12.5px] text-[#6B7872]">· {QUOTE.site}</span>
              <ol className="ml-auto flex items-center gap-1.5" aria-label={L === "en" ? "Purchase stages" : "Etapas da compra"}>
                {t.steps.map((s, i) => {
                  const done = i < step;
                  const current = i === step;
                  return (
                    <li key={s} className="flex items-center gap-1.5">
                      <span
                        aria-current={current ? "step" : undefined}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] ${
                          current ? "font-semibold text-white" : done ? "text-[#0F6B47]" : "text-[#8A958F]"
                        }`}
                        style={current ? { background: GREEN } : done ? { background: GREEN_BG } : undefined}
                      >
                        {done && <Check className="h-3 w-3" />}
                        {s}
                      </span>
                      {i < t.steps.length - 1 && <span className="h-px w-3 bg-[#D5DBD8]" />}
                    </li>
                  );
                })}
              </ol>
            </header>

            <div className="relative min-h-0 flex-1">
              {view === "cotacao" && (
                <QuoteView
                  t={t}
                  L={L}
                  compareBy={compareBy}
                  setCompareBy={setCompareBy}
                  ranking={ranking}
                  chosen={chosen}
                  canEdit={canEditQuote}
                  role={role}
                  status={status}
                  pick={pick}
                  reminded={reminded}
                  remind={remind}
                  backComment={backComment}
                  isLowest={isLowest}
                  amount={amount}
                  reasonSummary={reasonSummary}
                  nextApprover={nextApprover}
                  send={send}
                />
              )}
              {view === "aprovacao" && (
                <ApprovalView
                  t={t}
                  L={L}
                  status={status}
                  sup={chosenSup}
                  amount={amount}
                  isLowest={isLowest}
                  reasonSummary={reasonSummary}
                  required={required}
                  approvals={approvals}
                  nextApprover={nextApprover}
                  blockedWhy={blockedWhy}
                  approve={approve}
                  openBack={() => setBackOpen(true)}
                  goQuotes={() => setView("cotacao")}
                />
              )}
              {view === "ordem" && (
                <OrderView t={t} L={L} status={status} sup={chosenSup} amount={amount} isLowest={isLowest} reasonSummary={reasonSummary} history={fullHistory} />
              )}
            </div>
          </div>

          {justifyFor && (
            <JustifyModal
              t={t}
              L={L}
              sup={SUPPLIERS.find((s) => s.id === justifyFor)!}
              initial={chosen === justifyFor ? { ids: reasons, text: reasonText } : { ids: [], text: "" }}
              cancel={() => setJustifyFor(null)}
              confirm={confirmJustify}
            />
          )}
          {backOpen && <BackModal t={t} cancel={() => setBackOpen(false)} confirm={sendBack} />}

          {toast && (
            <div role="status" className="pointer-events-none absolute bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-sm font-medium text-white shadow-lg" style={{ background: INK }}>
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
              <span className="font-mono text-xs tabular-nums text-[#4CC38A]">0{i + 1}</span>
              {n}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Quote map                                                           */
/* ------------------------------------------------------------------ */

function QuoteView(p: {
  t: T;
  L: Lang;
  compareBy: CompareBy;
  setCompareBy: (c: CompareBy) => void;
  ranking: Record<string, number>;
  chosen: string | null;
  canEdit: boolean;
  role: Role;
  status: Status;
  pick: (id: string) => void;
  reminded: boolean;
  remind: () => void;
  backComment: string | null;
  isLowest: boolean;
  amount: number;
  reasonSummary: string;
  nextApprover: Approver | null;
  send: () => void;
}) {
  const { t, L, compareBy, ranking, chosen } = p;
  const chosenSup = SUPPLIERS.find((s) => s.id === chosen);
  const lockedMsg = p.role !== "comprador" ? t.onlyBuyer : p.status === "enviada" || p.status === "aprovada" ? t.lockedSent : null;
  const canSend = p.canEdit && !!chosen;

  const colCls = (s: Supplier) =>
    `${s.id === chosen ? "bg-[#F1FAF5]" : ""} ${s.prices ? "" : "bg-[#FAFAF9]"}`;

  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-4">
        {p.status === "devolvida" && p.backComment && (
          <div className="mb-3 flex items-start gap-3 rounded-xl border border-[#F3D9A4] bg-[#FFF8E8] px-4 py-3 text-[13px]">
            <MessageSquareWarning className="mt-0.5 h-4 w-4 shrink-0 text-[#A86A00]" />
            <div>
              <p className="font-semibold text-[#7A4D00]">
                {t.returned} · {PEOPLE.gerente}
              </p>
              <p className="mt-0.5 text-[#5C4200]">&ldquo;{p.backComment}&rdquo;</p>
              <p className="mt-1 text-[12px] text-[#8A6A2A]">{t.returnedFix}</p>
            </div>
          </div>
        )}

        <div className="mb-3 flex items-center gap-3">
          <span className="text-[12.5px] text-[#6B7872]">{t.compareBy}</span>
          <div role="radiogroup" aria-label={t.compareBy} className="flex rounded-lg bg-[#E9EDEB] p-0.5">
            {(["total", "itens"] as CompareBy[]).map((c) => (
              <button
                key={c}
                role="radio"
                aria-checked={compareBy === c}
                onClick={() => p.setCompareBy(c)}
                className={`rounded-md px-3 py-1 text-[12.5px] font-medium ${compareBy === c ? "bg-white text-[#17201C] shadow-sm" : "text-[#5B6862]"}`}
              >
                {t.compare[c]}
              </button>
            ))}
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] text-[#6B7872]">
            <Clock className="h-3.5 w-3.5" />
            {t.received(QUOTED.length, SUPPLIERS.length)} · {QUOTE.deadline[L]}
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#E3E7E4] bg-white">
          <table className="w-full table-fixed border-collapse text-[13px]">
            <colgroup>
              <col style={{ width: 232 }} />
              {SUPPLIERS.map((s) => (
                <col key={s.id} />
              ))}
            </colgroup>
            <thead>
              <tr className="align-top">
                <th scope="col" className="border-b border-[#E3E7E4] px-4 py-3 text-left text-[11.5px] font-semibold uppercase tracking-wide text-[#6B7872]">
                  {t.item}
                </th>
                {SUPPLIERS.map((s) => {
                  const rank = ranking[s.id];
                  return (
                    <th
                      key={s.id}
                      scope="col"
                      data-supplier={s.id}
                      className={`border-b border-l border-[#E3E7E4] px-3 py-3 text-left font-normal ${colCls(s)}`}
                    >
                      <div className="flex items-start gap-2">
                        {rank && (
                          <span
                            className={`mt-0.5 rounded px-1 text-[11px] font-bold tabular-nums ${rank === 1 ? "text-white" : "bg-[#EEF1EF] text-[#5B6862]"}`}
                            style={rank === 1 ? { background: GREEN } : undefined}
                          >
                            {t.rank(rank)}
                          </span>
                        )}
                        <span className="text-[13px] font-semibold leading-snug text-[#17201C]">{s.name}</span>
                      </div>
                      <div className="mt-1.5 flex min-h-[20px] flex-wrap gap-1">
                        {s.id === LOWEST_TOTAL.id && (
                          <span className="rounded px-1.5 py-0.5 text-[10.5px] font-semibold" style={{ background: GREEN_BG, color: GREEN_TX }}>
                            {t.badgeTotal}
                          </span>
                        )}
                        {s.id === LOWEST_ITEMS.id && (
                          <span className="rounded px-1.5 py-0.5 text-[10.5px] font-semibold" style={{ background: BLUE_BG, color: BLUE_TX }}>
                            {t.badgeItems}
                          </span>
                        )}
                        {!s.prices && (
                          <span className="rounded bg-[#FFF3D6] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#8A5A00]">{t.pending}</span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {ITEMS.map((it) => (
                <tr key={it.id}>
                  <th scope="row" className="border-b border-[#EEF1EF] px-4 py-2.5 text-left font-normal">
                    <span className="block font-medium text-[#17201C]">{it.name[L]}</span>
                    <span className="text-[12px] text-[#6B7872]">
                      {it.qty.toLocaleString("pt-BR")} {it.unit[L]}
                    </span>
                  </th>
                  {SUPPLIERS.map((s, si) => {
                    if (!s.prices) {
                      return si === SUPPLIERS.length - 1 && it.id === ITEMS[0].id ? (
                        <td key={s.id} rowSpan={ITEMS.length + 5} className="border-l border-[#E3E7E4] bg-[#FAFAF9] px-3 py-3 align-top">
                          <p className="text-[12.5px] leading-relaxed text-[#5B6862]">
                            {L === "en" ? "No reply yet. The quote closes " : "Sem resposta. A cotação fecha "}
                            <strong className="font-semibold text-[#8A5A00]">{QUOTE.deadline[L].replace(/^prazo |^due /, "")}</strong>.
                          </p>
                          <button
                            onClick={p.remind}
                            disabled={p.reminded || !p.canEdit}
                            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#D5DBD8] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#17201C] hover:bg-[#F4F6F5] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {p.reminded ? <Check className="h-3.5 w-3.5" style={{ color: GREEN }} /> : <BellRing className="h-3.5 w-3.5" />}
                            {p.reminded ? t.reminded : t.remind}
                          </button>
                        </td>
                      ) : null;
                    }
                    const price = s.prices[it.id];
                    const best = BEST_PER_ITEM[it.id] === s.id;
                    return (
                      <td
                        key={s.id}
                        className={`border-b border-l border-[#EEF1EF] px-3 py-2.5 tabular-nums ${s.id === chosen ? "bg-[#F1FAF5]" : ""}`}
                      >
                        <span
                          className={`inline-block rounded px-1.5 py-0.5 font-medium ${best ? "" : "text-[#17201C]"}`}
                          style={best ? { background: GREEN_BG, color: GREEN_TX } : undefined}
                          aria-label={best ? `${brl(price)} (${L === "en" ? "best price" : "melhor preço"})` : undefined}
                        >
                          {brl(price)}
                        </span>
                        <span className="mt-0.5 block text-[11.5px] text-[#8A958F]">{brl(price * it.qty)}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}

              <CostRow label={t.subtotal} chosen={chosen} emphasize={compareBy === "itens"} render={(s) => brl(itemsSubtotal(s))} />
              <CostRow label={t.ipi} chosen={chosen} render={(s) => brl(ipiValue(s))} />
              <CostRow label={t.freight} chosen={chosen} render={(s) => (s.freight === 0 ? t.cif : brl(s.freight))} />
              <tr className="bg-[#FAFBFA]">
                <th scope="row" className={`border-y border-[#E3E7E4] px-4 py-3 text-left text-[13px] ${compareBy === "total" ? "font-bold" : "font-semibold text-[#4B5852]"}`}>
                  {t.total}
                </th>
                {QUOTED.map((s) => (
                  <td
                    key={s.id}
                    data-total={s.id}
                    className={`border-y border-l border-[#E3E7E4] px-3 py-3 tabular-nums ${s.id === chosen ? "bg-[#E9F6EF]" : ""} ${
                      compareBy === "total" ? "text-[15px] font-bold" : "text-[13.5px] font-semibold text-[#4B5852]"
                    }`}
                    style={compareBy === "total" && s.id === LOWEST_TOTAL.id ? { color: GREEN_TX } : undefined}
                  >
                    {brl(totalCost(s))}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="border-b border-[#EEF1EF] px-4 py-2 text-left text-[12.5px] font-normal text-[#5B6862]">
                  {t.lead} · {t.payment}
                </th>
                {QUOTED.map((s) => (
                  <td key={s.id} className={`border-b border-l border-[#EEF1EF] px-3 py-2 text-[12.5px] text-[#4B5852] ${s.id === chosen ? "bg-[#F1FAF5]" : ""}`}>
                    {t.days(s.leadDays)}
                    <span className="block text-[#8A958F]">{s.payment[L]}</span>
                  </td>
                ))}
                {/* Atlas cell is covered by the rowSpan above */}
              </tr>
              <tr>
                <td className="px-4 py-3" />
                {SUPPLIERS.map((s) =>
                  s.prices ? (
                    <td key={s.id} className={`border-l border-[#EEF1EF] px-3 py-3 ${s.id === chosen ? "bg-[#F1FAF5]" : ""}`}>
                      <button
                        onClick={() => p.pick(s.id)}
                        disabled={!p.canEdit}
                        title={lockedMsg ?? undefined}
                        aria-pressed={s.id === chosen}
                        className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[12.5px] font-semibold disabled:cursor-not-allowed ${
                          s.id === chosen
                            ? "text-white"
                            : "border border-[#CCD5D0] bg-white text-[#17201C] hover:border-[#16845A] disabled:opacity-50 disabled:hover:border-[#CCD5D0]"
                        }`}
                        style={s.id === chosen ? { background: GREEN } : undefined}
                      >
                        {s.id === chosen && <Check className="h-3.5 w-3.5" />}
                        {s.id === chosen ? t.chosen : t.choose}
                      </button>
                    </td>
                  ) : (
                    <td key={s.id} className="border-l border-[#E3E7E4] bg-[#FAFAF9]" />
                  ),
                )}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* decision bar */}
      <div className="flex min-h-[64px] shrink-0 items-center gap-4 border-t border-[#E3E7E4] bg-white px-5 py-3">
        <div className="min-w-0 flex-1 text-[13px]">
          {chosenSup ? (
            <>
              <p className="font-semibold">
                {t.chosenLine(chosenSup.name)} · <span className="tabular-nums">{brl(p.amount)}</span>
              </p>
              <p className="truncate text-[12px] text-[#5B6862]">
                {p.isLowest ? (
                  <span style={{ color: GREEN_TX }}>{t.lowest}</span>
                ) : (
                  <>
                    <span className="font-medium text-[#A86A00]">{t.more(brl(p.amount - totalCost(LOWEST_TOTAL)))}</span>
                    {p.reasonSummary && (
                      <>
                        {" · "}
                        {t.reason}: {p.reasonSummary}
                      </>
                    )}
                  </>
                )}
              </p>
            </>
          ) : (
            <p className="text-[#6B7872]">{lockedMsg ?? t.pickOne}</p>
          )}
        </div>
        {p.status === "enviada" ? (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1F3F2] px-3 py-2 text-[12.5px] font-medium text-[#4B5852]">
            <Clock className="h-3.5 w-3.5" />
            {t.sentWait(p.nextApprover ? PEOPLE[p.nextApprover] : "—")}
          </span>
        ) : p.status === "aprovada" ? (
          <span className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12.5px] font-semibold" style={{ background: GREEN_BG, color: GREEN_TX }}>
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t.approvedDone}
          </span>
        ) : (
          <div className="flex flex-col items-end">
            <button
              onClick={p.send}
              disabled={!canSend}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
              style={{ background: GREEN }}
            >
              <Send className="h-4 w-4" />
              {p.status === "devolvida" ? t.resend : t.send}
            </button>
            {p.role !== "comprador" && <span className="mt-1 text-[11px] text-[#8A958F]">{t.onlyBuyer}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

function CostRow({ label, render, chosen, emphasize }: { label: string; render: (s: Supplier) => string; chosen: string | null; emphasize?: boolean }) {
  return (
    <tr className="bg-[#FAFBFA]">
      <th scope="row" className={`border-b border-[#EEF1EF] px-4 py-2 text-left text-[12.5px] ${emphasize ? "font-bold text-[#17201C]" : "font-normal text-[#5B6862]"}`}>
        {label}
      </th>
      {QUOTED.map((s) => (
        <td
          key={s.id}
          className={`border-b border-l border-[#EEF1EF] px-3 py-2 tabular-nums ${s.id === chosen ? "bg-[#E9F6EF]" : ""} ${
            emphasize ? "text-[14px] font-bold" : "text-[12.5px] text-[#4B5852]"
          }`}
          style={emphasize && s.id === LOWEST_ITEMS.id ? { color: BLUE_TX } : undefined}
        >
          {render(s)}
        </td>
      ))}
    </tr>
  );
}

/* ------------------------------------------------------------------ */
/* Approval                                                            */
/* ------------------------------------------------------------------ */

function ApprovalView(p: {
  t: T;
  L: Lang;
  status: Status;
  sup: Supplier | null;
  amount: number;
  isLowest: boolean;
  reasonSummary: string;
  required: Approver[];
  approvals: Approver[];
  nextApprover: Approver | null;
  blockedWhy: string | null;
  approve: () => void;
  openBack: () => void;
  goQuotes: () => void;
}) {
  const { t, L, sup } = p;
  if (!sup || p.status === "aberta") {
    return (
      <Empty icon={Inbox} title={t.approvalsEmpty} sub={t.approvalsEmptySub}>
        <button onClick={p.goQuotes} className="mt-4 rounded-lg border border-[#CCD5D0] bg-white px-3 py-1.5 text-[13px] font-medium hover:bg-[#F4F6F5]">
          {t.goQuotes}
        </button>
      </Empty>
    );
  }
  const diffAvg = p.amount - AVG_TOTAL;
  const others = QUOTED.filter((s) => s.id !== sup.id);
  const canAct = p.blockedWhy === null;

  return (
    <div className="absolute inset-0 overflow-y-auto px-6 py-5">
      <div className="grid grid-cols-[1fr_300px] gap-5">
        <section className="rounded-xl border border-[#E3E7E4] bg-white">
          <header className="flex items-center gap-2 border-b border-[#EEF1EF] px-5 py-3">
            <FileText className="h-4 w-4 text-[#5B6862]" />
            <h3 className="text-[14px] font-semibold">{t.summary}</h3>
            <span className="ml-auto font-mono text-[12px] text-[#6B7872]">{QUOTE.code}</span>
          </header>
          <div className="grid grid-cols-3 gap-4 px-5 py-4">
            <div>
              <p className="text-[11.5px] uppercase tracking-wide text-[#6B7872]">{t.amount}</p>
              <p className="mt-1 text-[22px] font-bold tabular-nums">{brl(p.amount)}</p>
            </div>
            <div>
              <p className="text-[11.5px] uppercase tracking-wide text-[#6B7872]">{t.supplier}</p>
              <p className="mt-1 text-[15px] font-semibold">{sup.name}</p>
              <p className="text-[12px] text-[#5B6862]">
                {t.days(sup.leadDays)} · {sup.payment[L]}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] uppercase tracking-wide text-[#6B7872]">{t.saving}</p>
              <p className="mt-1 text-[15px] font-semibold tabular-nums" style={{ color: diffAvg > 0 ? "#A86A00" : GREEN_TX }}>
                {t.savingVal(brl(Math.abs(diffAvg)), diffAvg > 0)}
              </p>
            </div>
          </div>
          <div className="mx-5 mb-4 rounded-lg px-4 py-3 text-[13px]" style={{ background: p.isLowest ? GREEN_BG : "#FFF8E8" }}>
            <p className="text-[11.5px] font-semibold uppercase tracking-wide" style={{ color: p.isLowest ? GREEN_TX : "#7A4D00" }}>
              {t.reason}
            </p>
            <p className="mt-0.5" style={{ color: p.isLowest ? GREEN_TX : "#5C4200" }}>
              {p.isLowest ? t.reasonNone : `${t.more(brl(p.amount - totalCost(LOWEST_TOTAL)))}. ${p.reasonSummary}`}
            </p>
          </div>
          <div className="border-t border-[#EEF1EF] px-5 py-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[#6B7872]">{t.others}</p>
            <ul className="mt-2 divide-y divide-[#EEF1EF]">
              {others.map((s) => {
                const d = totalCost(s) - p.amount;
                return (
                  <li key={s.id} className="flex items-center gap-3 py-2 text-[13px]">
                    <span className="flex-1">{s.name}</span>
                    <span className="text-[12px] text-[#6B7872]">{t.days(s.leadDays)}</span>
                    <span className="w-[110px] text-right tabular-nums">{brl(totalCost(s))}</span>
                    <span className={`w-[100px] text-right text-[12px] tabular-nums ${d > 0 ? "text-[#6B7872]" : "font-semibold text-[#A86A00]"}`}>
                      {d > 0 ? "+" : "−"}
                      {brl(Math.abs(d))}
                    </span>
                  </li>
                );
              })}
              <li className="flex items-center gap-3 py-2 text-[13px] text-[#8A958F]">
                <span className="flex-1">Grupo Atlas Embalagens</span>
                <span>{t.pending}</span>
              </li>
            </ul>
          </div>
        </section>

        <aside className="flex flex-col gap-4">
          <section className="rounded-xl border border-[#E3E7E4] bg-white px-4 py-4">
            <h3 className="text-[13.5px] font-semibold">{t.chain}</h3>
            <p className="mt-0.5 text-[12px] text-[#6B7872]">{t.chainRule(brl(LIMITS.manager).replace(",00", ""))}</p>
            <ol className="mt-3 space-y-3">
              <ChainStep icon="done" name={PEOPLE.comprador} role={t.roleFull.comprador} label={t.sentBy} />
              {p.required.map((r) => {
                const done = p.approvals.includes(r);
                const current = p.status === "enviada" && p.nextApprover === r;
                return (
                  <ChainStep
                    key={r}
                    icon={done ? "done" : current ? "current" : "later"}
                    name={PEOPLE[r]}
                    role={t.roleFull[r]}
                    label={done ? t.approved : current ? t.waiting : t.next}
                  />
                );
              })}
            </ol>
          </section>

          <section className="rounded-xl border border-[#E3E7E4] bg-white px-4 py-4">
            <div className="flex gap-2">
              <button
                onClick={p.approve}
                disabled={!canAct}
                aria-describedby={canAct ? undefined : "approve-why"}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                style={{ background: GREEN }}
              >
                {canAct ? <Check className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
                {t.approve}
              </button>
              <button
                onClick={p.openBack}
                disabled={!canAct}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CCD5D0] bg-white px-3 py-2 text-[13px] font-semibold text-[#17201C] hover:bg-[#F4F6F5] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Undo2 className="h-4 w-4" />
                {t.sendBack}
              </button>
            </div>
            {!canAct && (
              <p id="approve-why" className="mt-3 flex gap-2 text-[12.5px] leading-snug text-[#4B5852]">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8A958F]" />
                {p.blockedWhy}
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

function ChainStep({ icon, name, role, label }: { icon: "done" | "current" | "later"; name: string; role: string; label: string }) {
  return (
    <li className="flex items-center gap-3">
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
          icon === "done" ? "text-white" : icon === "current" ? "bg-[#FFF3D6] text-[#8A5A00] ring-2 ring-[#F3D9A4]" : "bg-[#F1F3F2] text-[#8A958F]"
        }`}
        style={icon === "done" ? { background: GREEN } : undefined}
      >
        {icon === "done" ? <Check className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-medium">{name}</span>
        <span className="block text-[11.5px] text-[#6B7872]">{role}</span>
      </span>
      <span className={`text-[11.5px] font-semibold ${icon === "done" ? "text-[#0F6B47]" : icon === "current" ? "text-[#8A5A00]" : "text-[#8A958F]"}`}>
        {label}
      </span>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Order                                                               */
/* ------------------------------------------------------------------ */

function OrderView(p: { t: T; L: Lang; status: Status; sup: Supplier | null; amount: number; isLowest: boolean; reasonSummary: string; history: HistoryEntry[] }) {
  const { t, L, sup } = p;
  if (p.status !== "aprovada" || !sup) {
    return <Empty icon={Package} title={t.ordersEmpty} sub={t.ordersEmptySub} />;
  }
  return (
    <div className="absolute inset-0 overflow-y-auto px-6 py-5">
      <div className="grid grid-cols-[1fr_300px] gap-5">
        <section className="rounded-xl border border-[#E3E7E4] bg-white">
          <header className="flex items-center gap-3 border-b border-[#EEF1EF] px-5 py-3">
            <h3 className="text-[14px] font-semibold">
              {t.order} <span className="font-mono">{ORDER_CODE}</span>
            </h3>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold" style={{ background: GREEN_BG, color: GREEN_TX }}>
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.sentToSupplier}
            </span>
          </header>
          <div className="grid grid-cols-3 gap-4 px-5 py-4 text-[13px]">
            <div>
              <p className="text-[11.5px] uppercase tracking-wide text-[#6B7872]">{t.supplier}</p>
              <p className="mt-1 font-semibold">{sup.name}</p>
            </div>
            <div>
              <p className="text-[11.5px] uppercase tracking-wide text-[#6B7872]">{t.delivery}</p>
              <p className="mt-1 font-semibold">
                {t.days(sup.leadDays)} · {QUOTE.site}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] uppercase tracking-wide text-[#6B7872]">{t.payment}</p>
              <p className="mt-1 font-semibold">{sup.payment[L]}</p>
            </div>
          </div>
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-y border-[#EEF1EF] bg-[#FAFBFA] text-left text-[11.5px] uppercase tracking-wide text-[#6B7872]">
                <th className="px-5 py-2 font-semibold">{t.item}</th>
                <th className="px-3 py-2 text-right font-semibold">{t.qty}</th>
                <th className="px-3 py-2 text-right font-semibold">{t.unitPrice}</th>
                <th className="px-5 py-2 text-right font-semibold">{t.lineTotal}</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {ITEMS.map((it) => (
                <tr key={it.id} className="border-b border-[#EEF1EF]">
                  <td className="px-5 py-2">{it.name[L]}</td>
                  <td className="px-3 py-2 text-right">{it.qty.toLocaleString("pt-BR")}</td>
                  <td className="px-3 py-2 text-right">{brl(sup.prices![it.id])}</td>
                  <td className="px-5 py-2 text-right">{brl(sup.prices![it.id] * it.qty)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={3} className="px-5 pt-3 text-right text-[12.5px] text-[#5B6862]">
                  {t.ipi} · {t.freight}
                </td>
                <td className="px-5 pt-3 text-right text-[12.5px] text-[#5B6862]">
                  {brl(ipiValue(sup))} · {sup.freight === 0 ? t.cif : brl(sup.freight)}
                </td>
              </tr>
              <tr>
                <td colSpan={3} className="px-5 pb-4 pt-1 text-right font-semibold">
                  {t.total}
                </td>
                <td className="px-5 pb-4 pt-1 text-right text-[16px] font-bold">{brl(p.amount)}</td>
              </tr>
            </tbody>
          </table>
          <div className="mx-5 mb-5 rounded-lg px-4 py-3 text-[13px]" style={{ background: p.isLowest ? GREEN_BG : "#FFF8E8" }}>
            <p className="text-[11.5px] font-semibold uppercase tracking-wide" style={{ color: p.isLowest ? GREEN_TX : "#7A4D00" }}>
              {t.why}
            </p>
            <p className="mt-0.5" style={{ color: p.isLowest ? GREEN_TX : "#5C4200" }}>
              {p.isLowest ? t.reasonNone : p.reasonSummary}
            </p>
          </div>
        </section>

        <section className="rounded-xl border border-[#E3E7E4] bg-white px-4 py-4">
          <h3 className="text-[13.5px] font-semibold">{t.history}</h3>
          <ol className="relative mt-3 space-y-3 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-[#E3E7E4]">
            {p.history.map((h, i) => (
              <li key={i} className="relative pl-5 text-[12.5px]">
                <span
                  className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full ring-2 ring-white ${
                    h.tone === "warn" ? "bg-[#E0A42B]" : h.tone === "ok" ? "" : "bg-[#C5CEC9]"
                  }`}
                  style={h.tone === "ok" ? { background: GREEN } : undefined}
                />
                <p className="leading-snug text-[#17201C]">{h.text}</p>
                <p className="mt-0.5 text-[11.5px] text-[#8A958F]">
                  {h.who} · {h.when}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Modals & bits                                                       */
/* ------------------------------------------------------------------ */

function Empty({ icon: Icon, title, sub, children }: { icon: typeof Inbox; title: string; sub: string; children?: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF1EF] text-[#5B6862]">
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-3 text-[15px] font-semibold">{title}</p>
      <p className="mt-1 max-w-[340px] text-[13px] text-[#5B6862]">{sub}</p>
      {children}
    </div>
  );
}

function Modal({ title, close, children }: { title: string; close: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#17201C]/40 p-6">
      <div role="dialog" aria-modal="true" aria-label={title} className="w-[460px] rounded-2xl bg-white p-5 text-[#17201C] shadow-2xl">
        <div className="flex items-start gap-3">
          <h3 className="flex-1 text-[16px] font-semibold">{title}</h3>
          <button onClick={close} aria-label="Fechar" className="text-[#8A958F] hover:text-[#17201C]">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function JustifyModal({
  t,
  L,
  sup,
  initial,
  cancel,
  confirm,
}: {
  t: T;
  L: Lang;
  sup: Supplier;
  initial: { ids: string[]; text: string };
  cancel: () => void;
  confirm: (ids: string[], text: string) => void;
}) {
  const [ids, setIds] = useState<string[]>(initial.ids);
  const [text, setText] = useState(initial.text);
  const diff = totalCost(sup) - totalCost(LOWEST_TOTAL);
  const ok = ids.length > 0 || text.trim().length >= 5;
  return (
    <Modal title={t.justifyTitle} close={cancel}>
      <p className="mt-2 flex gap-2 text-[13px] leading-relaxed text-[#4B5852]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A0C]" />
        {t.justifyBody(sup.name, brl(diff))}
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t.reason}>
        {REASONS.map((r) => {
          const on = ids.includes(r.id);
          return (
            <button
              key={r.id}
              aria-pressed={on}
              onClick={() => setIds((v) => (on ? v.filter((x) => x !== r.id) : [...v, r.id]))}
              className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 ${on ? "text-white ring-transparent" : "bg-white text-[#17201C] ring-[#CCD5D0] hover:ring-[#16845A]"}`}
              style={on ? { background: GREEN } : undefined}
            >
              {r.label[L]}
            </button>
          );
        })}
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={t.justifyPh}
        aria-label={t.justifyPh}
        rows={2}
        className="mt-3 w-full resize-none rounded-lg border border-[#D5DBD8] bg-white px-3 py-2 text-[13px] text-[#17201C] placeholder:text-[#8A958F] focus:border-[#16845A] focus:outline-none"
      />
      <div className="mt-4 flex justify-end gap-2">
        <button onClick={cancel} className="rounded-lg px-3 py-2 text-[13px] font-medium text-[#4B5852] hover:bg-[#F4F6F5]">
          {t.cancel}
        </button>
        <button
          onClick={() => confirm(ids, text.trim())}
          disabled={!ok}
          className="rounded-lg px-4 py-2 text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
          style={{ background: GREEN }}
        >
          {t.confirm}
        </button>
      </div>
    </Modal>
  );
}

function BackModal({ t, cancel, confirm }: { t: T; cancel: () => void; confirm: (c: string) => void }) {
  const [text, setText] = useState("");
  return (
    <Modal title={t.backTitle} close={cancel}>
      <p className="mt-2 text-[13px] text-[#4B5852]">{t.backBody}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {t.backChips.map((c) => (
          <button key={c} onClick={() => setText(c)} className="rounded-full bg-[#F1F3F2] px-3 py-1 text-[12px] font-medium text-[#33403A] hover:bg-[#E6EAE8]">
            {c}
          </button>
        ))}
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={t.backPh}
        aria-label={t.backTitle}
        rows={3}
        className="mt-3 w-full resize-none rounded-lg border border-[#D5DBD8] bg-white px-3 py-2 text-[13px] text-[#17201C] placeholder:text-[#8A958F] focus:border-[#16845A] focus:outline-none"
      />
      <div className="mt-4 flex justify-end gap-2">
        <button onClick={cancel} className="rounded-lg px-3 py-2 text-[13px] font-medium text-[#4B5852] hover:bg-[#F4F6F5]">
          {t.cancel}
        </button>
        <button
          onClick={() => confirm(text.trim())}
          disabled={text.trim().length < 3}
          className="rounded-lg bg-[#17201C] px-4 py-2 text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t.backConfirm}
        </button>
      </div>
    </Modal>
  );
}
