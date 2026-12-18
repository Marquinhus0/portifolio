"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  ShoppingCart,
  SlidersHorizontal,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ArrowRight,
  PackageCheck,
  CreditCard,
  Truck,
  FileCheck2,
  Sparkles,
  Plus,
  Minus,
  Trash2,
  Eye,
  ShieldCheck,
  ShieldAlert,
  Building2,
  Info,
  Check,
} from "lucide-react";

type ErpModuleTab = "balcao" | "fechamento" | "compras";
type ViewVariant = "depois" | "antes";
type CheckoutValidationMode = "valid" | "fiscal_error" | "credit_limit";

interface MockSku {
  id: string;
  code: string;
  oemCode: string;
  equivalentCode: string;
  name: string;
  brand: string;
  application: string;
  warehouse: string;
  secondaryWarehouseStock: number;
  stock: number;
  reserved: number;
  minStock: number;
  price: number;
  maxDiscountPct: number;
  coverageDays: number;
  monthlyTurnover: number;
  suggestedQty: number;
  unitCost: number;
  supplierName: string;
  supplierLeadTimeDays: number;
  ncm: string;
  cfop: string;
}

const SYNTHETIC_SKUS: MockSku[] = [
  {
    id: "sku-101",
    code: "AP-4420-D",
    oemCode: "OEM 2H0-141-015",
    equivalentCode: "EQV LUK-6243",
    name: "Kit Embreagem Reforçada 240mm Heavy-Duty",
    brand: "SACHS • LINHA DIESEL",
    application: "Utilitários Diesel 2.8 Turbo • 2018-2024",
    warehouse: "CD-01 Matriz",
    secondaryWarehouseStock: 6,
    stock: 18,
    reserved: 3,
    minStock: 15,
    price: 1240.0,
    maxDiscountPct: 8,
    coverageDays: 4,
    monthlyTurnover: 42,
    suggestedQty: 24,
    unitCost: 890.0,
    supplierName: "ZF Aftermarket Distribuidora",
    supplierLeadTimeDays: 5,
    ncm: "8708.93.00",
    cfop: "5.405",
  },
  {
    id: "sku-102",
    code: "AP-8812-K",
    oemCode: "OEM 5U0-941-006",
    equivalentCode: "EQV ARTEB-0482",
    name: "Conjunto Óptico Principal Bifocal Direito",
    brand: "HELLA AUTOMOTIVE",
    application: "Frota Leve Série F / Urbano • 2020-2025",
    warehouse: "CD-01 Matriz",
    secondaryWarehouseStock: 12,
    stock: 42,
    reserved: 6,
    minStock: 12,
    price: 685.5,
    maxDiscountPct: 10,
    coverageDays: 19,
    monthlyTurnover: 28,
    suggestedQty: 8,
    unitCost: 470.0,
    supplierName: "Hella Brasil Suprimentos",
    supplierLeadTimeDays: 7,
    ncm: "8512.20.11",
    cfop: "5.102",
  },
  {
    id: "sku-103",
    code: "AP-2190-F",
    oemCode: "OEM 7X0-698-151",
    equivalentCode: "EQV COBREQ-N241",
    name: "Jogo de Pastilhas Cerâmicas Dianteiras ABS",
    brand: "FRAS-LE PRO",
    application: "Vans e Furgões 3.5T • Linha Comercial",
    warehouse: "CD-02 Filial Sul",
    secondaryWarehouseStock: 14,
    stock: 5,
    reserved: 2,
    minStock: 20,
    price: 318.9,
    maxDiscountPct: 6,
    coverageDays: 3,
    monthlyTurnover: 65,
    suggestedQty: 40,
    unitCost: 205.0,
    supplierName: "Randoncorp / Fras-le B2B",
    supplierLeadTimeDays: 4,
    ncm: "6813.81.10",
    cfop: "5.405",
  },
  {
    id: "sku-104",
    code: "AP-6075-A",
    oemCode: "OEM 9C4-513-029",
    equivalentCode: "EQV COFAP-GB48",
    name: "Amortecedor Hidráulico Pressurizado Eixo Traseiro",
    brand: "NAKATA IND.",
    application: "Caminhões Leves 6T-9T • Eixo Simples",
    warehouse: "CD-01 Matriz",
    secondaryWarehouseStock: 4,
    stock: 29,
    reserved: 0,
    minStock: 10,
    price: 540.0,
    maxDiscountPct: 8,
    coverageDays: 11,
    monthlyTurnover: 31,
    suggestedQty: 12,
    unitCost: 375.0,
    supplierName: "Nakata Automotiva S.A.",
    supplierLeadTimeDays: 6,
    ncm: "8708.80.00",
    cfop: "5.405",
  },
];

const DIAGNOSTIC_POINTS: Record<
  ErpModuleTab,
  {
    title: string;
    legacyIssues: string[];
    redesignDecisions: string[];
    annotations: { code: string; label: string; detail: string }[];
  }
> = {
  balcao: {
    title: "Frente A: Balcão e Pesquisa de Vendas",
    legacyIssues: [
      "9 campos de busca separados obrigavam o vendedor a procurar onde digitar cada informação.",
      "11 ícones pequenos sem nome abaixo do preço dificultavam o uso por quem estava aprendendo.",
      "Faltava clareza para diferenciar estoque livre para venda de itens já reservados.",
    ],
    redesignDecisions: [
      "Uma única barra de pesquisa (código, referência ou veículo), deixando filtros extras recolhidos.",
      "Informação clara: estoque livre vs. reservado em destaque, desconto máximo permitido e botão para ver peças similares.",
      "Carrinho fixo na lateral para acompanhar o pedido sem precisar trocar de tela.",
    ],
    annotations: [
      {
        code: "[A1]",
        label: "Busca Única + Filtros Simples",
        detail: "Troca 9 campos separados por 1 busca inteligente com filtro rápido por depósito.",
      },
      {
        code: "[A2]",
        label: "Estoque Real e Dados de Venda",
        detail: "Mostra o que está livre vs. reservado, o código original e o desconto permitido.",
      },
      {
        code: "[A3]",
        label: "Carrinho Sempre Visível",
        detail: "O vendedor monta o orçamento vendo o total na hora e já avança para fechar.",
      },
    ],
  },
  fechamento: {
    title: "Frente B: Fechamento de Pedido",
    legacyIssues: [
      "Uma janela única misturava 8 blocos diferentes (desconto, pagamento, frete, placa e dados fiscais).",
      "Erros de cadastro fiscal ou desconto acima do limite só apareciam na hora de emitir a nota.",
      "Campos pouco usados ocupavam o mesmo espaço do valor total do pedido.",
    ],
    redesignDecisions: [
      "Divisão em 3 passos simples: 1. Cliente e Crédito → 2. Pagamento e Frete → 3. Fiscal e Confirmação.",
      "Aviso antes do erro: o sistema confere regras fiscais e limites de desconto antes de enviar a nota.",
      "Resumo do pedido fixo na direita, mostrando descontos e frete atualizados na hora.",
    ],
    annotations: [
      {
        code: "[B1]",
        label: "Fechamento em 3 Passos",
        detail: "Organiza o preenchimento em uma ordem natural e sem poluição visual.",
      },
      {
        code: "[B2]",
        label: "Avisos Claros Antes de Emitir",
        detail: "Mostra na hora se falta algum dado fiscal ou se o desconto pede liberação do gerente.",
      },
      {
        code: "[B3]",
        label: "Resumo Fixo na Lateral",
        detail: "Deixa subtotal, desconto, frete e status da nota sempre à vista.",
      },
    ],
  },
  compras: {
    title: "Frente C: Sugestão de Compras",
    legacyIssues: [
      "Mais de 22 filtros espalhados no topo da tela sem indicar o que era urgente comprar.",
      "Tabela cheia de siglas difíceis (VDA, MED, MC, MA, MV) e sem mostrar o fornecedor na mesma linha.",
      "O comprador precisava sair da tela para checar prazos de entrega e pedir aprovação.",
    ],
    redesignDecisions: [
      "Atalhos diretos para o que importa: itens acabando (< 7 dias) e abaixo do estoque mínimo.",
      "Tabela fácil de ler com estoque atual, venda mensal, fornecedor, prazo de entrega e quantidade editável.",
      "Aprovação na própria tela, avisando quando o valor do pedido exige liberação da gerência.",
    ],
    annotations: [
      {
        code: "[C1]",
        label: "Filtro Rápido de Urgência",
        detail: "Mostra em 1 clique as peças que podem faltar em menos de 7 dias.",
      },
      {
        code: "[C2]",
        label: "Fornecedor e Prazo na Mesma Linha",
        detail: "Reúne estoque, giro de vendas, fornecedor e prazo de entrega sem abrir outras janelas.",
      },
      {
        code: "[C3]",
        label: "Aprovação de Compra Integrada",
        detail: "Calcula o total do pedido e já encaminha para aprovação quando passa do limite.",
      },
    ],
  },
};

interface ErpBeforeAfterShowcaseProps {
  initialTab?: ErpModuleTab;
}

export default function ErpBeforeAfterShowcase({
  initialTab = "balcao",
}: ErpBeforeAfterShowcaseProps) {
  const [variant, setVariant] = useState<ViewVariant>("depois");
  const [moduleTab, setModuleTab] = useState<ErpModuleTab>(initialTab);
  const [showAnnotations, setShowAnnotations] = useState(true);

  // Frente A: Balcão state
  const [searchQuery, setSearchQuery] = useState("");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [warehouseFilter, setWarehouseFilter] = useState("Todos");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [expandedSkuId, setExpandedSkuId] = useState<string | null>("sku-101");
  const [cart, setCart] = useState<{ sku: MockSku; qty: number }[]>([
    { sku: SYNTHETIC_SKUS[0], qty: 2 },
  ]);

  // Frente B: Fechamento state
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(2);
  const [paymentMethod, setPaymentMethod] = useState<"30_60" | "pix" | "boleto_30">("30_60");
  const [freightMode, setFreightMode] = useState<"RETIRA" | "CIF" | "FOB">("CIF");
  const [showFiscalObs, setShowFiscalObs] = useState(false);
  const [validationMode, setValidationMode] = useState<CheckoutValidationMode>("valid");
  const [orderEmitted, setOrderEmitted] = useState(false);

  // Frente C: Compras state
  const [coverageFilter, setCoverageFilter] = useState<"all" | "critical" | "below_min">("all");
  const [approvalStatus, setApprovalStatus] = useState<"draft" | "pending_manager" | "approved">("draft");
  const [orderQuantities, setOrderQuantities] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    SYNTHETIC_SKUS.forEach((s) => {
      init[s.id] = s.suggestedQty;
    });
    return init;
  });

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);
  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const formatBRL = (val: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(val);

  const filteredSkus = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYNTHETIC_SKUS.filter((s) => {
      const available = s.stock - s.reserved;
      const matchQuery =
        !q ||
        s.code.toLowerCase().includes(q) ||
        s.oemCode.toLowerCase().includes(q) ||
        s.equivalentCode.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.brand.toLowerCase().includes(q) ||
        s.application.toLowerCase().includes(q);
      const matchWh = warehouseFilter === "Todos" || s.warehouse === warehouseFilter;
      const matchStock = !onlyInStock || available > 5;
      return matchQuery && matchWh && matchStock;
    });
  }, [searchQuery, warehouseFilter, onlyInStock]);

  const cartTotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.sku.price * item.qty, 0),
    [cart]
  );

  const discountMultiplier =
    validationMode === "credit_limit" ? 0.85 : paymentMethod === "pix" ? 0.97 : 1;
  const freightFee = freightMode === "CIF" ? 85 : 0;
  const finalTotal = cartTotal * discountMultiplier + freightFee;

  const purchaseSkus = useMemo(() => {
    return SYNTHETIC_SKUS.filter((s) => {
      const available = s.stock - s.reserved;
      if (coverageFilter === "critical") return s.coverageDays < 7;
      if (coverageFilter === "below_min") return available < s.minStock;
      return true;
    });
  }, [coverageFilter]);

  const purchaseTotal = useMemo(() => {
    return SYNTHETIC_SKUS.reduce(
      (sum, s) => sum + (orderQuantities[s.id] || 0) * s.unitCost,
      0
    );
  }, [orderQuantities]);

  const requiresManagerApproval = purchaseTotal > 25000;

  const handleAddToCart = (sku: MockSku) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.sku.id === sku.id);
      if (existing) {
        return prev.map((i) =>
          i.sku.id === sku.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { sku, qty: 1 }];
    });
    setOrderEmitted(false);
    notify(`Peça ${sku.code} adicionada ao carrinho do balcão.`);
  };

  const handleUpdateQty = (skuId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.sku.id === skuId ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
    setOrderEmitted(false);
  };

  const diag = DIAGNOSTIC_POINTS[moduleTab];

  return (
    <div className="border border-[#2C3833] bg-[#121A17] rounded-sm overflow-hidden shadow-[0_12px_36px_rgb(17,26,22,0.06)]">
      {/* Top Identification Banner: Explicit Conceptual & Anonymized Reconstruction Notice */}
      <div className="p-5 sm:p-6 border-b border-[#24302B] bg-[#0B100E] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#0F2A22] text-[#3DDBB0] border border-[#2BB894]/30 font-semibold rounded-sm">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>RECONSTRUÇÃO CONCEITUAL &amp; ANONIMIZADA (NDA-SAFE)</span>
            </span>
            <span className="text-[#8C9C95]">•</span>
            <span className="text-[#BCC8C2] font-medium">
              Dados Sintéticos de Autopeças (Não é captura literal de produção)
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-[#F2F5F3] tracking-tight">
            Comparador Funcional Antes / Depois: 3 Frentes do ERP de Autopeças
          </h3>
        </div>

        {/* Controls: Toggle Annotations + Antes / Depois */}
        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setShowAnnotations(!showAnnotations)}
            className={`px-3 py-2 text-xs font-mono rounded-sm border transition-colors inline-flex items-center gap-1.5 ${
              showAnnotations
                ? "bg-[#0F2A22] text-[#3DDBB0] border-[#2BB894]/40 font-semibold"
                : "bg-[#121A17] text-[#8C9C95] border-[#24302B] hover:text-[#F2F5F3]"
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>{showAnnotations ? "Anotações UI: ON" : "Anotações UI: OFF"}</span>
          </button>

          <div className="flex items-center gap-1 bg-[#121A17] p-1 border border-[#2C3833] rounded-sm">
            <button
              type="button"
              onClick={() => setVariant("antes")}
              className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-all flex items-center gap-1.5 ${
                variant === "antes"
                  ? "bg-[#3A2A0A] text-[#FCD34D] border border-[#F59E0B]/40 font-bold"
                  : "text-[#8C9C95] hover:text-[#F2F5F3]"
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Antes (Legado)</span>
            </button>
            <button
              type="button"
              onClick={() => setVariant("depois")}
              className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider rounded-sm transition-all flex items-center gap-1.5 ${
                variant === "depois"
                  ? "bg-[#0E8F73] text-white font-bold shadow-xs"
                  : "text-[#8C9C95] hover:text-[#F2F5F3]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Depois (Redesign)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3 Independent Fronts Selector Bar */}
      <div className="px-5 sm:px-6 py-3 border-b border-[#24302B] bg-[#121A17] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Três frentes do estudo de caso ERP">
          {[
            { id: "balcao" as ErpModuleTab, label: "Frente A. Balcão e Pesquisa de Vendas" },
            { id: "fechamento" as ErpModuleTab, label: "Frente B. Fechamento de Pedido" },
            { id: "compras" as ErpModuleTab, label: "Frente C. Sugestão de Compras" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={moduleTab === tab.id}
              onClick={() => setModuleTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-mono rounded-sm border transition-colors ${
                moduleTab === tab.id
                  ? "bg-[#0E8F73] text-white border-[#F2F5F3] font-semibold"
                  : "bg-[#0B100E] text-[#BCC8C2] border-[#24302B] hover:border-[#2BB894] hover:text-[#3DDBB0]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {toast && (
          <div className="px-3 py-1.5 bg-[#0F2A22] border border-[#2BB894]/40 text-[#3DDBB0] text-xs font-mono font-medium rounded-sm">
            {toast}
          </div>
        )}
      </div>

      {/* Annotated Callouts Strip (When Enabled) */}
      {showAnnotations && (
        <div className="px-5 sm:px-6 py-3 bg-[#18211D]/75 border-b border-[#24302B] grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {diag.annotations.map((ann) => (
            <div
              key={ann.code}
              className="p-2.5 bg-[#121A17] border border-[#24302B] rounded-sm flex items-start gap-2"
            >
              <span className="px-1.5 py-0.5 bg-[#0E8F73] text-white font-mono text-[10px] font-bold rounded-sm shrink-0">
                {ann.code}
              </span>
              <div>
                <span className="font-semibold text-[#F2F5F3] block">{ann.label}</span>
                <span className="text-[11px] text-[#BCC8C2] leading-snug">{ann.detail}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Interactive ERP Stage */}
      <div className="p-4 sm:p-6 bg-[#E8EFEB]/60">
        {/* ============================================================== */}
        {/* VARIANT: ANTES (RECONSTRUÇÃO ESTRUTURAL DO PADRÃO LEGADO)      */}
        {/* ============================================================== */}
        {variant === "antes" && (
          <div className="bg-[#f1f3f6] text-[#1f2937] border border-slate-300 rounded-sm overflow-hidden shadow-inner font-sans">
            <div className="bg-[#1e4d7b] text-white px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 font-semibold">
                <span className="bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded-sm text-[10px]">
                  ANTES • INTERFACE LEGADA RECONSTRUÍDA
                </span>
                <span className="opacity-90">
                  CADASTRO • COMPRAS • ESTOQUE • BALCÃO • FATURAMENTO • FISCAL
                </span>
              </div>
              <span className="text-[10px] font-mono opacity-85">
                Reconstrução Conceitual Anonimizada (NDA-Safe)
              </span>
            </div>

            {moduleTab === "balcao" && (
              <div className="p-4 space-y-3 text-xs">
                <div className="bg-[#121A17] border border-slate-300 p-2.5 space-y-2">
                  <div className="text-[11px] font-bold text-[#1e4d7b]">
                    Pesquisa de Peças (9 campos simultâneos obrigando varredura manual)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-9 gap-1.5 text-[10px]">
                    {[
                      "Cod/GTIN",
                      "Tipo",
                      "Sub Desc.",
                      "Aplicação",
                      "Cod. OEM",
                      "Marca",
                      "Cod. Antigo",
                      "Conversão",
                      "Ano Mod.",
                    ].map((lbl) => (
                      <div key={lbl}>
                        <label className="block text-slate-500">{lbl}:</label>
                        <input
                          readOnly
                          placeholder="..."
                          className="w-full border border-slate-300 bg-slate-50 px-1.5 py-1 text-[10px]"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-end gap-1.5 pt-1">
                    <span className="text-[10px] text-slate-600 mr-2">○ Sem Similar</span>
                    <button
                      type="button"
                      onClick={() =>
                        notify("Legado: múltiplos campos isolados atrasam a busca por aplicação no balcão.")
                      }
                      className="px-3 py-1 bg-[#2563eb] text-white text-[11px] rounded-sm"
                    >
                      Buscar
                    </button>
                    <button
                      type="button"
                      className="px-3 py-1 bg-slate-200 text-slate-700 text-[11px] rounded-sm"
                    >
                      Limpar
                    </button>
                  </div>
                </div>

                {SYNTHETIC_SKUS.slice(0, 2).map((sku) => (
                  <div
                    key={sku.id}
                    className="bg-[#121A17] border border-slate-300 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="font-bold text-slate-800">
                        {sku.name} ({sku.code})
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          readOnly
                          value={sku.price.toFixed(2)}
                          className="w-20 border border-slate-300 px-1.5 py-0.5 text-right bg-slate-50"
                        />
                        <input
                          readOnly
                          value="0,00"
                          className="w-14 border border-slate-300 px-1.5 py-0.5 text-right bg-slate-50"
                        />
                        <input
                          readOnly
                          value="1"
                          className="w-10 border border-slate-300 px-1.5 py-0.5 text-center bg-slate-50"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            notify("Legado: sem carrinho persistente visível e com 11 ícones sem legenda.")
                          }
                          className="px-2.5 py-1 bg-[#16a34a] text-white font-semibold rounded-sm"
                        >
                          Vender
                        </button>
                        <span className="text-[10px] text-blue-700 font-bold">
                          Est {sku.stock} ({sku.reserved})
                        </span>
                      </div>
                      <div className="flex items-center gap-1 pt-1 text-[10px] text-slate-400">
                        {Array.from({ length: 11 }).map((_, idx) => (
                          <span
                            key={idx}
                            title={`Ação oculta #${idx + 1}`}
                            className="w-4 h-4 bg-slate-200 border border-slate-300 rounded-sm inline-flex items-center justify-center text-[9px] text-slate-600 cursor-help"
                          >
                            ?
                          </span>
                        ))}
                        <span className="ml-1 text-amber-800 font-semibold">
                          ← 11 micro-ícones sem rótulo (alta curva de aprendizado)
                        </span>
                      </div>
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 text-right">
                      <div>NCM: {sku.ncm}</div>
                      <div>Local: {sku.warehouse}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {moduleTab === "fechamento" && (
              <div className="p-4">
                <div className="border-2 border-[#1e4d7b] bg-[#121A17] rounded-sm overflow-hidden">
                  <div className="bg-[#1e4d7b] text-white px-3 py-1.5 text-xs font-bold flex justify-between">
                    <span>Fechamento Pedido (Modal único empilhando 8 grupos de campos)</span>
                    <span>Total: R$ 2.480,00</span>
                  </div>
                  <div className="p-3 grid grid-cols-1 md:grid-cols-4 gap-2 text-[10px]">
                    {[
                      { box: "Série / Evento", fields: "Série: PADRAO-CON • Evento: VENDA" },
                      { box: "Desconto", fields: "Valor: 0,00 • %: 0 • Zerar • NF-e Destacar" },
                      { box: "Forma Pagamento", fields: "Aut. Venda • Forma: DINHEIRO • Vencimento" },
                      { box: "Multi Forma", fields: "Valor: 0,00 + Adicionar • Tabela" },
                      { box: "Frete", fields: "Transportadora • Tipo: SEM FRETE" },
                      { box: "Adicionais", fields: "Frete: 0,00 • Desp.: 0,00 • Rateio: 0,00" },
                      { box: "Obs Fiscal / Separação", fields: "Carimbo • Separação • Textarea NF-e • Pedido" },
                      { box: "Transporte / Parceiro", fields: "Placa • UF • Qtd Vol • Espécie • Peso • Parceiro" },
                    ].map((blk) => (
                      <div key={blk.box} className="border border-slate-300 p-2 bg-slate-50 space-y-1">
                        <div className="font-bold text-[#1e4d7b] border-b border-slate-200 pb-0.5">
                          {blk.box}
                        </div>
                        <div className="text-slate-600 leading-snug">{blk.fields}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {moduleTab === "compras" && (
              <div className="p-4 space-y-2 text-[10px]">
                <div className="bg-[#121A17] border border-slate-300 p-2.5 space-y-2">
                  <div className="font-bold text-[#1e4d7b]">
                    Sugestão de Compra: 22+ parâmetros técnicos e siglas sem legenda
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-slate-600">
                    {[
                      "Item",
                      "Tipo",
                      "Sub Desc",
                      "Marca",
                      "Segmento",
                      "Fornecedor Ref",
                      "Local",
                      "Meses Retro",
                      "Sem. Fut.",
                      "Múltiplo",
                      "Similar",
                      "Classe",
                    ].map((f) => (
                      <div key={f} className="border border-slate-300 bg-slate-50 px-1.5 py-1 truncate">
                        {f}: [ ____ ]
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#121A17] border border-slate-300 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-200 text-slate-700 font-mono">
                      <tr>
                        {[
                          "SEQ",
                          "COD",
                          "ITEM",
                          "MARCA",
                          "VDA",
                          "MED",
                          "EST",
                          "SUG",
                          "MC",
                          "MA",
                          "MV",
                          "S",
                          "SC",
                          "PRECO",
                        ].map((col) => (
                          <th key={col} className="px-2 py-1.5 border-b border-slate-300">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {SYNTHETIC_SKUS.slice(0, 2).map((s, idx) => (
                        <tr key={s.id} className="border-b border-slate-200">
                          <td className="px-2 py-1.5">{idx + 1}</td>
                          <td className="px-2 py-1.5 font-mono">{s.code}</td>
                          <td className="px-2 py-1.5">{s.name}</td>
                          <td className="px-2 py-1.5">{s.brand}</td>
                          <td className="px-2 py-1.5">{s.monthlyTurnover}</td>
                          <td className="px-2 py-1.5">4,2</td>
                          <td className="px-2 py-1.5">{s.stock}</td>
                          <td className="px-2 py-1.5 font-bold">{s.suggestedQty}</td>
                          <td className="px-2 py-1.5">-</td>
                          <td className="px-2 py-1.5">-</td>
                          <td className="px-2 py-1.5">-</td>
                          <td className="px-2 py-1.5">0</td>
                          <td className="px-2 py-1.5">0</td>
                          <td className="px-2 py-1.5">{s.unitCost.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* VARIANT: DEPOIS (ARQUITETURA MODULAR PROPOSTA)                 */}
        {/* ============================================================== */}
        {variant === "depois" && (
          <div className="bg-[#F8FAF9] text-[#F2F5F3] rounded-sm border border-[#2C3833] overflow-hidden shadow-md">
            {/* App Shell Header */}
            <div className="bg-[#121A17] border-b border-[#24302B] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-sm bg-[#0E8F73] text-white flex items-center justify-center font-mono text-xs font-bold">
                  ERP
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F2F5F3]">
                    ALFA ERP (Reconstrução Conceitual Autopeças) • Operação Integrada
                  </div>
                  <div className="text-[10px] text-[#8C9C95] font-mono">
                    Progressive Disclosure • Prevenção de Erros Fiscais • Design System Padronizado
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setModuleTab("fechamento")}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0E8F73] text-white rounded-sm font-medium hover:bg-[#10A383] transition-colors"
                >
                  <ShoppingCart className="w-3.5 h-3.5 text-[#13E1BC]" />
                  <span>Carrinho Balcão ({cart.reduce((a, b) => a + b.qty, 0)} un.)</span>
                  <span className="font-mono text-[#13E1BC] font-bold">
                    {formatBRL(cartTotal)}
                  </span>
                </button>
              </div>
            </div>

            {/* ============================================================ */}
            {/* FRENTE A: BALCÃO E PESQUISA DE VENDAS                        */}
            {/* ============================================================ */}
            {moduleTab === "balcao" && (
              <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-8 space-y-4">
                  {/* [A1] Unified Search + Progressive Filters */}
                  <div className="bg-[#121A17] border border-[#24302B] rounded-sm p-3.5 space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#8C9C95]">
                      <span>
                        <strong className="text-[#3DDBB0]">[A1]</strong> Pesquisa Unificada (SKU, Código OEM, Equivalente ou Aplicação Veicular)
                      </span>
                      <span>Atalho: F2 / Enter</span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-[#8C9C95] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Pesquisar peça por SKU, OEM, equivalente ou veículo (ex: Embreagem, AP-4420, Diesel, LUK)..."
                          className="w-full pl-9 pr-3 py-2 text-xs bg-[#0B100E] border border-[#2C3833] rounded-sm outline-none focus:border-[#2BB894] focus:bg-[#121A17] transition-colors"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm border transition-colors ${
                          showAdvancedFilters
                            ? "bg-[#0F2A22] border-[#2BB894] text-[#3DDBB0] font-semibold"
                            : "bg-[#121A17] border-[#2C3833] text-[#BCC8C2] hover:bg-[#0B100E]"
                        }`}
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>Filtros ({warehouseFilter})</span>
                      </button>
                    </div>

                    {showAdvancedFilters && (
                      <div className="pt-2.5 border-t border-[#18211D] flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[#8C9C95] font-medium mr-1">Depósito:</span>
                          {["Todos", "CD-01 Matriz", "CD-02 Filial Sul"].map((wh) => (
                            <button
                              key={wh}
                              type="button"
                              onClick={() => setWarehouseFilter(wh)}
                              className={`px-2.5 py-1 rounded-sm text-[11px] font-medium ${
                                warehouseFilter === wh
                                  ? "bg-[#0E8F73] text-white"
                                  : "bg-[#0B100E] text-[#BCC8C2] border border-[#24302B]"
                              }`}
                            >
                              {wh}
                            </button>
                          ))}
                        </div>

                        <label className="inline-flex items-center gap-1.5 text-[11px] text-[#BCC8C2] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={onlyInStock}
                            onChange={(e) => setOnlyInStock(e.target.checked)}
                            className="accent-[#3DDBB0]"
                          />
                          <span>Apenas saldo &gt; 5 un.</span>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* [A2] SKU Cards with Information Hierarchy, Stock & Commercial Info */}
                  <div className="space-y-2.5">
                    {filteredSkus.map((sku) => {
                      const available = sku.stock - sku.reserved;
                      const isExpanded = expandedSkuId === sku.id;
                      return (
                        <div
                          key={sku.id}
                          className="bg-[#121A17] border border-[#24302B] hover:border-[#2BB894] rounded-sm p-4 space-y-3 transition-colors"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-[11px] font-bold px-2 py-0.5 bg-[#0E8F73] text-white rounded-sm">
                                  {sku.code}
                                </span>
                                <span className="font-mono text-[11px] px-2 py-0.5 bg-[#0B100E] border border-[#24302B] text-[#BCC8C2] rounded-sm">
                                  {sku.oemCode}
                                </span>
                                <span className="text-[11px] font-semibold text-[#3DDBB0]">
                                  {sku.brand}
                                </span>
                                <span
                                  className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-sm border ${
                                    available <= 5
                                      ? "bg-[#3A2A0A] text-[#FCD34D] border-[#F59E0B]/40"
                                      : "bg-[#0F2A22] text-[#3DDBB0] border-[#2BB894]/30"
                                  }`}
                                >
                                  {available} disp. ({sku.reserved} res.) • {sku.warehouse}
                                </span>
                              </div>
                              <h4 className="text-sm font-bold text-[#F2F5F3]">{sku.name}</h4>
                              <p className="text-xs text-[#8C9C95]">
                                Aplicação: <strong className="text-[#BCC8C2]">{sku.application}</strong>
                              </p>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-[#18211D]">
                              <div className="text-left sm:text-right">
                                <span className="text-[10px] font-mono text-[#8C9C95] block">
                                  Preço Tabela B2B (Alçada máx. {sku.maxDiscountPct}%)
                                </span>
                                <span className="text-base font-extrabold text-[#F2F5F3] font-mono">
                                  {formatBRL(sku.price)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedSkuId(isExpanded ? null : sku.id)
                                  }
                                  className="px-2.5 py-2 text-[11px] font-mono border border-[#2C3833] bg-[#0B100E] hover:border-[#2BB894] text-[#BCC8C2] rounded-sm"
                                >
                                  {isExpanded ? "Ocultar info" : "Equivalente / Estoque"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleAddToCart(sku)}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0E8F73] hover:bg-[#10A383] text-white text-xs font-semibold rounded-sm transition-colors"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Adicionar</span>
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Layer 2 Progressive Disclosure: Commercial & Multi-Branch Stock Details */}
                          {isExpanded && (
                            <div className="pt-3 border-t border-[#18211D] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px] bg-[#0B100E] p-3 rounded-sm">
                              <div>
                                <span className="font-mono text-[#8C9C95] block">
                                  Peça Equivalente / Similar:
                                </span>
                                <strong className="text-[#F2F5F3] font-mono">
                                  {sku.equivalentCode} (Compatível 100%)
                                </strong>
                              </div>
                              <div>
                                <span className="font-mono text-[#8C9C95] block">
                                  Estoque em Outras Filiais:
                                </span>
                                <strong className="text-[#3DDBB0] font-mono">
                                  +{sku.secondaryWarehouseStock} un. disponíveis p/ transferência
                                </strong>
                              </div>
                              <div>
                                <span className="font-mono text-[#8C9C95] block">
                                  Classificação Fiscal:
                                </span>
                                <strong className="text-[#BCC8C2] font-mono">
                                  NCM {sku.ncm} • CFOP {sku.cfop}
                                </strong>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* [A3] Persistent Cart Sidebar */}
                <div className="lg:col-span-4 bg-[#121A17] border border-[#24302B] rounded-sm p-4 space-y-4 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-[#18211D] pb-3">
                    <div>
                      <span className="text-[10px] font-mono text-[#3DDBB0] font-bold block">
                        [A3] CARRINHO PERSISTENTE
                      </span>
                      <span className="text-xs font-bold text-[#F2F5F3] uppercase tracking-wider">
                        Cotação / Pedido Atual
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#8C9C95]">
                      {cart.length} SKU(s)
                    </span>
                  </div>

                  {cart.length === 0 ? (
                    <p className="text-xs text-[#8C9C95] py-6 text-center">
                      Carrinho vazio. Adicione uma peça ao lado para testar o fluxo.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {cart.map((item) => (
                        <div
                          key={item.sku.id}
                          className="p-2.5 bg-[#0B100E] rounded-sm border border-[#24302B] space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-[11px] font-mono font-bold text-[#3DDBB0]">
                                {item.sku.code}
                              </div>
                              <div className="text-xs font-semibold text-[#F2F5F3] truncate">
                                {item.sku.name}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item.sku.id, -item.qty)}
                              className="text-[#8C9C95] hover:text-rose-600 p-0.5"
                              aria-label={`Remover ${item.sku.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#2C3833] bg-[#121A17] rounded-sm">
                              <button
                                type="button"
                                onClick={() => handleUpdateQty(item.sku.id, -1)}
                                className="p-1 text-[#BCC8C2] hover:bg-[#18211D]"
                                aria-label="Diminuir quantidade"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-mono font-bold">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleUpdateQty(item.sku.id, 1)}
                                className="p-1 text-[#BCC8C2] hover:bg-[#18211D]"
                                aria-label="Aumentar quantidade"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-xs font-bold font-mono text-[#F2F5F3]">
                              {formatBRL(item.sku.price * item.qty)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-3 border-t border-[#24302B] space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#8C9C95]">
                      <span>Reserva imediata de estoque:</span>
                      <span className="font-mono text-[#3DDBB0] font-semibold">Ativa ✓</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#BCC8C2] font-medium">Subtotal</span>
                      <span className="font-extrabold font-mono text-[#F2F5F3]">
                        {formatBRL(cartTotal)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModuleTab("fechamento")}
                      disabled={cart.length === 0}
                      className="w-full py-2.5 px-4 bg-[#0E8F73] hover:bg-[#10A383] disabled:opacity-40 text-white text-xs font-mono font-semibold uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Avançar para Fechamento (Frente B)</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* FRENTE B: FECHAMENTO DE PEDIDO & PREVENÇÃO DE ERROS          */}
            {/* ============================================================ */}
            {moduleTab === "fechamento" && (
              <div className="p-5 space-y-4">
                {/* [B2] Interactive Validation State Simulator Bar */}
                <div className="p-3.5 bg-[#121A17] border border-[#24302B] rounded-sm flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#3DDBB0]" />
                    <span className="font-mono font-semibold text-[#F2F5F3]">
                      [B2] Simular Estado de Validação &amp; Regras Fiscais/Comerciais:
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      { id: "valid" as const, label: "1. Fluxo Válido (Pronto p/ Emitir)" },
                      { id: "fiscal_error" as const, label: "2. Erro Fiscal (NCM/CFOP Inválido)" },
                      { id: "credit_limit" as const, label: "3. Alerta Comercial (Desconto > Alçada)" },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          setValidationMode(mode.id);
                          setOrderEmitted(false);
                        }}
                        className={`px-2.5 py-1 rounded-sm font-mono text-[11px] border transition-colors ${
                          validationMode === mode.id
                            ? mode.id === "valid"
                              ? "bg-[#0E8F73] text-white border-[#2BB894] font-semibold"
                              : "bg-[#991B1B] text-white border-[#991B1B] font-semibold"
                            : "bg-[#0B100E] text-[#BCC8C2] border-[#2C3833]"
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    {/* [B1] Guided 3-Step Stepper */}
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { step: 1 as const, label: "1. Cliente & Crédito", icon: PackageCheck },
                        { step: 2 as const, label: "2. Pagamento & Frete", icon: CreditCard },
                        { step: 3 as const, label: "3. Fiscal & Confirmação", icon: FileCheck2 },
                      ].map((s) => {
                        const Icon = s.icon;
                        const active = checkoutStep === s.step;
                        return (
                          <button
                            key={s.step}
                            type="button"
                            onClick={() => setCheckoutStep(s.step)}
                            className={`p-3 rounded-sm border text-left flex items-center gap-2.5 transition-colors ${
                              active
                                ? "bg-[#0F2A22] border-[#2BB894] text-[#F2F5F3] font-bold"
                                : "bg-[#121A17] border-[#24302B] text-[#8C9C95] hover:bg-[#0B100E]"
                            }`}
                          >
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                active ? "text-[#3DDBB0]" : "text-[#8C9C95]"
                              }`}
                            />
                            <span className="text-xs truncate">{s.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Step Content Box */}
                    <div className="bg-[#121A17] border border-[#24302B] rounded-sm p-5 space-y-5">
                      {checkoutStep === 1 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-bold text-[#F2F5F3]">
                              Identificação do Cliente B2B &amp; Situação Financeira
                            </h4>
                            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 bg-[#0F2A22] text-[#3DDBB0] rounded-sm">
                              CNPJ Ativo • Inscrição Estadual OK
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div className="p-3 bg-[#0B100E] border border-[#24302B] rounded-sm">
                              <span className="text-[#8C9C95] block">Cliente Fictício (Autopeças / Frota)</span>
                              <strong className="text-[#F2F5F3]">
                                Auto Center &amp; Retífica Serra Azul Ltda.
                              </strong>
                            </div>
                            <div className="p-3 bg-[#0B100E] border border-[#24302B] rounded-sm">
                              <span className="text-[#8C9C95] block">Limite de Crédito p/ Faturamento</span>
                              <strong className="text-[#3DDBB0] font-mono">
                                R$ 48.000,00 disponíveis (Títulos em dia)
                              </strong>
                            </div>
                          </div>
                        </div>
                      )}

                      {checkoutStep === 2 && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-[#F2F5F3] block">
                              Condição de Pagamento &amp; Regra Comercial
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {[
                                { id: "30_60" as const, title: "Boleto 30 / 60 dias", sub: "Faturado padrão B2B" },
                                { id: "pix" as const, title: "PIX À Vista", sub: "3% desconto dentro da alçada" },
                                { id: "boleto_30" as const, title: "Boleto 28 dias", sub: "Sem acréscimo financeiro" },
                              ].map((opt) => (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => setPaymentMethod(opt.id)}
                                  className={`p-3 rounded-sm border text-left transition-colors ${
                                    paymentMethod === opt.id
                                      ? "bg-[#0F2A22] border-[#2BB894]"
                                      : "bg-[#0B100E] border-[#24302B] hover:bg-[#121A17]"
                                  }`}
                                >
                                  <div className="text-xs font-bold text-[#F2F5F3]">{opt.title}</div>
                                  <div className="text-[11px] text-[#8C9C95]">{opt.sub}</div>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs font-bold text-[#F2F5F3] block">
                              Modalidade de Frete e Expedição
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {[
                                { id: "CIF" as const, label: "Entrega CIF: Frota Própria (R$ 85,00)" },
                                { id: "FOB" as const, label: "Transportadora FOB (Por conta do destinatário)" },
                                { id: "RETIRA" as const, label: "Retira Imediato no Balcão (R$ 0,00)" },
                              ].map((f) => (
                                <button
                                  key={f.id}
                                  type="button"
                                  onClick={() => setFreightMode(f.id)}
                                  className={`px-3 py-2 text-xs rounded-sm border flex items-center gap-1.5 ${
                                    freightMode === f.id
                                      ? "bg-[#0E8F73] text-white border-[#F2F5F3] font-semibold"
                                      : "bg-[#121A17] text-[#BCC8C2] border-[#2C3833]"
                                  }`}
                                >
                                  <Truck className="w-3.5 h-3.5" />
                                  <span>{f.label}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {checkoutStep === 3 && (
                        <div className="space-y-3 text-xs">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="p-3 bg-[#0B100E] border border-[#24302B] rounded-sm">
                              <span className="text-[#8C9C95] block font-mono text-[10px]">
                                NATUREZA DA OPERAÇÃO / CFOP
                              </span>
                              <strong className="text-[#F2F5F3] font-mono">
                                5.405: Venda Mercadoria ST / 5.102 Tributada
                              </strong>
                            </div>
                            <div className="p-3 bg-[#0B100E] border border-[#24302B] rounded-sm">
                              <span className="text-[#8C9C95] block font-mono text-[10px]">
                                VALIDAÇÃO PRÉ-SEFAZ
                              </span>
                              <strong className="text-[#F2F5F3] font-mono">
                                {validationMode === "valid"
                                  ? "NCM, CEST e ICMS-ST conferidos ✓"
                                  : "Ação corretiva necessária antes de emitir"}
                              </strong>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowFiscalObs(!showFiscalObs)}
                            className="text-[#3DDBB0] font-mono font-semibold hover:underline"
                          >
                            {showFiscalObs
                              ? "− Ocultar campos opcionais de placa/transportadora e observação NF-e"
                              : "+ Informar placa de transportadora ou observação complementar da DANFE (Opcional)"}
                          </button>

                          {showFiscalObs && (
                            <textarea
                              rows={2}
                              placeholder="Ex.: Entregar na doca 02 da oficina. Referência Ordem de Serviço #4410..."
                              className="w-full p-2.5 border border-[#2C3833] rounded-sm bg-[#0B100E] text-xs outline-none focus:border-[#2BB894]"
                            />
                          )}
                        </div>
                      )}

                      {/* Active Error / Warning States Demonstrated Inline */}
                      {validationMode === "fiscal_error" && (
                        <div
                          role="alert"
                          className="p-4 rounded-sm bg-[#FEE2E2] border border-[#DC2626] text-[#991B1B] space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between font-mono font-bold">
                            <span>BLOQUEIO PREVENTIVO FISCAL (ERRO NCM / CEST)</span>
                            <span>CÓDIGO: NF-402</span>
                          </div>
                          <p className="leading-relaxed">
                            O item <strong>AP-4420-D</strong> está com código CEST ausente para operação com Substituição Tributária (CFOP 5.405). A emissão foi travada preventivamente para evitar rejeição na SEFAZ.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setValidationMode("valid");
                              notify("Vínculo fiscal NCM/CEST corrigido! Emissão liberada.");
                            }}
                            className="px-3 py-1.5 bg-[#991B1B] text-white font-mono text-[11px] font-semibold rounded-sm hover:bg-black transition-colors"
                          >
                            Aplicar Regra Fiscal Padrão (Corrigir Agora)
                          </button>
                        </div>
                      )}

                      {validationMode === "credit_limit" && (
                        <div
                          role="alert"
                          className="p-4 rounded-sm bg-[#3A2A0A] border border-[#D97706] text-[#FCD34D] space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between font-mono font-bold">
                            <span>ALÇADA COMERCIAL EXCEDIDA (DESCONTO DE 15% &gt; LIMITE DE 8%)</span>
                            <span>REQUER LIBERAÇÃO</span>
                          </div>
                          <p className="leading-relaxed">
                            O desconto simulado (15%) ultrapassa a margem máxima permitida para o perfil Balcão (8%). Solicite liberação remota do gerente ou ajuste para o desconto padrão.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setValidationMode("valid");
                              notify("Desconto ajustado para alçada permitida. Pedido liberado!");
                            }}
                            className="px-3 py-1.5 bg-[#FCD34D] text-white font-mono text-[11px] font-semibold rounded-sm hover:bg-black transition-colors"
                          >
                            Restaurar Desconto para Alçada Permitida
                          </button>
                        </div>
                      )}

                      {/* Footer Step Actions */}
                      <div className="flex justify-between pt-3 border-t border-[#18211D]">
                        <button
                          type="button"
                          onClick={() =>
                            setCheckoutStep((prev) =>
                              prev > 1 ? ((prev - 1) as 1 | 2 | 3) : 1
                            )
                          }
                          className="px-3.5 py-2 text-xs font-mono border border-[#2C3833] rounded-sm text-[#BCC8C2] hover:bg-[#0B100E]"
                        >
                          ← Etapa anterior
                        </button>

                        {checkoutStep < 3 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setCheckoutStep((prev) => ((prev + 1) as 1 | 2 | 3))
                            }
                            className="px-4 py-2 text-xs font-mono font-semibold bg-[#0E8F73] text-white rounded-sm hover:bg-[#10A383]"
                          >
                            Próxima etapa →
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={validationMode !== "valid"}
                            onClick={() => {
                              setOrderEmitted(true);
                              notify(
                                "Pedido confirmado e NF-e transmitida com validação fiscal limpa!"
                              );
                            }}
                            className="px-4 py-2 text-xs font-mono font-semibold bg-[#0E8F73] disabled:bg-slate-300 disabled:text-slate-600 text-white rounded-sm hover:bg-[#10A383]"
                          >
                            Confirmar Pedido &amp; Emitir NF-e
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* [B3] Live Order Summary & Validation Status */}
                  <div className="lg:col-span-4 bg-[#121A17] border border-[#24302B] rounded-sm p-4 space-y-3 text-xs">
                    <div className="border-b border-[#18211D] pb-2">
                      <span className="text-[10px] font-mono text-[#3DDBB0] font-bold block">
                        [B3] RESUMO DO PEDIDO &amp; VALIDAÇÃO
                      </span>
                      <span className="font-bold text-[#F2F5F3] uppercase tracking-wider">
                        Conferência Final
                      </span>
                    </div>

                    <div className="flex justify-between text-[#BCC8C2]">
                      <span>Itens no pedido ({cart.reduce((a, b) => a + b.qty, 0)} un.):</span>
                      <span className="font-mono">{formatBRL(cartTotal)}</span>
                    </div>

                    {validationMode === "credit_limit" ? (
                      <div className="flex justify-between text-[#FCD34D] font-semibold">
                        <span>Desconto fora de alçada (15%):</span>
                        <span className="font-mono">− {formatBRL(cartTotal * 0.15)}</span>
                      </div>
                    ) : paymentMethod === "pix" ? (
                      <div className="flex justify-between text-[#3DDBB0] font-medium">
                        <span>Desconto PIX (3%):</span>
                        <span className="font-mono">− {formatBRL(cartTotal * 0.03)}</span>
                      </div>
                    ) : null}

                    <div className="flex justify-between text-[#BCC8C2]">
                      <span>Frete ({freightMode}):</span>
                      <span className="font-mono">{formatBRL(freightFee)}</span>
                    </div>

                    <div className="flex justify-between text-base font-extrabold text-[#F2F5F3] pt-2 border-t border-[#24302B] font-mono">
                      <span>Total Líquido</span>
                      <span>{formatBRL(finalTotal)}</span>
                    </div>

                    <div className="pt-2 space-y-1.5 text-[11px] font-mono">
                      <div className="flex items-center justify-between">
                        <span className="text-[#8C9C95]">Status Fiscal:</span>
                        <span
                          className={
                            validationMode === "fiscal_error"
                              ? "text-[#DC2626] font-bold"
                              : "text-[#3DDBB0] font-semibold"
                          }
                        >
                          {validationMode === "fiscal_error"
                            ? "Bloqueado (NCM/CEST)"
                            : "Validado ✓"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#8C9C95]">Alçada Comercial:</span>
                        <span
                          className={
                            validationMode === "credit_limit"
                              ? "text-[#D97706] font-bold"
                              : "text-[#3DDBB0] font-semibold"
                          }
                        >
                          {validationMode === "credit_limit"
                            ? "Aguardando Gerente"
                            : "Dentro do Limite ✓"}
                        </span>
                      </div>
                    </div>

                    {orderEmitted && (
                      <div className="p-3 bg-[#0F2A22] border border-[#2BB894] text-[#3DDBB0] rounded-sm font-mono text-[11px] font-semibold">
                        ✓ Pedido #AP-2026-0918 confirmado e NF-e autorizada sem retrabalho!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* FRENTE C: SUGESTÃO DE COMPRAS, FORNECEDORES & APROVAÇÃO       */}
            {/* ============================================================ */}
            {moduleTab === "compras" && (
              <div className="p-5 space-y-4">
                {/* [C1] Priority Filter & Purchase Approval Bar */}
                <div className="bg-[#121A17] border border-[#24302B] rounded-sm p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-[#3DDBB0] font-bold block">
                      [C1] PRIORIZAÇÃO POR NECESSIDADE DE REPOSIÇÃO E COBERTURA
                    </span>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setCoverageFilter("all")}
                        className={`px-3 py-1.5 rounded-sm font-mono text-[11px] border ${
                          coverageFilter === "all"
                            ? "bg-[#0E8F73] text-white border-[#F2F5F3] font-semibold"
                            : "bg-[#0B100E] text-[#BCC8C2] border-[#24302B]"
                        }`}
                      >
                        Todos os Itens ({SYNTHETIC_SKUS.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setCoverageFilter("critical")}
                        className={`px-3 py-1.5 rounded-sm font-mono text-[11px] border ${
                          coverageFilter === "critical"
                            ? "bg-[#991B1B] text-white border-[#991B1B] font-semibold"
                            : "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]"
                        }`}
                      >
                        Críticos: Risco de Ruptura &lt; 7 dias (2)
                      </button>
                      <button
                        type="button"
                        onClick={() => setCoverageFilter("below_min")}
                        className={`px-3 py-1.5 rounded-sm font-mono text-[11px] border ${
                          coverageFilter === "below_min"
                            ? "bg-[#F59E0B] text-white border-[#F59E0B] font-semibold"
                            : "bg-[#3A2A0A] text-[#FCD34D] border-[#FCD34D]"
                        }`}
                      >
                        Abaixo do Estoque Mínimo
                      </button>
                    </div>
                  </div>

                  {/* [C3] Approval Governance Box */}
                  <div className="flex flex-wrap items-center gap-3 p-3 bg-[#0B100E] border border-[#24302B] rounded-sm">
                    <div>
                      <span className="text-[10px] font-mono text-[#8C9C95] block">
                        [C3] Total da Ordem de Compra •{" "}
                        {requiresManagerApproval
                          ? "Alçada: Diretoria (> R$ 25 mil)"
                          : "Alçada: Comprador Sênior"}
                      </span>
                      <span className="text-sm font-extrabold font-mono text-[#F2F5F3]">
                        {formatBRL(purchaseTotal)}
                      </span>
                    </div>

                    {approvalStatus === "draft" && (
                      <button
                        type="button"
                        onClick={() => {
                          const nextState = requiresManagerApproval
                            ? "pending_manager"
                            : "approved";
                          setApprovalStatus(nextState);
                          notify(
                            requiresManagerApproval
                              ? "OC encaminhada para aprovação de alçada gerencial!"
                              : "OC aprovada e emitida para os fornecedores homologados!"
                          );
                        }}
                        className="px-3.5 py-2 bg-[#0E8F73] hover:bg-[#10A383] text-white text-xs font-mono font-semibold rounded-sm"
                      >
                        {requiresManagerApproval
                          ? "Solicitar Aprovação Gerencial"
                          : "Aprovar & Emitir OC"}
                      </button>
                    )}

                    {approvalStatus === "pending_manager" && (
                      <button
                        type="button"
                        onClick={() => {
                          setApprovalStatus("approved");
                          notify("Alçada gerencial aprovada! Ordens de compra disparadas.");
                        }}
                        className="px-3.5 py-2 bg-[#F59E0B] hover:bg-black text-white text-xs font-mono font-semibold rounded-sm"
                      >
                        Simular Aprovação do Gestor ✓
                      </button>
                    )}

                    {approvalStatus === "approved" && (
                      <span className="px-3 py-1.5 bg-[#0F2A22] border border-[#2BB894] text-[#3DDBB0] text-xs font-mono font-bold rounded-sm inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>OC Aprovada &amp; Enviada</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* [C2] Replenishment Table with Available Stock, Suggested Qty, and Suppliers */}
                <div className="bg-[#121A17] border border-[#24302B] rounded-sm overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0B100E] border-b border-[#24302B] text-[#BCC8C2] font-mono text-[11px] uppercase">
                      <tr>
                        <th className="px-4 py-3">Peça / Aplicação</th>
                        <th className="px-4 py-3">Disp. vs. Mínimo</th>
                        <th className="px-4 py-3">Giro &amp; Prioridade</th>
                        <th className="px-4 py-3">Fornecedor Homologado</th>
                        <th className="px-4 py-3">Qtd. Sugerida</th>
                        <th className="px-4 py-3 text-right">Subtotal OC</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#18211D]">
                      {purchaseSkus.map((sku) => {
                        const qty = orderQuantities[sku.id] ?? 0;
                        const available = sku.stock - sku.reserved;
                        const critical = sku.coverageDays < 7;
                        return (
                          <tr key={sku.id} className="hover:bg-[#0B100E]/70">
                            <td className="px-4 py-3">
                              <div className="font-bold text-[#F2F5F3]">{sku.name}</div>
                              <div className="text-[11px] font-mono text-[#8C9C95]">
                                {sku.code} • {sku.oemCode}
                              </div>
                            </td>
                            <td className="px-4 py-3 font-mono">
                              <div className="font-bold text-[#F2F5F3]">
                                {available} disp.{" "}
                                <span className="text-[#8C9C95] font-normal">
                                  (Mín: {sku.minStock})
                                </span>
                              </div>
                              <div className="text-[10px] text-[#8C9C95]">
                                Giro: {sku.monthlyTurnover} un./mês
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`px-2 py-0.5 rounded-sm text-[11px] font-mono font-semibold border ${
                                  critical
                                    ? "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]"
                                    : "bg-[#0F2A22] text-[#3DDBB0] border-[#2BB894]/30"
                                }`}
                              >
                                {sku.coverageDays} dias {critical ? "• P0 RUPTURA" : "• Normal"}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="font-medium text-[#F2F5F3] flex items-center gap-1">
                                <Building2 className="w-3.5 h-3.5 text-[#3DDBB0]" />
                                <span>{sku.supplierName}</span>
                              </div>
                              <div className="text-[11px] font-mono text-[#8C9C95]">
                                Lead time: {sku.supplierLeadTimeDays}d • Custo: {formatBRL(sku.unitCost)}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <input
                                type="number"
                                min={0}
                                value={qty}
                                aria-label={`Quantidade sugerida para ${sku.name}`}
                                onChange={(e) => {
                                  setApprovalStatus("draft");
                                  setOrderQuantities((prev) => ({
                                    ...prev,
                                    [sku.id]: Math.max(0, Number(e.target.value) || 0),
                                  }));
                                }}
                                className="w-20 px-2 py-1 border border-[#2C3833] rounded-sm font-mono text-xs bg-[#121A17] focus:border-[#2BB894] outline-none"
                              />
                            </td>
                            <td className="px-4 py-3 text-right font-bold font-mono text-[#F2F5F3]">
                              {formatBRL(qty * sku.unitCost)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Diagnostic Comparison Footer: Legacy Friction vs. Architecture Decisions */}
      <div className="p-5 sm:p-6 border-t border-[#24302B] bg-[#0B100E] grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-4 rounded-sm border border-[#F59E0B]/40 bg-[#3A2A0A]/45 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FCD34D]">
            <Eye className="w-3.5 h-3.5" />
            <span>Problema no Padrão Legado // {diag.title}</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#F2F5F3]">
            {diag.legacyIssues.map((issue, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#FCD34D] font-mono font-bold">−</span>
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-sm border border-[#2BB894]/35 bg-[#0F2A22]/60 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#3DDBB0]">
            <Layers className="w-3.5 h-3.5" />
            <span>Decisão de Arquitetura &amp; Benefício Esperado // {diag.title}</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#F2F5F3]">
            {diag.redesignDecisions.map((dec, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#3DDBB0] font-mono font-bold">+</span>
                <span>{dec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
