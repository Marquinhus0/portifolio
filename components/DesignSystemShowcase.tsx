"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Keyboard,
  SlidersHorizontal,
  ShieldAlert,
  FormInput,
  AlertCircle,
  Loader2,
  Inbox,
  CheckCircle2,
  X,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

type DensityMode = "compact" | "comfortable";
type SpecimenTab = "table" | "inputs" | "states";
type SystemViewState = "ready" | "loading" | "empty" | "error";

interface TokenItem {
  name: string;
  hex: string;
  rolePt: string;
  roleEn: string;
}

const TOKENS: TokenItem[] = [
  { name: "background", hex: "#0B100E", rolePt: "Fundo da página", roleEn: "Page background" },
  { name: "surface", hex: "#121A17", rolePt: "Cartões e painéis", roleEn: "Cards and panels" },
  { name: "border", hex: "#24302B", rolePt: "Bordas e divisórias", roleEn: "Borders and dividers" },
  { name: "action", hex: "#0E8F73", rolePt: "Botão principal", roleEn: "Primary button" },
  { name: "accent", hex: "#3DDBB0", rolePt: "Links, foco e destaque", roleEn: "Links, focus and highlights" },
  { name: "text", hex: "#F2F5F3", rolePt: "Texto principal", roleEn: "Main text" },
];

const SAMPLE_ROWS = [
  {
    sku: "HZ-4420-D",
    descPt: "Kit de embreagem reforçada",
    descEn: "Reinforced clutch kit",
    qty: "12 un",
    status: "ok" as const,
    statusPt: "Faturado",
    statusEn: "Authorized",
  },
  {
    sku: "HZ-8812-K",
    descPt: "Farol de LED",
    descEn: "LED headlamp",
    qty: "04 un",
    status: "warn" as const,
    statusPt: "Revisar NCM",
    statusEn: "Check tax code",
  },
  {
    sku: "HZ-2190-F",
    descPt: "Jogo de pastilhas cerâmicas",
    descEn: "Ceramic brake pad set",
    qty: "02 un",
    status: "crit" as const,
    statusPt: "Aprovação do gerente",
    statusEn: "Manager approval",
  },
];

const SHORTCUTS = [
  { key: "F2", pt: "Buscar peça ou cliente", en: "Search part or client" },
  { key: "F4", pt: "Alternar densidade", en: "Toggle density" },
  { key: "Ctrl + Enter", pt: "Avançar fechamento", en: "Next checkout step" },
  { key: "Esc", pt: "Fechar ou voltar", en: "Close or go back" },
];

export default function DesignSystemShowcase() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [density, setDensity] = useState<DensityMode>("compact");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [selectedRow, setSelectedRow] = useState<string>("HZ-4420-D");
  const [activeTab, setActiveTab] = useState<SpecimenTab>("table");

  // Specimen 02: Interactive Form Validation State
  const [ncmInput, setNcmInput] = useState("87083090");
  const [discountInput, setDiscountInput] = useState("8");

  // Specimen 03: Interactive Modal & Edge States
  const [viewState, setViewState] = useState<SystemViewState>("ready");
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);
  const [approvalReason, setApprovalReason] = useState("");
  const [approvalConfirmed, setApprovalConfirmed] = useState(false);

  const copyToken = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  const ncmClean = ncmInput.replace(/\D/g, "");
  const isNcmValid = ncmClean.length === 8;
  const discountNum = Number(discountInput) || 0;
  const isMarginBlocked = discountNum > 20;
  const needsApproval = discountNum > 10 && !isMarginBlocked;

  const applyFormPreset = (preset: "valid" | "warning" | "error") => {
    if (preset === "valid") {
      setNcmInput("87083090");
      setDiscountInput("8");
    } else if (preset === "warning") {
      setNcmInput("87083090");
      setDiscountInput("14");
    } else {
      setNcmInput("8708");
      setDiscountInput("24");
    }
  };

  return (
    <section
      id="design-system"
      className="scroll-mt-20 py-20 md:py-28 border-b border-[#24302B] bg-[#0B100E]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
        <SectionHeading
          index="05"
          eyebrow="Design System"
          title={isEn ? "Colors, shortcuts and states in practice" : "Cores, atalhos e estados na prática"}
          description={
            isEn
              ? "This portfolio's colors, plus an ERP-style demo with fictional data: table density, input validation and empty, loading and error states."
              : "As cores deste portfólio e uma demonstração no estilo ERP com dados fictícios: densidade de tabela, validação de campos e estados de carregamento, vazio e erro."
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Click-to-copy Tokens & Keyboard Contract */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#24302B] bg-[#121A17] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#24302B] pb-3">
                <span className="text-xs   text-[#BCC8C2]">
                  {isEn ? "Site colors (click to copy)" : "Cores do site (clique para copiar)"}
                </span>
              </div>

              <div className="space-y-2.5">
                {TOKENS.map((t) => {
                  const isCopied = copiedHex === t.hex;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => copyToken(t.hex)}
                      className="w-full text-left p-2.5 border border-[#24302B] hover:border-[#3DDBB0]/40 bg-[#0B100E] hover:bg-[#0B100E] transition-colors flex items-center justify-between gap-3 rounded-lg group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-7 w-7 shrink-0 rounded-lg ring-1 ring-inset ring-white/15"
                          style={{ backgroundColor: t.hex }}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs  text-white font-medium">
                              {t.name}
                            </span>
                          </div>
                          <p className="text-xs text-[#8C9C95] truncate">
                            {isEn ? t.roleEn : t.rolePt}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs  text-[#8C9C95] group-hover:text-[#3DDBB0] flex items-center gap-1 shrink-0">
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-[#3DDBB0]" />
                            <span className="text-[#3DDBB0]">{isEn ? "Copied" : "Copiado"}</span>
                          </>
                        ) : (
                          <>
                            <span>{t.hex}</span>
                            <Copy className="w-3 h-3 opacity-60" />
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#24302B] bg-[#121A17] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#24302B] pb-3">
                <span className="text-xs   text-[#BCC8C2] flex items-center gap-2">
                  <Keyboard className="w-3.5 h-3.5 text-[#3DDBB0]" />
                  <span>{isEn ? "Keyboard shortcuts" : "Atalhos de teclado"}</span>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SHORTCUTS.map((s) => (
                  <div
                    key={s.key}
                    className="flex items-center justify-between gap-2 p-2.5 bg-[#0B100E] border border-[#24302B] rounded-lg text-xs"
                  >
                    <span className="text-[#BCC8C2] text-xs">{isEn ? s.en : s.pt}</span>
                    <kbd className="px-1.5 py-0.5 text-xs  bg-[#0B100E] border border-[#2C3833] text-[#3DDBB0] rounded-lg shrink-0">
                      {s.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Multi-Specimen Interactive Playground */}
          <div className="lg:col-span-7 rounded-2xl border border-[#24302B] bg-[#121A17] overflow-hidden">
            {/* Top Specimen Navigation Tabs */}
            <div className="px-4 sm:px-5 py-3 border-b border-[#24302B] bg-[#0B100E] flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex flex-wrap gap-1.5  text-xs"
                role="tablist"
                aria-label={isEn ? "Design System specimens" : "Exemplos do Design System"}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "table"}
                  onClick={() => setActiveTab("table")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors ${
                    activeTab === "table"
                      ? "bg-[#3DDBB0] text-[#0B100E] border-[#3DDBB0] font-semibold"
                      : "border-[#24302B] bg-[#0B100E] text-[#8C9C95] hover:text-white"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{isEn ? "Table" : "Tabela"}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "inputs"}
                  onClick={() => setActiveTab("inputs")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors ${
                    activeTab === "inputs"
                      ? "bg-[#3DDBB0] text-[#0B100E] border-[#3DDBB0] font-semibold"
                      : "border-[#24302B] bg-[#0B100E] text-[#8C9C95] hover:text-white"
                  }`}
                >
                  <FormInput className="w-3.5 h-3.5" />
                  <span>{isEn ? "Validation" : "Validação"}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "states"}
                  onClick={() => setActiveTab("states")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors ${
                    activeTab === "states"
                      ? "bg-[#3DDBB0] text-[#0B100E] border-[#3DDBB0] font-semibold"
                      : "border-[#24302B] bg-[#0B100E] text-[#8C9C95] hover:text-white"
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{isEn ? "States" : "Estados"}</span>
                </button>
              </div>

              {activeTab === "table" && (
                <div className="inline-flex border border-[#24302B] bg-[#0B100E] p-0.5 rounded-lg  text-xs">
                  <button
                    type="button"
                    onClick={() => setDensity("compact")}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${
                      density === "compact"
                        ? "bg-[#3DDBB0] text-[#0B100E] font-semibold"
                        : "text-[#8C9C95] hover:text-white"
                    }`}
                  >
                    {isEn ? "Compact (36px)" : "Compacto (36px)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDensity("comfortable")}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${
                      density === "comfortable"
                        ? "bg-[#3DDBB0] text-[#0B100E] font-semibold"
                        : "text-[#8C9C95] hover:text-white"
                    }`}
                  >
                    {isEn ? "Comfortable (52px)" : "Confortável (52px)"}
                  </button>
                </div>
              )}
            </div>

            {/* SPECIMEN 01: TABLE & DENSITY */}
            {activeTab === "table" && (
              <div className="p-5 space-y-5">
                <div className="overflow-x-auto border border-[#24302B] rounded-lg">
                  <table className="w-full text-left border-collapse  text-xs">
                    <thead>
                      <tr className="bg-[#0B100E] text-[#8C9C95] border-b border-[#24302B] text-xs ">
                        <th className="px-3 sm:px-3.5 py-2.5">SKU</th>
                        <th className="px-3 sm:px-3.5 py-2.5">{isEn ? "Item" : "Descrição"}</th>
                        <th className="hidden px-3.5 py-2.5 sm:table-cell">{isEn ? "Qty" : "Qtd"}</th>
                        <th className="px-3 sm:px-3.5 py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#24302B]">
                      {SAMPLE_ROWS.map((row) => {
                        const isSelected = selectedRow === row.sku;
                        const padClass = density === "compact" ? "py-2" : "py-4";
                        const badgeStyle =
                          row.status === "ok"
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                            : row.status === "warn"
                            ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                            : "bg-red-500/15 text-red-300 border-red-500/30";
                        return (
                          <tr
                            key={row.sku}
                            onClick={() => setSelectedRow(row.sku)}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? "bg-[#3DDBB0]/10" : "hover:bg-[#0B100E]"
                            }`}
                          >
                            <td className={`px-3 sm:px-3.5 ${padClass} text-[#3DDBB0] font-semibold whitespace-nowrap`}>
                              {row.sku}
                            </td>
                            <td className={`px-3 sm:px-3.5 ${padClass} text-[#F2F5F3] font-sans`}>
                              {isEn ? row.descEn : row.descPt}
                            </td>
                            <td className={`hidden px-3.5 sm:table-cell ${padClass} text-[#8C9C95] whitespace-nowrap`}>
                              {row.qty}
                            </td>
                            <td className={`px-3 sm:px-3.5 ${padClass} sm:whitespace-nowrap`}>
                              <span
                                className={`inline-block px-2 py-0.5 text-xs border rounded-lg font-semibold ${badgeStyle}`}
                              >
                                {isEn ? row.statusEn : row.statusPt}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 border border-[#24302B] bg-[#0B100E] rounded-xl flex items-start gap-3 text-xs text-[#8C9C95] leading-relaxed">
                  <ShieldAlert className="w-4 h-4 text-[#3DDBB0] shrink-0 mt-0.5" />
                  <div>
                    <span className=" text-white block text-xs  pb-1">
                      {isEn
                        ? `Selected row: ${selectedRow} · ${density}`
                        : `Linha selecionada: ${selectedRow} · densidade ${density === "compact" ? "compacta" : "confortável"}`}
                    </span>
                    <span>
                      {isEn
                        ? "Compact shows more items at once for counter staff and buyers; Comfortable enlarges click targets for checking and touch screens."
                        : "O modo compacto mostra mais itens para balcão e compras; o confortável aumenta os alvos de clique para conferência e telas de toque."}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* SPECIMEN 02: INPUTS & BUSINESS RULE VALIDATION */}
            {activeTab === "inputs" && (
              <div className="p-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#24302B]">
                  <span className="text-xs   text-[#8C9C95]">
                    {isEn ? "Try validation" : "Testar validação"}
                  </span>
                  <div className="flex flex-wrap gap-1.5  text-xs">
                    <button
                      type="button"
                      onClick={() => applyFormPreset("valid")}
                      className="px-2.5 py-1 border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 rounded-lg"
                    >
                      {isEn ? "Valid" : "Válido"}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormPreset("warning")}
                      className="px-2.5 py-1 border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 rounded-lg"
                    >
                      {isEn ? "Warning" : "Aviso"}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormPreset("error")}
                      className="px-2.5 py-1 border border-red-500/40 bg-red-500/10 text-red-300 hover:bg-red-500/20 rounded-lg"
                    >
                      {isEn ? "Error" : "Erro"}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* NCM Field */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ds-ncm-input"
                      className="text-xs  text-[#BCC8C2] flex items-center justify-between"
                    >
                      <span>{isEn ? "Fiscal Tax Code (NCM 8 digits)" : "Código Fiscal (NCM 8 dígitos)"}</span>
                      <span className={isNcmValid ? "text-emerald-400" : "text-red-400"}>
                        {isNcmValid ? "OK" : (isEn ? "Invalid" : "Inválido")}
                      </span>
                    </label>
                    <input
                      id="ds-ncm-input"
                      type="text"
                      value={ncmInput}
                      onChange={(e) => setNcmInput(e.target.value)}
                      className={`w-full px-3 sm:px-3.5 py-2.5 bg-[#0B100E] border  text-sm text-white focus:outline-none rounded-lg ${
                        isNcmValid
                          ? "border-[#2C3833] focus:border-[#3DDBB0]"
                          : "border-red-500 focus:border-red-400"
                      }`}
                    />
                    <p
                      className={`text-xs  ${
                        isNcmValid ? "text-[#8C9C95]" : "text-red-300"
                      }`}
                    >
                      {isNcmValid
                        ? isEn
                          ? "Valid 8-digit structure ready for invoice check."
                          : "Código com 8 dígitos."
                        : isEn
                        ? "Required: NCM must contain 8 numeric digits before transmission."
                        : "Informe os 8 dígitos do NCM para emitir a nota."}
                    </p>
                  </div>

                  {/* Commercial Discount Field */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ds-discount-input"
                      className="text-xs  text-[#BCC8C2] flex items-center justify-between"
                    >
                      <span>{isEn ? "Order Discount (%)" : "Desconto Comercial (%)"}</span>
                      <span
                        className={
                          isMarginBlocked
                            ? "text-red-400"
                            : needsApproval
                            ? "text-amber-300"
                            : "text-emerald-400"
                        }
                      >
                        {isMarginBlocked
                          ? (isEn ? "Blocked, over 20%" : "Bloqueado, acima de 20%")
                          : needsApproval
                          ? (isEn ? "Approval, over 10%" : "Aprovação, acima de 10%")
                          : "OK"}
                      </span>
                    </label>
                    <input
                      id="ds-discount-input"
                      type="number"
                      min={0}
                      max={40}
                      value={discountInput}
                      onChange={(e) => setDiscountInput(e.target.value)}
                      className={`w-full px-3 sm:px-3.5 py-2.5 bg-[#0B100E] border  text-sm text-white focus:outline-none rounded-lg ${
                        isMarginBlocked
                          ? "border-red-500"
                          : needsApproval
                          ? "border-amber-500"
                          : "border-[#2C3833] focus:border-[#3DDBB0]"
                      }`}
                    />
                    <p
                      className={`text-xs  ${
                        isMarginBlocked
                          ? "text-red-300"
                          : needsApproval
                          ? "text-amber-300"
                          : "text-[#8C9C95]"
                      }`}
                    >
                      {isMarginBlocked
                        ? isEn
                          ? "Exceeds max 20% commercial policy margin."
                          : "Acima do limite máximo de 20%."
                        : needsApproval
                        ? isEn
                          ? "Between 10% and 20%: routes order to supervisor approval."
                          : "Entre 10% e 20%: precisa de motivo e aprovação do gerente."
                        : isEn
                        ? "Within autonomous commercial margin limit."
                        : "Dentro do limite do vendedor."}
                    </p>
                  </div>
                </div>

                {/* Live Button Hierarchy Reaction */}
                <div className="p-4 border border-[#24302B] bg-[#0B100E] rounded-xl flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs  text-[#8C9C95]">
                    {isEn
                      ? "The button follows the rules:"
                      : "O botão muda conforme as regras:"}
                  </span>
                  <div className="flex flex-wrap items-center gap-2  text-xs">
                    <button
                      type="button"
                      disabled={!isNcmValid || isMarginBlocked}
                      onClick={() => {
                        setActiveTab("states");
                        setIsApprovalModalOpen(needsApproval);
                      }}
                      className={`px-4 py-2 font-semibold  transition-colors rounded-lg ${
                        !isNcmValid || isMarginBlocked
                          ? "bg-[#1E2925] text-[#8C9C95] cursor-not-allowed"
                          : needsApproval
                          ? "bg-amber-400 text-[#0B100E] hover:bg-amber-300"
                          : "bg-[#3DDBB0] text-[#0B100E] hover:bg-[#6EE7C5]"
                      }`}
                    >
                      {!isNcmValid || isMarginBlocked
                        ? isEn
                          ? "Submit blocked"
                          : "Emissão bloqueada"
                        : needsApproval
                        ? isEn
                          ? "Request approval"
                          : "Pedir aprovação"
                        : isEn
                        ? "Issue order"
                        : "Emitir pedido"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SPECIMEN 03: BUTTONS, MODAL & RESILIENT EDGE STATES */}
            {activeTab === "states" && (
              <div className="p-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#24302B]">
                  <span className="text-xs   text-[#8C9C95]">
                    {isEn ? "Screen state" : "Estado da tela"}
                  </span>
                  <div className="flex flex-wrap gap-1.5  text-xs">
                    {(["ready", "loading", "empty", "error"] as SystemViewState[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setViewState(st)}
                        className={`px-2.5 py-1 border rounded-lg  ${
                          viewState === st
                            ? "border-[#3DDBB0] bg-[#3DDBB0]/15 text-[#3DDBB0]"
                            : "border-[#24302B] bg-[#0B100E] text-[#8C9C95] hover:text-white"
                        }`}
                      >
                        {isEn ? st : { ready: "pronto", loading: "carregando", empty: "vazio", error: "erro" }[st]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* State Canvas */}
                <div className="rounded-xl border border-[#24302B] bg-[#0B100E] p-6 min-h-[190px] flex flex-col justify-center">
                  {viewState === "ready" && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-xs  text-[#3DDBB0]  block">
                            {isEn ? "Ready" : "Pronto"}
                          </span>
                          <p className="text-sm text-[#F2F5F3] mt-1">
                            {isEn
                              ? "Clear primary action, with approval when the rule asks for it."
                              : "Ação principal clara, com aprovação quando a regra pede."}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setApprovalConfirmed(false);
                            setIsApprovalModalOpen(true);
                          }}
                          className="px-4 py-2 bg-[#3DDBB0] text-[#0B100E]  text-xs font-semibold  hover:bg-[#6EE7C5] transition-colors rounded-lg"
                        >
                          {isEn ? "Request approval" : "Pedir aprovação"}
                        </button>
                      </div>

                      {isApprovalModalOpen && (
                        <div
                          role="region"
                          aria-label={isEn ? "Approval request" : "Pedido de aprovação"}
                          className="rounded-xl p-4 border border-[#3DDBB0]/50 bg-[#0B100E] space-y-3"
                        >
                          <div className="flex items-center justify-between border-b border-[#24302B] pb-2">
                            <span className="text-xs  text-white font-semibold">
                              {isEn
                                ? "Approval required: discount over the limit"
                                : "Aprovação necessária: desconto acima do limite"}
                            </span>
                            <button
                              type="button"
                              aria-label={isEn ? "Close" : "Fechar"}
                              onClick={() => setIsApprovalModalOpen(false)}
                              className="text-[#8C9C95] hover:text-white p-1"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <input
                            type="text"
                            value={approvalReason}
                            onChange={(e) => setApprovalReason(e.target.value)}
                            placeholder={
                              isEn
                                ? "Reason, e.g. annual contract"
                                : "Motivo, ex.: contrato anual"
                            }
                            aria-label={isEn ? "Reason" : "Motivo"}
                            className="w-full px-3 py-2 bg-[#0B100E] border border-[#2C3833] text-xs  text-white focus:border-[#3DDBB0] focus:outline-none rounded-lg"
                          />
                          <div className="flex items-center justify-between gap-2">
                            {approvalConfirmed ? (
                              <span className="text-xs  text-emerald-400 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {isEn ? "Sent to the manager." : "Enviado ao gerente."}
                              </span>
                            ) : (
                              <span className="text-xs  text-[#8C9C95]">
                                {isEn ? "The reason is saved with the order" : "O motivo fica salvo no pedido"}
                              </span>
                            )}
                            <button
                              type="button"
                              disabled={!approvalReason.trim()}
                              onClick={() => setApprovalConfirmed(true)}
                              className="px-3 py-1.5 bg-[#3DDBB0] text-[#0B100E]  text-xs font-bold  disabled:opacity-40 disabled:pointer-events-none rounded-lg"
                            >
                              {isEn ? "Send" : "Enviar"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {viewState === "loading" && (
                    <div className="space-y-3" aria-busy="true">
                      <div className="flex items-center gap-2 text-xs  text-[#3DDBB0]">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>
                          {isEn
                            ? "Checking tax rules and stock"
                            : "Validando regras fiscais e estoque"}
                        </span>
                      </div>
                      <div className="space-y-2 animate-pulse">
                        <div className="h-4 bg-[#0B100E] rounded-lg w-3/4" />
                        <div className="h-4 bg-[#0B100E] rounded-lg w-1/2" />
                      </div>
                    </div>
                  )}

                  {viewState === "empty" && (
                    <div className="text-center space-y-2 py-2">
                      <Inbox className="w-6 h-6 text-[#8C9C95] mx-auto" />
                      <div className="text-sm font-medium text-white">
                        {isEn
                          ? "No orders waiting for approval"
                          : "Nenhum pedido aguardando aprovação"}
                      </div>
                      <p className="text-xs text-[#8C9C95] max-w-sm mx-auto">
                        {isEn
                          ? "Orders within the discount limit go straight to billing."
                          : "Pedidos dentro do limite de desconto seguem direto para o faturamento."}
                      </p>
                    </div>
                  )}

                  {viewState === "error" && (
                    <div className="flex items-start justify-between gap-4 p-4 border border-red-500/40 bg-red-950/20">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <span className="text-xs  text-red-300 font-semibold block">
                            {isEn
                              ? "The tax service didn't respond"
                              : "A SEFAZ não respondeu"}
                          </span>
                          <p className="text-xs text-[#BCC8C2] leading-relaxed">
                            {isEn
                              ? "Your order is saved. Try again, or issue it later."
                              : "O pedido está salvo. Tente de novo ou emita mais tarde."}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setViewState("ready")}
                        className="px-3 py-1.5 border border-[#2C3833] text-xs  text-white hover:border-[#3DDBB0] shrink-0"
                      >
                        {isEn ? "Retry" : "Tentar novamente"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
