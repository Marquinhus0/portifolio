/**
 * Dados fictícios do protótipo do SupplyHub.
 * Fornecedores, itens, pessoas e valores foram inventados.
 */

export type Txt = { pt: string; en: string };

export interface Item {
  id: string;
  name: Txt;
  qty: number;
  unit: Txt;
}

export interface Supplier {
  id: string;
  name: string;
  /** null = proposta ainda não chegou */
  prices: Record<string, number> | null;
  freight: number;
  ipi: number;
  leadDays: number;
  payment: Txt;
}

export const QUOTE = {
  code: "COT-2041",
  title: { pt: "Reposição de embalagens", en: "Packaging restock" } as Txt,
  site: "CD Campinas",
  deadline: { pt: "prazo hoje, 18h", en: "due today, 6 p.m." } as Txt,
};

export const ITEMS: Item[] = [
  { id: "i1", name: { pt: "Palete PBR 1,20 × 1,00 m", en: "PBR pallet 1.20 × 1.00 m" }, qty: 400, unit: { pt: "un", en: "pcs" } },
  { id: "i2", name: { pt: "Filme stretch 500 mm × 25 µm", en: "Stretch film 500 mm × 25 µm" }, qty: 300, unit: { pt: "rolos", en: "rolls" } },
  { id: "i3", name: { pt: "Fita adesiva 48 mm × 100 m", en: "Packing tape 48 mm × 100 m" }, qty: 1200, unit: { pt: "un", en: "pcs" } },
];

export const SUPPLIERS: Supplier[] = [
  {
    id: "parana",
    name: "Embalagens Paraná",
    prices: { i1: 95, i2: 38.5, i3: 4.1 },
    freight: 2800,
    ipi: 0.05,
    leadDays: 7,
    payment: { pt: "28 dias", en: "28 days" },
  },
  {
    id: "palletec",
    name: "Palletec Sul",
    prices: { i1: 89, i2: 41, i3: 4.4 },
    freight: 6900,
    ipi: 0.05,
    leadDays: 12,
    payment: { pt: "30/60 dias", en: "30/60 days" },
  },
  {
    id: "fortpack",
    name: "Fortpack Distribuidora",
    prices: { i1: 97.5, i2: 36.9, i3: 3.95 },
    freight: 0,
    ipi: 0.05,
    leadDays: 5,
    payment: { pt: "21 dias", en: "21 days" },
  },
  {
    id: "atlas",
    name: "Grupo Atlas Embalagens",
    prices: null,
    freight: 0,
    ipi: 0.05,
    leadDays: 0,
    payment: { pt: "—", en: "—" },
  },
];

export const REASONS: { id: string; label: Txt }[] = [
  { id: "prazo", label: { pt: "Prazo de entrega menor", en: "Shorter lead time" } },
  { id: "historico", label: { pt: "Histórico de qualidade", en: "Quality track record" } },
  { id: "pagamento", label: { pt: "Melhor condição de pagamento", en: "Better payment terms" } },
  { id: "homologado", label: { pt: "Único homologado para o item", en: "Only approved vendor for the item" } },
];

export const LIMITS = { buyer: 10000, manager: 50000 };

export const PEOPLE = {
  comprador: "Lucas Moreira",
  gerente: "Bruno Takeda",
  diretoria: "Cláudia Ramos",
};

export const itemsSubtotal = (s: Supplier) =>
  s.prices ? ITEMS.reduce((a, it) => a + it.qty * (s.prices![it.id] ?? 0), 0) : 0;
export const ipiValue = (s: Supplier) => itemsSubtotal(s) * s.ipi;
export const totalCost = (s: Supplier) => itemsSubtotal(s) + ipiValue(s) + s.freight;

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });
