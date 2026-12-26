"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  FileText,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  APPROVAL_LIMIT,
  CUSTOMER,
  DELIVERY_FEE,
  DISCOUNT_LIMIT,
  PARTS,
  brl,
  coverageDays,
  normalize,
  part,
  type Part,
} from "./erpData";

const BLUE = "#2F6FE4";

type Module = "balcao" | "fechamento" | "compras";
type Variant = "antes" | "depois";
type CartLine = { id: string; qty: number };
type Payment = "pix" | "boleto" | "cartao";
type Freight = "retira" | "entrega";
type Approval = "rascunho" | "aguardando" | "aprovado" | "gerado";

const UI = {
  pt: {
    modules: { balcao: "Balcão", fechamento: "Fechamento", compras: "Compras" } as Record<Module, string>,
    before: "Tela anterior",
    after: "Redesenho",
    variantLabel: "Versão da tela",
    badgeBefore: "Tela anterior · reconstrução",
    badgeAfter: "Redesenho · reconstrução conceitual",
    badgeAfterNote: "O redesenho está em produção. Esta tela é uma reconstrução do fluxo, não uma captura da versão implementada.",
    badgeBeforeNote: "Recriada a partir da análise da tela antiga, com quantidades aproximadas de campos e ícones.",
    notice:
      "Representação conceitual baseada em padrões observados na experiência profissional. Interfaces, empresa fictícia e dados apresentados foram reconstruídos e não representam capturas literais do ambiente de produção.",
    reset: "Recomeçar",
    window: "ALFA ERP · Loja Centro",
    user: "Operador 03",
    observe: "O que observar nesta tela",
    scrollHint: "O protótipo é de desktop. Arraste para o lado para ver a tela inteira.",
    // balcão
    searchPh: "Código, referência original ou veículo (F2)",
    filters: "Depósito",
    clear: "Limpar busca",
    interpreted: { code: "Código", vehicle: "Veículo", name: "Peça", all: "Todos os itens" } as Record<string, string>,
    readAs: "Lendo como",
    results: (n: number) => (n === 1 ? "1 peça" : `${n} peças`),
    colPart: "Peça",
    colFree: "Livre",
    colPrice: "Preço",
    reserved: (n: number) => `${n} reservado${n === 1 ? "" : "s"}`,
    add: "Adicionar",
    added: (n: number) => `${n} no carrinho`,
    otherBranches: "Ver filiais",
    equivalents: "Equivalentes",
    branches: "Outras filiais",
    noEquivalents: "Sem equivalentes cadastrados.",
    noFree: "Sem estoque livre nesta loja",
    noResults: (q: string) => `Nenhuma peça para “${q}”.`,
    noResultsHint: "Tente a referência original (ex.: 52098) ou o modelo do carro.",
    cart: "Orçamento",
    cartEmpty: "Adicione peças para montar o orçamento.",
    items: (n: number) => (n === 1 ? "1 item" : `${n} itens`),
    subtotal: "Subtotal",
    closeOrder: "Fechar pedido",
    // fechamento
    steps: ["Cliente", "Pagamento e frete", "Fiscal"],
    customer: "Cliente",
    credit: "Crédito disponível",
    creditOk: "Dentro do limite",
    creditOver: "Acima do crédito: pagamento à vista",
    payment: "Forma de pagamento",
    payments: { pix: "Pix", boleto: "Boleto 30 dias", cartao: "Cartão" } as Record<Payment, string>,
    freight: "Entrega",
    freights: { retira: "Cliente retira", entrega: "Entrega própria" } as Record<Freight, string>,
    discount: "Desconto",
    discountOver: (l: number) => `Acima do seu limite de ${l}%. O gerente precisa liberar.`,
    requestApproval: "Pedir liberação",
    approved: "Liberado pelo gerente",
    transport: "Dados de transporte (placa, peso)",
    notes: "Observações da nota",
    notesPh: "Opcional. Aparece na nota fiscal.",
    optional: "opcional",
    transportFields: ["Placa", "Peso (kg)", "Volumes"],
    fiscalCheck: "Conferência antes de emitir",
    fiscalCustomer: "Cadastro do cliente completo",
    fiscalCfop: "Natureza da operação: venda (5.102)",
    fiscalNcm: (n: string) => `${n} sem classificação fiscal (NCM)`,
    fiscalNcmOk: "Classificação fiscal de todos os itens",
    fiscalDiscount: "Desconto acima do limite sem liberação",
    fiscalDiscountOk: "Desconto dentro do permitido",
    fix: "Corrigir",
    goStep2: "Ir ao passo 2",
    pending: (n: number) => (n === 1 ? "1 pendência antes de emitir" : `${n} pendências antes de emitir`),
    ready: "Pronto para emitir",
    back: "Voltar",
    next: "Avançar",
    emit: "Emitir pedido e nota",
    emitted: "Pedido emitido",
    emittedSub: (n: string) => `Pedido ${n} enviado. Nota autorizada.`,
    newSale: "Novo atendimento",
    summary: "Resumo",
    freightLabel: "Frete",
    total: "Total",
    emptyOrder: "O orçamento está vazio. Volte ao balcão e adicione peças.",
    toCounter: "Ir ao balcão",
    // compras
    chips: { all: "Todos", critical: "Críticos (< 7 dias)", below: "Abaixo do mínimo" },
    colStock: "Livre / mínimo",
    colLasts: "Dura",
    colMonthly: "Venda/mês",
    colSupplier: "Fornecedor · prazo",
    colQty: "Comprar",
    colCost: "Custo un.",
    colSub: "Subtotal",
    days: (n: number) => (n === 1 ? "1 dia" : `${n} dias`),
    lead: (n: number) => `${n} dias`,
    orderTotal: "Total da ordem",
    approvalRule: (v: string) => `Acima de ${v} precisa de aprovação da gerência.`,
    send: "Gerar ordem de compra",
    sendApproval: "Enviar para aprovação",
    status: {
      rascunho: "Rascunho",
      aguardando: "Aguardando gerente",
      aprovado: "Aprovada pela gerência",
      gerado: "Ordem gerada",
    } as Record<Approval, string>,
    simulateApprove: "Simular aprovação",
    // antes
    legacyIcons: "Ações sem rótulo",
    legacyEmit: "Emitir NF",
    legacyError: "Rejeição 778: Informado NCM inexistente [nItem:2]",
    legacyErrorTitle: "Erro",
    legacyExport: "Exportar XLS",
    toasts: {
      added: (n: string) => `${n} adicionado`,
      fixed: "Classificação fiscal corrigida",
      requested: "Liberação pedida ao gerente",
      generated: "Ordem de compra gerada",
      sent: "Enviada para aprovação",
      approved: "Ordem aprovada",
    },
  },
  en: {
    modules: { balcao: "Counter", fechamento: "Checkout", compras: "Purchasing" } as Record<Module, string>,
    before: "Previous screen",
    after: "Redesign",
    variantLabel: "Screen version",
    badgeBefore: "Previous screen · rebuild",
    badgeAfter: "Redesign · conceptual rebuild",
    badgeAfterNote: "The redesign is in production. This screen rebuilds the flow; it is not a capture of the shipped version.",
    badgeBeforeNote: "Recreated from an analysis of the old screen, with approximate numbers of fields and icons.",
    notice:
      "Conceptual representation based on patterns observed in professional experience. Interfaces, the fictional company and the data shown were rebuilt and are not literal captures of the production environment.",
    reset: "Start over",
    window: "ALFA ERP · Downtown store",
    user: "Operator 03",
    observe: "What to notice on this screen",
    scrollHint: "This is a desktop prototype. Swipe sideways to see the whole screen.",
    searchPh: "Code, OEM reference or vehicle (F2)",
    filters: "Warehouse",
    clear: "Clear search",
    interpreted: { code: "Code", vehicle: "Vehicle", name: "Part", all: "All items" } as Record<string, string>,
    readAs: "Reading as",
    results: (n: number) => (n === 1 ? "1 part" : `${n} parts`),
    colPart: "Part",
    colFree: "Free",
    colPrice: "Price",
    reserved: (n: number) => `${n} reserved`,
    add: "Add",
    added: (n: number) => `${n} in cart`,
    otherBranches: "See branches",
    equivalents: "Equivalents",
    branches: "Other branches",
    noEquivalents: "No equivalents registered.",
    noFree: "No free stock at this store",
    noResults: (q: string) => `No parts for “${q}”.`,
    noResultsHint: "Try the OEM reference (e.g. 52098) or the car model.",
    cart: "Quote",
    cartEmpty: "Add parts to build the quote.",
    items: (n: number) => (n === 1 ? "1 item" : `${n} items`),
    subtotal: "Subtotal",
    closeOrder: "Close order",
    steps: ["Customer", "Payment and shipping", "Tax"],
    customer: "Customer",
    credit: "Available credit",
    creditOk: "Within limit",
    creditOver: "Over credit: pay upfront",
    payment: "Payment method",
    payments: { pix: "Pix", boleto: "30-day bank slip", cartao: "Card" } as Record<Payment, string>,
    freight: "Delivery",
    freights: { retira: "Customer pickup", entrega: "Our delivery" } as Record<Freight, string>,
    discount: "Discount",
    discountOver: (l: number) => `Over your ${l}% limit. A manager has to approve it.`,
    requestApproval: "Request approval",
    approved: "Approved by manager",
    transport: "Transport details (plate, weight)",
    notes: "Invoice notes",
    notesPh: "Optional. Printed on the invoice.",
    optional: "optional",
    transportFields: ["Plate", "Weight (kg)", "Packages"],
    fiscalCheck: "Check before invoicing",
    fiscalCustomer: "Customer record complete",
    fiscalCfop: "Operation type: sale (5.102)",
    fiscalNcm: (n: string) => `${n} has no tax classification (NCM)`,
    fiscalNcmOk: "Tax classification on every item",
    fiscalDiscount: "Discount over the limit without approval",
    fiscalDiscountOk: "Discount within the allowed range",
    fix: "Fix",
    goStep2: "Go to step 2",
    pending: (n: number) => (n === 1 ? "1 issue before invoicing" : `${n} issues before invoicing`),
    ready: "Ready to invoice",
    back: "Back",
    next: "Next",
    emit: "Issue order and invoice",
    emitted: "Order issued",
    emittedSub: (n: string) => `Order ${n} sent. Invoice authorized.`,
    newSale: "New sale",
    summary: "Summary",
    freightLabel: "Shipping",
    total: "Total",
    emptyOrder: "The quote is empty. Go back to the counter and add parts.",
    toCounter: "Go to counter",
    chips: { all: "All", critical: "Critical (< 7 days)", below: "Below minimum" },
    colStock: "Free / minimum",
    colLasts: "Lasts",
    colMonthly: "Sales/mo",
    colSupplier: "Supplier · lead time",
    colQty: "Buy",
    colCost: "Unit cost",
    colSub: "Subtotal",
    days: (n: number) => (n === 1 ? "1 day" : `${n} days`),
    lead: (n: number) => `${n} days`,
    orderTotal: "Order total",
    approvalRule: (v: string) => `Above ${v} needs manager approval.`,
    send: "Create purchase order",
    sendApproval: "Send for approval",
    status: {
      rascunho: "Draft",
      aguardando: "Waiting for manager",
      aprovado: "Approved by manager",
      gerado: "Order created",
    } as Record<Approval, string>,
    simulateApprove: "Simulate approval",
    legacyIcons: "Unlabeled actions",
    legacyEmit: "Issue invoice",
    legacyError: "Rejection 778: Invalid NCM informed [nItem:2]",
    legacyErrorTitle: "Error",
    legacyExport: "Export XLS",
    toasts: {
      added: (n: string) => `${n} added`,
      fixed: "Tax classification fixed",
      requested: "Approval requested from manager",
      generated: "Purchase order created",
      sent: "Sent for approval",
      approved: "Order approved",
    },
  },
};

type T = (typeof UI)["pt"];

const NOTES: Record<"pt" | "en", Record<Module, Record<Variant, string[]>>> = {
  pt: {
    balcao: {
      antes: [
        "Vários campos de busca separados: o vendedor precisa saber onde digitar código, referência ou veículo.",
        "“Est.” soma livre e reservado. Dá para prometer uma peça que já tem dono.",
        "Uma fileira de ícones sem nome por linha, e o pedido não aparece enquanto se cota.",
      ],
      depois: [
        "Uma busca só. O chip mostra como o termo foi lido: código, veículo ou peça.",
        "O número grande é o estoque livre. Reservado fica ao lado, em cinza.",
        "Expandir a linha mostra equivalentes e outras filiais. O carrinho soma ao lado.",
      ],
    },
    fechamento: {
      antes: [
        "Muitos blocos de uma vez: placa e peso têm o mesmo peso do total.",
        "Nenhum aviso durante o preenchimento.",
        "Clique em Emitir NF: o erro aparece só no fim, em linguagem técnica.",
      ],
      depois: [
        "Três passos, um assunto por vez. Transporte e observações ficam recolhidos.",
        "O resumo à direita acompanha todos os passos.",
        "Desconto acima do limite e item sem NCM são avisados antes de emitir, com a ação para resolver.",
      ],
    },
    compras: {
      antes: [
        "Dezenas de filtros no topo e nenhum atalho para o que é urgente.",
        "Siglas como VDA, MED e MC exigem decorar o significado.",
        "Fornecedor e aprovação ficam fora da tela: o pedido acaba numa planilha.",
      ],
      depois: [
        "Críticos e Abaixo do mínimo filtram em 1 clique.",
        "Duração do estoque com cor, fornecedor e prazo na mesma linha.",
        "Mude as quantidades: passando de R$ 25 mil, o botão vira Enviar para aprovação.",
      ],
    },
  },
  en: {
    balcao: {
      antes: [
        "Several separate search fields: sellers must know where to type a code, reference or vehicle.",
        "“Stk.” adds free and reserved. It's easy to promise a part that's already taken.",
        "A strip of unlabeled icons per row, and the order is hidden while quoting.",
      ],
      depois: [
        "One search. The chip shows how the term was read: code, vehicle or part.",
        "The big number is free stock. Reserved sits beside it, in grey.",
        "Expanding a row shows equivalents and other branches. The cart totals on the side.",
      ],
    },
    fechamento: {
      antes: [
        "Many blocks at once: plate and weight weigh as much as the total.",
        "No warnings while filling in.",
        "Click Issue invoice: the error only shows at the end, in technical language.",
      ],
      depois: [
        "Three steps, one topic at a time. Transport and notes stay collapsed.",
        "The summary on the right follows every step.",
        "A discount over the limit and an item without NCM are flagged before invoicing, with the fix.",
      ],
    },
    compras: {
      antes: [
        "Dozens of filters at the top and no shortcut to what's urgent.",
        "Acronyms like VDA, MED and MC must be memorized.",
        "Supplier and approval live off-screen: the order ends up in a spreadsheet.",
      ],
      depois: [
        "Critical and Below minimum filter in 1 click.",
        "Color-coded stock duration, supplier and lead time on the same row.",
        "Change quantities: past R$ 25k, the button becomes Send for approval.",
      ],
    },
  },
};

const INITIAL_CART: CartLine[] = [
  { id: "p5", qty: 2 },
  { id: "p6", qty: 1 },
];

const initialQty = () => Object.fromEntries(PARTS.map((p) => [p.id, p.suggested])) as Record<string, number>;

export default function ErpWorkspace() {
  const { locale } = useLanguage();
  const t = UI[locale];
  const L = locale;

  const [module, setModule] = useState<Module>("balcao");
  const [variant, setVariant] = useState<Variant>("depois");
  const [toast, setToast] = useState<string | null>(null);

  // balcão
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>("p1");
  const [cart, setCart] = useState<CartLine[]>(INITIAL_CART);
  const searchRef = useRef<HTMLInputElement>(null);

  // fechamento
  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState<Payment>("boleto");
  const [freight, setFreight] = useState<Freight>("entrega");
  const [discount, setDiscount] = useState(5);
  const [discountApproved, setDiscountApproved] = useState(false);
  const [showTransport, setShowTransport] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [ncmFixed, setNcmFixed] = useState(false);
  const [emitted, setEmitted] = useState(false);
  const [legacyError, setLegacyError] = useState(false);

  // compras
  const [chip, setChip] = useState<"all" | "critical" | "below">("all");
  const [qty, setQty] = useState<Record<string, number>>(initialQty);
  const [approval, setApproval] = useState<Approval>("rascunho");

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (module !== "balcao" || variant !== "depois") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "F2") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [module, variant]);

  const reset = () => {
    setModule("balcao");
    setVariant("depois");
    setQuery("");
    setExpanded("p1");
    setCart(INITIAL_CART);
    setStep(1);
    setPayment("boleto");
    setFreight("entrega");
    setDiscount(5);
    setDiscountApproved(false);
    setShowTransport(false);
    setShowNotes(false);
    setNcmFixed(false);
    setEmitted(false);
    setLegacyError(false);
    setChip("all");
    setQty(initialQty());
    setApproval("rascunho");
  };

  // ---------- derived ----------
  const search = useMemo(() => {
    const q = normalize(query);
    if (!q) return { kind: "all", list: PARTS };
    const byCode = PARTS.filter((p) => normalize(p.code).includes(q) || normalize(p.oem).includes(q));
    if (byCode.length) return { kind: "code", list: byCode };
    const byVehicle = PARTS.filter((p) => p.vehicles.some((v) => v.startsWith(q) || q.split(" ").includes(v)));
    if (byVehicle.length) return { kind: "vehicle", list: byVehicle };
    const byName = PARTS.filter(
      (p) => normalize(p.name.pt).includes(q) || normalize(p.name.en).includes(q) || normalize(p.brand).includes(q)
    );
    return { kind: "name", list: byName };
  }, [query]);

  const cartCount = cart.reduce((a, l) => a + l.qty, 0);
  const subtotal = cart.reduce((a, l) => a + part(l.id).price * l.qty, 0);
  const discountValue = (subtotal * discount) / 100;
  const freightValue = freight === "entrega" && cart.length ? DELIVERY_FEE : 0;
  const total = Math.max(0, subtotal - discountValue + freightValue);
  const discountOver = discount > DISCOUNT_LIMIT && !discountApproved;
  const ncmItem = !ncmFixed ? cart.map((l) => part(l.id)).find((p) => p.missingNcm) : undefined;
  const pendingCount = (discountOver ? 1 : 0) + (ncmItem ? 1 : 0);

  const purchaseRows = PARTS.filter((p) => {
    if (chip === "critical") return coverageDays(p) < 7;
    if (chip === "below") return p.free < p.min;
    return true;
  }).sort((a, b) => coverageDays(a) - coverageDays(b));
  const orderTotal = PARTS.reduce((a, p) => a + (qty[p.id] ?? 0) * p.cost, 0);
  const needsApproval = orderTotal > APPROVAL_LIMIT;

  const addToCart = (p: Part) => {
    if (p.free === 0) return;
    setCart((c) => {
      const found = c.find((l) => l.id === p.id);
      if (found) return c.map((l) => (l.id === p.id ? { ...l, qty: Math.min(l.qty + 1, p.free) } : l));
      return [...c, { id: p.id, qty: 1 }];
    });
    setEmitted(false);
    setToast(t.toasts.added(p.code));
  };

  const changeLine = (id: string, d: number) =>
    setCart((c) =>
      c
        .map((l) => (l.id === id ? { ...l, qty: Math.min(Math.max(0, l.qty + d), part(id).free) } : l))
        .filter((l) => l.qty > 0)
    );

  const changeQty = (id: string, v: number) => {
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(999, Math.round(v) || 0)) }));
    if (approval !== "rascunho") setApproval("rascunho");
  };

  const notes = NOTES[L][module][variant];

  return (
    <div className="space-y-5">
      {/* controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div role="tablist" aria-label={L === "en" ? "ERP screens" : "Telas do ERP"} className="flex max-w-full overflow-x-auto rounded-full bg-[#121A17] p-1 ring-1 ring-[#24302B]">
          {(["balcao", "fechamento", "compras"] as Module[]).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={module === m}
              onClick={() => setModule(m)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                module === m ? "bg-[#F2F5F3] text-[#0B100E]" : "text-[#BCC8C2] hover:text-white"
              }`}
            >
              {t.modules[m]}
            </button>
          ))}
        </div>
        <div className="flex max-w-full overflow-x-auto rounded-full bg-[#121A17] p-1 ring-1 ring-[#24302B]" role="group" aria-label={t.variantLabel}>
          {(["antes", "depois"] as Variant[]).map((v) => (
            <button
              key={v}
              aria-pressed={variant === v}
              onClick={() => setVariant(v)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                variant === v ? "text-white" : "text-[#BCC8C2] hover:text-white"
              }`}
              style={variant === v ? { background: v === "antes" ? "#7A2E2E" : BLUE } : undefined}
            >
              {v === "antes" ? t.before : t.after}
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

      <div className="flex flex-wrap items-start gap-x-4 gap-y-2">
        <span
          className="inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1"
          style={
            variant === "antes"
              ? { background: "#2A1414", color: "#F3B4B4", boxShadow: "inset 0 0 0 1px #7A2E2E" }
              : { background: "#0F1B33", color: "#A9C6FF", boxShadow: "inset 0 0 0 1px #2F6FE4" }
          }
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: variant === "antes" ? "#E06C6C" : "#8DB6FF" }} />
          {variant === "antes" ? t.badgeBefore : t.badgeAfter}
        </span>
        <p className="min-w-[14rem] flex-1 text-xs leading-relaxed text-[#8C9C95]">
          {variant === "antes" ? t.badgeBeforeNote : t.badgeAfterNote}
        </p>
      </div>

      <p className="text-xs text-[#8C9C95] lg:hidden">{t.scrollHint}</p>

      {/* window */}
      <div className="overflow-x-auto rounded-2xl ring-1 ring-white/10">
        <div className="relative min-w-[1040px] overflow-hidden bg-[#F4F6F8] text-[#0F172A]" style={{ height: 640 }}>
          {variant === "depois" ? (
            <div className="flex h-full flex-col">
              <TitleBar t={t} module={module} />
              <div className="flex min-h-0 flex-1">
                <SideRail module={module} setModule={setModule} t={t} cartCount={cartCount} />
                <div className="min-h-0 flex-1">
                  {module === "balcao" && (
                    <Counter
                      t={t}
                      L={L}
                      query={query}
                      setQuery={setQuery}
                      searchRef={searchRef}
                      search={search}
                      expanded={expanded}
                      setExpanded={setExpanded}
                      cart={cart}
                      addToCart={addToCart}
                      changeLine={changeLine}
                      subtotal={subtotal}
                      cartCount={cartCount}
                      onClose={() => {
                        setModule("fechamento");
                        setStep(1);
                      }}
                    />
                  )}
                  {module === "fechamento" && (
                    <Checkout
                      t={t}
                      L={L}
                      cart={cart}
                      step={step}
                      setStep={setStep}
                      payment={payment}
                      setPayment={setPayment}
                      freight={freight}
                      setFreight={setFreight}
                      discount={discount}
                      setDiscount={(d) => {
                        setDiscount(d);
                        setDiscountApproved(false);
                      }}
                      discountOver={discountOver}
                      discountApproved={discountApproved}
                      requestApproval={() => {
                        setDiscountApproved(true);
                        setToast(t.toasts.requested);
                      }}
                      showTransport={showTransport}
                      setShowTransport={setShowTransport}
                      showNotes={showNotes}
                      setShowNotes={setShowNotes}
                      ncmItem={ncmItem}
                      fixNcm={() => {
                        setNcmFixed(true);
                        setToast(t.toasts.fixed);
                      }}
                      pendingCount={pendingCount}
                      emitted={emitted}
                      emit={() => setEmitted(true)}
                      newSale={() => {
                        setCart([]);
                        setEmitted(false);
                        setStep(1);
                        setDiscount(0);
                        setDiscountApproved(false);
                        setModule("balcao");
                      }}
                      toCounter={() => setModule("balcao")}
                      subtotal={subtotal}
                      discountValue={discountValue}
                      freightValue={freightValue}
                      total={total}
                      cartCount={cartCount}
                    />
                  )}
                  {module === "compras" && (
                    <Purchasing
                      t={t}
                      L={L}
                      chip={chip}
                      setChip={setChip}
                      rows={purchaseRows}
                      qty={qty}
                      changeQty={changeQty}
                      orderTotal={orderTotal}
                      needsApproval={needsApproval}
                      approval={approval}
                      submit={() => {
                        if (needsApproval) {
                          setApproval("aguardando");
                          setToast(t.toasts.sent);
                        } else {
                          setApproval("gerado");
                          setToast(t.toasts.generated);
                        }
                      }}
                      approve={() => {
                        setApproval("aprovado");
                        setToast(t.toasts.approved);
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          ) : (
            <Legacy
              module={module}
              t={t}
              cart={cart}
              legacyError={legacyError}
              setLegacyError={setLegacyError}
              subtotal={subtotal}
            />
          )}

          {toast && (
            <div
              role="status"
              className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-[#0F172A] px-4 py-2 text-sm font-medium text-white shadow-lg"
            >
              {toast}
            </div>
          )}
        </div>
      </div>

      {/* notes */}
      <div className="rounded-2xl bg-[#121A17] p-5 ring-1 ring-[#24302B]">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <span
            className="rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white"
            style={{ background: variant === "antes" ? "#7A2E2E" : BLUE }}
          >
            {variant === "antes" ? t.before : t.after}
          </span>
          {t.observe}
        </p>
        <ol className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-3">
          {notes.map((n, i) => (
            <li key={n} className="flex gap-3 text-sm leading-relaxed text-[#BCC8C2]">
              <span className="font-mono text-xs tabular-nums text-[#8DB6FF]">0{i + 1}</span>
              {n}
            </li>
          ))}
        </ol>
      </div>

      <p role="note" className="flex items-start gap-2.5 border-l-2 border-[#4A5A53] pl-3 text-xs leading-relaxed text-[#8C9C95]">
        {t.notice}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Chrome                                                              */
/* ------------------------------------------------------------------ */

function TitleBar({ t, module }: { t: T; module: Module }) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-3 border-b border-[#E3E7EC] bg-white px-4">
      <span className="flex gap-1.5" aria-hidden>
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
      </span>
      <span className="ml-2 flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold text-white" style={{ background: BLUE }}>
        A
      </span>
      <span className="text-[13px] font-semibold">{t.window}</span>
      <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
      <span className="text-[13px] text-[#64748B]">{t.modules[module]}</span>
      <span className="ml-auto flex items-center gap-2 text-[12px] text-[#64748B]">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8EEF9] text-[11px] font-semibold" style={{ color: BLUE }}>
          03
        </span>
        {t.user}
      </span>
    </div>
  );
}

function SideRail({
  module,
  setModule,
  t,
  cartCount,
}: {
  module: Module;
  setModule: (m: Module) => void;
  t: T;
  cartCount: number;
}) {
  const items: { id: Module; icon: typeof Search }[] = [
    { id: "balcao", icon: Search },
    { id: "fechamento", icon: ClipboardList },
    { id: "compras", icon: Package },
  ];
  return (
    <nav className="flex w-[88px] shrink-0 flex-col gap-1 border-r border-[#E3E7EC] bg-white p-2">
      {items.map(({ id, icon: Icon }) => {
        const on = module === id;
        return (
          <button
            key={id}
            onClick={() => setModule(id)}
            className={`relative flex flex-col items-center gap-1 rounded-xl px-1 py-2.5 text-[11px] font-medium ${
              on ? "bg-[#E8EEF9]" : "text-[#64748B] hover:bg-[#F1F4F8]"
            }`}
            style={on ? { color: BLUE } : undefined}
          >
            <Icon className="h-5 w-5" />
            {t.modules[id]}
            {id === "fechamento" && cartCount > 0 && (
              <span className="absolute right-3 top-1.5 rounded-full px-1.5 text-[10px] font-semibold text-white" style={{ background: BLUE }}>
                {cartCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Balcão                                                              */
/* ------------------------------------------------------------------ */

function Counter({
  t,
  L,
  query,
  setQuery,
  searchRef,
  search,
  expanded,
  setExpanded,
  cart,
  addToCart,
  changeLine,
  subtotal,
  cartCount,
  onClose,
}: {
  t: T;
  L: "pt" | "en";
  query: string;
  setQuery: (q: string) => void;
  searchRef: React.RefObject<HTMLInputElement>;
  search: { kind: string; list: Part[] };
  expanded: string | null;
  setExpanded: (id: string | null) => void;
  cart: CartLine[];
  addToCart: (p: Part) => void;
  changeLine: (id: string, d: number) => void;
  subtotal: number;
  cartCount: number;
  onClose: () => void;
}) {
  return (
    <div className="flex h-full">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="space-y-2.5 border-b border-[#E3E7EC] bg-white px-5 py-4">
          <div className="flex gap-2">
            <label className="flex h-11 flex-1 items-center gap-2.5 rounded-xl bg-[#F4F6F8] px-3.5 ring-1 ring-[#D7DDE4] focus-within:ring-2 focus-within:ring-[#2F6FE4]">
              <Search className="h-4 w-4 text-[#64748B]" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPh}
                aria-label={t.searchPh}
                className="h-full flex-1 bg-transparent text-[14px] placeholder:text-[#94A3B8] focus-visible:outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label={t.clear} className="text-[#94A3B8] hover:text-[#0F172A]">
                  <X className="h-4 w-4" />
                </button>
              )}
              <kbd className="rounded border border-[#D7DDE4] bg-white px-1.5 text-[10px] font-medium text-[#64748B]">F2</kbd>
            </label>
            <button className="inline-flex items-center gap-2 rounded-xl px-3.5 text-[13px] text-[#475569] ring-1 ring-[#D7DDE4] hover:bg-[#F4F6F8]">
              <SlidersHorizontal className="h-4 w-4" />
              {t.filters}
            </button>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-[#64748B]">
            <span>{t.readAs}</span>
            <span className="rounded-full bg-[#E8EEF9] px-2 py-0.5 font-semibold" style={{ color: BLUE }}>
              {t.interpreted[search.kind]}
            </span>
            <span className="ml-auto">{t.results(search.list.length)}</span>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-3">
          {search.list.length === 0 ? (
            <div className="mt-16 text-center">
              <p className="font-semibold">{t.noResults(query)}</p>
              <p className="mt-1 text-[13px] text-[#64748B]">{t.noResultsHint}</p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl bg-white ring-1 ring-[#E3E7EC]">
              <div className="grid grid-cols-[1fr_100px_100px_150px] gap-3 border-b border-[#E3E7EC] bg-[#F8FAFC] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                <span>{t.colPart}</span>
                <span className="text-right">{t.colFree}</span>
                <span className="text-right">{t.colPrice}</span>
                <span />
              </div>
              {search.list.map((p) => {
                const open = expanded === p.id;
                const inCart = cart.find((l) => l.id === p.id);
                const none = p.free === 0;
                return (
                  <div key={p.id} className={`border-b border-[#EEF1F4] last:border-b-0 ${open ? "bg-[#FAFBFD]" : ""}`}>
                    <div className="grid grid-cols-[1fr_100px_100px_150px] items-center gap-3 px-4 py-3">
                      <button onClick={() => setExpanded(open ? null : p.id)} className="flex min-w-0 items-start gap-2 text-left" aria-expanded={open}>
                        <ChevronDown className={`mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8] transition-transform ${open ? "" : "-rotate-90"}`} />
                        <span className="min-w-0">
                          <span className="block truncate text-[14px] font-semibold">{p.name[L]}</span>
                          <span className="block truncate text-[12px] text-[#64748B]">
                            <span className="font-mono text-[#334155]">{p.code}</span> · {p.brand} · {p.fitment}
                          </span>
                        </span>
                      </button>
                      <div className="text-right">
                        <p className={`text-[18px] font-semibold tabular-nums ${none ? "text-[#B42318]" : "text-[#0F7A4F]"}`}>{p.free}</p>
                        <p className="text-[11px] text-[#94A3B8]">{t.reserved(p.reserved)}</p>
                      </div>
                      <p className="text-right text-[14px] font-semibold tabular-nums">{brl(p.price)}</p>
                      <div className="flex justify-end">
                        {none ? (
                          <button
                            onClick={() => setExpanded(p.id)}
                            className="rounded-lg px-3 py-1.5 text-[12.5px] font-medium text-[#475569] ring-1 ring-[#D7DDE4] hover:bg-[#F4F6F8]"
                          >
                            {t.otherBranches}
                          </button>
                        ) : (
                          <button
                            onClick={() => addToCart(p)}
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-semibold text-white"
                            style={{ background: inCart ? "#0F7A4F" : BLUE }}
                          >
                            {inCart ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                            {inCart ? t.added(inCart.qty) : t.add}
                          </button>
                        )}
                      </div>
                    </div>
                    {open && (
                      <div className="grid grid-cols-2 gap-3 px-4 pb-4 pl-10">
                        <div className="rounded-lg bg-white p-3 ring-1 ring-[#E3E7EC]">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">{t.equivalents}</p>
                          {p.equivalents.length === 0 ? (
                            <p className="mt-1.5 text-[12.5px] text-[#94A3B8]">{t.noEquivalents}</p>
                          ) : (
                            p.equivalents.map((id) => {
                              const e = part(id);
                              return (
                                <div key={id} className="mt-1.5 flex items-center justify-between gap-2 text-[12.5px]">
                                  <span className="truncate">
                                    <span className="font-mono">{e.code}</span> · {e.brand}
                                  </span>
                                  <span className={`tabular-nums ${e.free ? "text-[#0F7A4F]" : "text-[#B42318]"}`}>
                                    {e.free} · {brl(e.price)}
                                  </span>
                                </div>
                              );
                            })
                          )}
                        </div>
                        <div className="rounded-lg bg-white p-3 ring-1 ring-[#E3E7EC]">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">{t.branches}</p>
                          {p.branches.map((b) => (
                            <div key={b.name} className="mt-1.5 flex items-center justify-between text-[12.5px]">
                              <span>{b.name}</span>
                              <span className="tabular-nums text-[#0F7A4F]">{b.qty}</span>
                            </div>
                          ))}
                          <p className="mt-1.5 font-mono text-[11px] text-[#94A3B8]">OEM {p.oem}</p>
                        </div>
                        {none && (
                          <p className="col-span-2 flex items-center gap-2 text-[12.5px] text-[#B42318]">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            {t.noFree}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* cart */}
      <aside className="flex w-[300px] shrink-0 flex-col border-l border-[#E3E7EC] bg-white">
        <div className="flex items-center gap-2 border-b border-[#E3E7EC] px-4 py-3.5">
          <ShoppingCart className="h-4 w-4" style={{ color: BLUE }} />
          <p className="text-[14px] font-semibold">{t.cart}</p>
          <span className="ml-auto text-[12px] text-[#64748B]">{t.items(cartCount)}</span>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2">
          {cart.length === 0 ? (
            <p className="mt-10 text-center text-[13px] text-[#94A3B8]">{t.cartEmpty}</p>
          ) : (
            cart.map((l) => {
              const p = part(l.id);
              return (
                <div key={l.id} className="border-b border-[#EEF1F4] py-3 last:border-b-0">
                  <p className="text-[13px] font-medium leading-snug">{p.name[L]}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center rounded-lg ring-1 ring-[#D7DDE4]">
                      <button onClick={() => changeLine(l.id, -1)} className="p-1.5 text-[#475569]" aria-label="-">
                        {l.qty === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                      </button>
                      <span className="w-6 text-center text-[13px] tabular-nums">{l.qty}</span>
                      <button onClick={() => changeLine(l.id, 1)} className="p-1.5 text-[#475569]" aria-label="+">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="ml-auto text-[13px] font-semibold tabular-nums">{brl(p.price * l.qty)}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="space-y-3 border-t border-[#E3E7EC] p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-[13px] text-[#64748B]">{t.subtotal}</span>
            <span className="text-[20px] font-semibold tabular-nums">{brl(subtotal)}</span>
          </div>
          <button
            onClick={onClose}
            disabled={cart.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-semibold text-white disabled:opacity-40"
            style={{ background: BLUE }}
          >
            {t.closeOrder}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Fechamento                                                          */
/* ------------------------------------------------------------------ */

function Checkout(props: {
  t: T;
  L: "pt" | "en";
  cart: CartLine[];
  step: number;
  setStep: (s: number) => void;
  payment: Payment;
  setPayment: (p: Payment) => void;
  freight: Freight;
  setFreight: (f: Freight) => void;
  discount: number;
  setDiscount: (d: number) => void;
  discountOver: boolean;
  discountApproved: boolean;
  requestApproval: () => void;
  showTransport: boolean;
  setShowTransport: (v: boolean) => void;
  showNotes: boolean;
  setShowNotes: (v: boolean) => void;
  ncmItem?: Part;
  fixNcm: () => void;
  pendingCount: number;
  emitted: boolean;
  emit: () => void;
  newSale: () => void;
  toCounter: () => void;
  subtotal: number;
  discountValue: number;
  freightValue: number;
  total: number;
  cartCount: number;
}) {
  const { t, L, step, setStep } = props;

  if (props.cart.length === 0 && !props.emitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <ShoppingCart className="h-8 w-8 text-[#94A3B8]" />
        <p className="max-w-xs text-[14px] text-[#475569]">{t.emptyOrder}</p>
        <button onClick={props.toCounter} className="rounded-xl px-4 py-2 text-[13px] font-semibold text-white" style={{ background: BLUE }}>
          {t.toCounter}
        </button>
      </div>
    );
  }

  if (props.emitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7]">
          <Check className="h-7 w-7 text-[#0F7A4F]" />
        </span>
        <p className="text-[20px] font-semibold">{t.emitted}</p>
        <p className="text-[14px] text-[#475569]">{t.emittedSub("#48213")}</p>
        <p className="text-[24px] font-semibold tabular-nums">{brl(props.total)}</p>
        <button onClick={props.newSale} className="mt-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold text-white" style={{ background: BLUE }}>
          {t.newSale}
        </button>
      </div>
    );
  }

  const creditOk = props.payment !== "boleto" || props.total <= CUSTOMER.creditLimit;

  return (
    <div className="flex h-full">
      <div className="flex min-w-0 flex-1 flex-col">
        {/* stepper */}
        <div className="flex items-center gap-2 border-b border-[#E3E7EC] bg-white px-6 py-4">
          {t.steps.map((label, i) => {
            const n = i + 1;
            const done = step > n;
            const on = step === n;
            return (
              <div key={label} className="flex items-center gap-2">
                {i > 0 && <span className={`h-px w-10 ${step > i ? "bg-[#2F6FE4]" : "bg-[#D7DDE4]"}`} />}
                <button onClick={() => setStep(n)} className="flex items-center gap-2" aria-current={on ? "step" : undefined}>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold ${
                      on || done ? "text-white" : "bg-[#EEF1F4] text-[#64748B]"
                    }`}
                    style={on || done ? { background: done ? "#0F7A4F" : BLUE } : undefined}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : n}
                  </span>
                  <span className={`text-[13px] ${on ? "font-semibold" : "text-[#64748B]"}`}>{label}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {step === 1 && (
            <>
              <Card title={t.customer}>
                <p className="text-[16px] font-semibold">{CUSTOMER.name}</p>
                <p className="text-[13px] text-[#64748B]">
                  CNPJ {CUSTOMER.doc} · {CUSTOMER.city}
                </p>
              </Card>
              <Card title={t.credit}>
                <div className="flex items-center justify-between">
                  <p className="text-[20px] font-semibold tabular-nums">{brl(CUSTOMER.creditLimit)}</p>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                      creditOk ? "bg-[#DCFCE7] text-[#0F7A4F]" : "bg-[#FEF3C7] text-[#92400E]"
                    }`}
                  >
                    {creditOk ? <ShieldCheck className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                    {creditOk ? t.creditOk : t.creditOver}
                  </span>
                </div>
              </Card>
            </>
          )}

          {step === 2 && (
            <>
              <Card title={t.payment}>
                <Segmented
                  options={(["pix", "boleto", "cartao"] as Payment[]).map((p) => ({ id: p, label: t.payments[p] }))}
                  value={props.payment}
                  onChange={(v) => props.setPayment(v as Payment)}
                />
              </Card>
              <Card title={t.freight}>
                <Segmented
                  options={(["retira", "entrega"] as Freight[]).map((f) => ({
                    id: f,
                    label: f === "entrega" ? `${t.freights[f]} · ${brl(DELIVERY_FEE)}` : t.freights[f],
                  }))}
                  value={props.freight}
                  onChange={(v) => props.setFreight(v as Freight)}
                />
              </Card>
              <Card title={t.discount}>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-lg bg-white ring-1 ring-[#D7DDE4]">
                    <button onClick={() => props.setDiscount(Math.max(0, props.discount - 1))} className="p-2" aria-label="-">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center text-[15px] font-semibold tabular-nums">{props.discount}%</span>
                    <button onClick={() => props.setDiscount(Math.min(20, props.discount + 1))} className="p-2" aria-label="+">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-[13px] text-[#64748B]">− {brl(props.discountValue)}</span>
                  {props.discountApproved && props.discount > DISCOUNT_LIMIT && (
                    <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[12px] font-semibold text-[#0F7A4F]">
                      <Check className="h-3.5 w-3.5" />
                      {t.approved}
                    </span>
                  )}
                </div>
                {props.discountOver && (
                  <div className="mt-3 flex items-center gap-3 rounded-lg bg-[#FEF3C7] px-3 py-2.5 text-[13px] text-[#92400E]">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span className="flex-1">{t.discountOver(DISCOUNT_LIMIT)}</span>
                    <button onClick={props.requestApproval} className="rounded-md bg-[#92400E] px-2.5 py-1 text-[12px] font-semibold text-white">
                      {t.requestApproval}
                    </button>
                  </div>
                )}
              </Card>
              <Collapsible open={props.showTransport} onToggle={() => props.setShowTransport(!props.showTransport)} label={t.transport} optional={t.optional} icon={Truck}>
                <div className="grid grid-cols-3 gap-3">
                  {t.transportFields.map((f) => (
                    <input key={f} placeholder={f} className="h-9 rounded-lg bg-white px-3 text-[13px] ring-1 ring-[#D7DDE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6FE4]" />
                  ))}
                </div>
              </Collapsible>
            </>
          )}

          {step === 3 && (
            <>
              <Card title={t.fiscalCheck}>
                <ul className="space-y-2.5">
                  <Check1 ok label={t.fiscalCustomer} />
                  <Check1 ok label={t.fiscalCfop} />
                  {props.ncmItem ? (
                    <Check1 ok={false} label={t.fiscalNcm(`${props.ncmItem.code} (${props.ncmItem.name[L]})`)} action={t.fix} onAction={props.fixNcm} />
                  ) : (
                    <Check1 ok label={t.fiscalNcmOk} />
                  )}
                  {props.discountOver ? (
                    <Check1 ok={false} label={t.fiscalDiscount} action={t.goStep2} onAction={() => setStep(2)} />
                  ) : (
                    <Check1 ok label={t.fiscalDiscountOk} />
                  )}
                </ul>
              </Card>
              <Collapsible open={props.showNotes} onToggle={() => props.setShowNotes(!props.showNotes)} label={t.notes} optional={t.optional} icon={FileText}>
                <textarea
                  placeholder={t.notesPh}
                  rows={2}
                  className="w-full rounded-lg bg-white px-3 py-2 text-[13px] ring-1 ring-[#D7DDE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6FE4]"
                />
              </Collapsible>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 border-t border-[#E3E7EC] bg-white px-6 py-3.5">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="rounded-xl px-4 py-2.5 text-[13px] font-medium text-[#475569] ring-1 ring-[#D7DDE4]">
              {t.back}
            </button>
          )}
          {step === 3 && (
            <span className={`text-[13px] font-medium ${props.pendingCount ? "text-[#B42318]" : "text-[#0F7A4F]"}`}>
              {props.pendingCount ? t.pending(props.pendingCount) : t.ready}
            </span>
          )}
          <span className="ml-auto" />
          {step < 3 ? (
            <button onClick={() => setStep(step + 1)} className="rounded-xl px-5 py-2.5 text-[13px] font-semibold text-white" style={{ background: BLUE }}>
              {t.next}
            </button>
          ) : (
            <button
              onClick={props.emit}
              disabled={props.pendingCount > 0}
              className="rounded-xl px-5 py-2.5 text-[13px] font-semibold text-white disabled:opacity-40"
              style={{ background: BLUE }}
            >
              {t.emit}
            </button>
          )}
        </div>
      </div>

      {/* summary */}
      <aside className="flex w-[300px] shrink-0 flex-col border-l border-[#E3E7EC] bg-white">
        <div className="border-b border-[#E3E7EC] px-4 py-3.5">
          <p className="text-[14px] font-semibold">{t.summary}</p>
          <p className="text-[12px] text-[#64748B]">
            {CUSTOMER.name} · {t.items(props.cartCount)}
          </p>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2">
          {props.cart.map((l) => {
            const p = part(l.id);
            return (
              <div key={l.id} className="flex items-start justify-between gap-2 border-b border-[#EEF1F4] py-2.5 text-[12.5px] last:border-b-0">
                <span className="min-w-0">
                  <span className="block truncate font-medium">{p.name[L]}</span>
                  <span className="text-[#94A3B8]">
                    {l.qty} × {brl(p.price)}
                  </span>
                </span>
                {p.missingNcm && props.ncmItem && <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#B42318]" aria-label="NCM" />}
              </div>
            );
          })}
        </div>
        <dl className="space-y-1.5 border-t border-[#E3E7EC] p-4 text-[13px]">
          <Row label={t.subtotal} value={brl(props.subtotal)} />
          <Row label={`${t.discount} (${props.discount}%)`} value={`− ${brl(props.discountValue)}`} warn={props.discountOver} />
          <Row label={t.freightLabel} value={brl(props.freightValue)} />
          <div className="flex items-baseline justify-between border-t border-[#EEF1F4] pt-2">
            <dt className="font-semibold">{t.total}</dt>
            <dd className="text-[22px] font-semibold tabular-nums">{brl(props.total)}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl bg-white p-4 ring-1 ring-[#E3E7EC]">
      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">{title}</p>
      {children}
    </section>
  );
}

function Segmented({
  options,
  value,
  onChange,
}: {
  options: { id: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          aria-pressed={value === o.id}
          className={`rounded-lg px-3.5 py-2 text-[13px] font-medium ring-1 ${
            value === o.id ? "bg-[#E8EEF9] ring-[#2F6FE4]" : "bg-white text-[#475569] ring-[#D7DDE4]"
          }`}
          style={value === o.id ? { color: BLUE } : undefined}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Collapsible({
  open,
  onToggle,
  label,
  optional,
  icon: Icon,
  children,
}: {
  open: boolean;
  onToggle: () => void;
  label: string;
  optional: string;
  icon: typeof Truck;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl bg-white ring-1 ring-[#E3E7EC]">
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-[13px]">
        <Icon className="h-4 w-4 text-[#64748B]" />
        <span className="font-medium">{label}</span>
        <span className="text-[#94A3B8]">· {optional}</span>
        <ChevronDown className={`ml-auto h-4 w-4 text-[#94A3B8] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </section>
  );
}

function Check1({ ok, label, action, onAction }: { ok: boolean; label: string; action?: string; onAction?: () => void }) {
  return (
    <li className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] ${ok ? "" : "bg-[#FEE4E2]"}`}>
      {ok ? <Check className="h-4 w-4 shrink-0 text-[#0F7A4F]" /> : <AlertTriangle className="h-4 w-4 shrink-0 text-[#B42318]" />}
      <span className={`flex-1 ${ok ? "text-[#334155]" : "font-medium text-[#7A271A]"}`}>{label}</span>
      {!ok && action && (
        <button onClick={onAction} className="rounded-md bg-[#B42318] px-2.5 py-1 text-[12px] font-semibold text-white">
          {action}
        </button>
      )}
    </li>
  );
}

function Row({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="flex items-baseline justify-between">
      <dt className={warn ? "text-[#B45309]" : "text-[#64748B]"}>{label}</dt>
      <dd className={`tabular-nums ${warn ? "text-[#B45309]" : ""}`}>{value}</dd>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Compras                                                             */
/* ------------------------------------------------------------------ */

function Purchasing({
  t,
  L,
  chip,
  setChip,
  rows,
  qty,
  changeQty,
  orderTotal,
  needsApproval,
  approval,
  submit,
  approve,
}: {
  t: T;
  L: "pt" | "en";
  chip: "all" | "critical" | "below";
  setChip: (c: "all" | "critical" | "below") => void;
  rows: Part[];
  qty: Record<string, number>;
  changeQty: (id: string, v: number) => void;
  orderTotal: number;
  needsApproval: boolean;
  approval: Approval;
  submit: () => void;
  approve: () => void;
}) {
  const counts = {
    all: PARTS.length,
    critical: PARTS.filter((p) => coverageDays(p) < 7).length,
    below: PARTS.filter((p) => p.free < p.min).length,
  };
  const statusColor: Record<Approval, string> = {
    rascunho: "bg-[#EEF1F4] text-[#475569]",
    aguardando: "bg-[#FEF3C7] text-[#92400E]",
    aprovado: "bg-[#DCFCE7] text-[#0F7A4F]",
    gerado: "bg-[#DCFCE7] text-[#0F7A4F]",
  };
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-[#E3E7EC] bg-white px-5 py-3.5">
        <div className="flex gap-2">
          {(["all", "critical", "below"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setChip(c)}
              aria-pressed={chip === c}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 ${
                chip === c ? "text-white ring-transparent" : "bg-white text-[#475569] ring-[#D7DDE4]"
              }`}
              style={chip === c ? { background: c === "critical" ? "#B42318" : BLUE } : undefined}
            >
              {t.chips[c]}
              <span className={`rounded-full px-1.5 text-[11px] ${chip === c ? "bg-white/25" : "bg-[#EEF1F4]"}`}>{counts[c]}</span>
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${statusColor[approval]}`}>{t.status[approval]}</span>
          <div className="text-right">
            <p className="text-[11px] text-[#64748B]">{t.orderTotal}</p>
            <p className={`text-[18px] font-semibold tabular-nums ${needsApproval ? "text-[#B45309]" : ""}`}>{brl(orderTotal)}</p>
          </div>
          {approval === "aguardando" ? (
            <button onClick={approve} className="rounded-xl px-4 py-2.5 text-[13px] font-semibold text-[#92400E] ring-1 ring-[#F59E0B]">
              {t.simulateApprove}
            </button>
          ) : (
            <button
              onClick={submit}
              disabled={approval === "gerado" || approval === "aprovado" || orderTotal === 0}
              className="rounded-xl px-4 py-2.5 text-[13px] font-semibold text-white disabled:opacity-40"
              style={{ background: needsApproval ? "#B45309" : BLUE }}
            >
              {needsApproval ? t.sendApproval : t.send}
            </button>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-3">
        <div className="overflow-hidden rounded-xl bg-white ring-1 ring-[#E3E7EC]">
          <div className="grid grid-cols-[1.6fr_110px_90px_80px_1.2fr_110px_90px_110px] gap-3 border-b border-[#E3E7EC] bg-[#F8FAFC] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            <span>{t.colPart}</span>
            <span>{t.colStock}</span>
            <span>{t.colLasts}</span>
            <span className="text-right">{t.colMonthly}</span>
            <span>{t.colSupplier}</span>
            <span>{t.colQty}</span>
            <span className="text-right">{t.colCost}</span>
            <span className="text-right">{t.colSub}</span>
          </div>
          {rows.map((p) => {
            const d = coverageDays(p);
            const tone = d < 7 ? "bg-[#FEE4E2] text-[#B42318]" : d < 15 ? "bg-[#FEF3C7] text-[#92400E]" : "bg-[#DCFCE7] text-[#0F7A4F]";
            const below = p.free < p.min;
            return (
              <div
                key={p.id}
                className="grid grid-cols-[1.6fr_110px_90px_80px_1.2fr_110px_90px_110px] items-center gap-3 border-b border-[#EEF1F4] px-4 py-2.5 text-[13px] last:border-b-0"
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{p.name[L]}</span>
                  <span className="font-mono text-[11.5px] text-[#64748B]">{p.code}</span>
                </span>
                <span className="tabular-nums">
                  <span className={below ? "font-semibold text-[#B42318]" : ""}>{p.free}</span>
                  <span className="text-[#94A3B8]"> / {p.min}</span>
                </span>
                <span>
                  <span className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold tabular-nums ${tone}`}>{t.days(d)}</span>
                </span>
                <span className="text-right tabular-nums">{p.monthly}</span>
                <span className="min-w-0">
                  <span className="block truncate">{p.supplier}</span>
                  <span className="text-[11.5px] text-[#64748B]">{t.lead(p.leadDays)}</span>
                </span>
                <span>
                  <input
                    type="number"
                    min={0}
                    value={qty[p.id] ?? 0}
                    onChange={(e) => changeQty(p.id, Number(e.target.value))}
                    aria-label={`${t.colQty} ${p.code}`}
                    className="h-8 w-20 rounded-lg bg-white px-2 text-right text-[13px] tabular-nums ring-1 ring-[#D7DDE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6FE4]"
                  />
                </span>
                <span className="text-right tabular-nums text-[#475569]">{brl(p.cost)}</span>
                <span className="text-right font-semibold tabular-nums">{brl((qty[p.id] ?? 0) * p.cost)}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 flex items-center gap-2 text-[12.5px] text-[#64748B]">
          <ShieldCheck className="h-4 w-4" />
          {t.approvalRule(brl(APPROVAL_LIMIT))}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Antes (tela legada)                                                 */
/* ------------------------------------------------------------------ */

function Legacy({
  module,
  t,
  cart,
  legacyError,
  setLegacyError,
  subtotal,
}: {
  module: Module;
  t: T;
  cart: CartLine[];
  legacyError: boolean;
  setLegacyError: (v: boolean) => void;
  subtotal: number;
}) {
  const field = "h-[18px] border border-[#8E98A3] bg-white px-1 text-[10px]";
  const head = "border border-[#AAB2BB] bg-[#DDE1E6] px-1 py-0.5 text-left font-semibold";
  const cell = "border border-[#D0D5DB] px-1 py-0.5";

  const titles: Record<Module, string> = {
    balcao: "PDV001 - Consulta de Produtos / Venda Balcão",
    fechamento: "FAT020 - Finalização de Pedido / Emissão NF-e",
    compras: "COM045 - Sugestão de Compras (Cálculo por Giro)",
  };

  return (
    <div className="flex h-full flex-col bg-[#C9CED4] font-[Tahoma,Verdana,sans-serif] text-[10.5px] text-[#111]">
      <div className="flex h-7 shrink-0 items-center gap-2 bg-gradient-to-b from-[#5A7AA6] to-[#3C5A86] px-2 text-[11px] font-bold text-white">
        <span>ALFA ERP v7</span>
        <span className="font-normal opacity-80">— {titles[module]}</span>
        <span className="ml-auto flex gap-1">
          {["_", "□", "×"].map((s) => (
            <span key={s} className="flex h-4 w-5 items-center justify-center border border-white/50 bg-white/15 text-[10px]">
              {s}
            </span>
          ))}
        </span>
      </div>
      <div className="flex h-6 shrink-0 items-center gap-3 border-b border-[#9AA3AD] bg-[#E5E8EC] px-2 text-[10.5px]">
        {["Arquivo", "Cadastros", "Vendas", "Faturamento", "Estoque", "Compras", "Financeiro", "Fiscal", "Relatórios", "Utilitários", "Ajuda"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      {module === "balcao" && (
        <div className="flex min-h-0 flex-1 flex-col gap-1.5 p-2">
          <fieldset className="grid grid-cols-9 gap-1 border border-[#8E98A3] bg-[#E5E8EC] p-1.5">
            <legend className="px-1 font-bold">Pesquisa</legend>
            {["Cód.", "Ref. Fab.", "Ref. Orig.", "Aplic.", "Marca", "Grupo", "Subgr.", "Depós.", "Fornec."].map((f) => (
              <label key={f} className="flex flex-col gap-0.5">
                {f}
                <input className={field} aria-label={f} />
              </label>
            ))}
          </fieldset>
          <div className="min-h-0 flex-1 overflow-auto border border-[#8E98A3] bg-white">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["Cód.", "Descrição", "Marca", "Aplic.", "Est.", "Un", "Pr. Venda", "Ações"].map((h) => (
                    <th key={h} className={head}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PARTS.map((p, i) => (
                  <tr key={p.id} className={i === 0 ? "bg-[#316AC5] text-white" : i % 2 ? "bg-[#F2F4F6]" : ""}>
                    <td className={cell}>{p.code}</td>
                    <td className={`${cell} uppercase`}>{normalize(p.name.pt).slice(0, 26)}</td>
                    <td className={`${cell} uppercase`}>{p.brand}</td>
                    <td className={`${cell} uppercase`}>{p.fitment.split("·")[0].slice(0, 18)}</td>
                    <td className={`${cell} text-right`}>{p.free + p.reserved}</td>
                    <td className={cell}>PC</td>
                    <td className={`${cell} text-right`}>{p.price.toFixed(2).replace(".", ",")}</td>
                    <td className={cell}>
                      <span className="flex gap-[3px]" title={t.legacyIcons}>
                        {Array.from({ length: 11 }).map((_, k) => (
                          <span key={k} className="h-[9px] w-[9px] border border-[#6B7280] bg-[#D1D5DB]" />
                        ))}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-1.5">
            {["F3 Incluir", "F4 Alterar", "F5 Similar", "F6 Reserva", "F7 Filiais", "F8 Kardex", "F9 Pedido", "F10 Sair"].map((b) => (
              <span key={b} className="border border-[#6B7280] bg-[#E5E8EC] px-2 py-0.5">
                {b}
              </span>
            ))}
          </div>
        </div>
      )}

      {module === "fechamento" && (
        <div className="relative grid min-h-0 flex-1 grid-cols-4 content-start gap-1.5 p-2">
          {[
            ["Cliente", ["Cód.", "Razão Social", "CNPJ", "IE", "Cond."]],
            ["Pagamento", ["Forma", "Parc.", "Venc.", "Banco", "Carteira"]],
            ["Desconto", ["% Desc.", "Vlr. Desc.", "Acrésc.", "Senha Lib."]],
            ["Frete", ["Modal.", "Transp.", "Vlr. Frete", "UF Placa"]],
            ["Veículo", ["Placa", "RNTC", "Peso Bruto", "Peso Líq."]],
            ["Volumes", ["Qtde", "Espécie", "Marca", "Numeração"]],
            ["Fiscal", ["CFOP", "Nat. Op.", "Série", "Modelo", "Ind. Pres."]],
            ["Obs. NF", ["Inf. Compl.", "Inf. Fisco"]],
          ].map(([title, fields]) => (
            <fieldset key={title as string} className="flex flex-col gap-1 border border-[#8E98A3] bg-[#E5E8EC] p-1.5">
              <legend className="px-1 font-bold">{title as string}</legend>
              {(fields as string[]).map((f) => (
                <label key={f} className="grid grid-cols-[64px_1fr] items-center gap-1">
                  {f}
                  <input className={field} aria-label={f} defaultValue={f === "Razão Social" ? "OFICINA BOA VISTA LTDA" : f === "% Desc." ? "5,00" : f === "CFOP" ? "5102" : ""} />
                </label>
              ))}
            </fieldset>
          ))}
          <div className="absolute inset-x-2 bottom-2 flex items-center gap-2 border border-[#8E98A3] bg-[#E5E8EC] p-1.5">
            <span>Itens: {cart.length}</span>
            <span className="ml-4">Total Prod.: {subtotal.toFixed(2).replace(".", ",")}</span>
            <button onClick={() => setLegacyError(true)} className="ml-auto border border-[#6B7280] bg-[#E5E8EC] px-3 py-0.5 font-bold hover:bg-white">
              {t.legacyEmit}
            </button>
            <span className="border border-[#6B7280] bg-[#E5E8EC] px-3 py-0.5">Cancelar</span>
          </div>
          {legacyError && (
            <div className="absolute left-1/2 top-1/2 w-[360px] -translate-x-1/2 -translate-y-1/2 border border-[#3C5A86] bg-[#E5E8EC] shadow-[4px_4px_0_rgba(0,0,0,0.25)]">
              <div className="bg-[#3C5A86] px-2 py-1 font-bold text-white">{t.legacyErrorTitle}</div>
              <div className="flex gap-3 p-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C62828] font-bold text-white">×</span>
                <p>{t.legacyError}</p>
              </div>
              <div className="flex justify-end p-2">
                <button onClick={() => setLegacyError(false)} className="border border-[#6B7280] bg-white px-4 py-0.5">
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {module === "compras" && (
        <div className="flex min-h-0 flex-1 flex-col gap-1.5 p-2">
          <fieldset className="grid grid-cols-11 gap-1 border border-[#8E98A3] bg-[#E5E8EC] p-1.5">
            <legend className="px-1 font-bold">Parâmetros</legend>
            {["Emp.", "Filial", "Depós.", "Grupo", "Subgr.", "Marca", "Fornec.", "Comprador", "Curva", "Linha", "Família", "Dt. Ini.", "Dt. Fim", "Dias Cob.", "Méd. Meses", "Lead", "Seg. %", "Arred.", "Situação", "Tipo", "Classe", "Origem"].map((f) => (
              <label key={f} className="flex flex-col gap-0.5">
                {f}
                <input className={field} aria-label={f} />
              </label>
            ))}
          </fieldset>
          <div className="min-h-0 flex-1 overflow-auto border border-[#8E98A3] bg-white">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["Cód.", "Desc.", "Un", "Est", "Res", "Mín", "Máx", "VDA", "MED", "MC", "MA", "MV", "Sug", "Forn."].map((h) => (
                    <th key={h} className={head}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PARTS.map((p, i) => (
                  <tr key={p.id} className={i % 2 ? "bg-[#F2F4F6]" : ""}>
                    <td className={cell}>{p.code}</td>
                    <td className={`${cell} uppercase`}>{normalize(p.name.pt).slice(0, 20)}</td>
                    <td className={cell}>PC</td>
                    <td className={`${cell} text-right`}>{p.free + p.reserved}</td>
                    <td className={`${cell} text-right`}>{p.reserved}</td>
                    <td className={`${cell} text-right`}>{p.min}</td>
                    <td className={`${cell} text-right`}>{p.min * 3}</td>
                    <td className={`${cell} text-right`}>{p.monthly}</td>
                    <td className={`${cell} text-right`}>{(p.monthly / 30).toFixed(2).replace(".", ",")}</td>
                    <td className={`${cell} text-right`}>{Math.round(p.monthly * 0.9)}</td>
                    <td className={`${cell} text-right`}>{Math.round(p.monthly * 1.1)}</td>
                    <td className={`${cell} text-right`}>{Math.round(p.monthly * 0.95)}</td>
                    <td className={`${cell} text-right`}>{p.suggested}</td>
                    <td className={cell}>{String(PARTS.indexOf(p) + 101).padStart(5, "0")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-1.5">
            {["Calcular", "Gerar OC", t.legacyExport, "Imprimir", "Sair"].map((b) => (
              <span key={b} className="border border-[#6B7280] bg-[#E5E8EC] px-2 py-0.5">
                {b}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
