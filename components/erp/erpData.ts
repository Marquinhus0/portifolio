/**
 * Dados fictícios do protótipo do ALFA ERP.
 * Códigos, marcas, clientes e valores foram inventados para a demonstração.
 */

export interface Part {
  id: string;
  code: string;
  oem: string;
  name: { pt: string; en: string };
  brand: string;
  fitment: string;
  /** termos de veículo usados pela busca */
  vehicles: string[];
  free: number;
  reserved: number;
  branches: { name: string; qty: number }[];
  price: number;
  equivalents: string[];
  /** item sem classificação fiscal (gera pendência no passo 3) */
  missingNcm?: boolean;
  // compras
  min: number;
  monthly: number;
  supplier: string;
  leadDays: number;
  cost: number;
  suggested: number;
}

export const PARTS: Part[] = [
  {
    id: "p1",
    code: "AP-2190",
    oem: "52098-STR",
    name: { pt: "Pastilha de freio dianteira cerâmica", en: "Ceramic front brake pads" },
    brand: "Freiotec",
    fitment: "Fiat Strada 1.3 / Argo 1.3 · 2020–2024",
    vehicles: ["strada", "argo", "fiat"],
    free: 5,
    reserved: 2,
    branches: [{ name: "Filial Sul", qty: 14 }],
    price: 189.9,
    equivalents: ["p2"],
    min: 20,
    monthly: 65,
    supplier: "Distribuidora Norte Freios",
    leadDays: 4,
    cost: 110,
    suggested: 30,
  },
  {
    id: "p2",
    code: "AP-2191",
    oem: "52098-STR",
    name: { pt: "Pastilha de freio dianteira (linha econômica)", en: "Front brake pads (economy line)" },
    brand: "Paralela",
    fitment: "Fiat Strada 1.3 / Argo 1.3 · 2020–2024",
    vehicles: ["strada", "argo", "fiat"],
    free: 0,
    reserved: 3,
    branches: [{ name: "Filial Sul", qty: 6 }],
    price: 129.9,
    equivalents: ["p1"],
    min: 10,
    monthly: 22,
    supplier: "Distribuidora Norte Freios",
    leadDays: 4,
    cost: 72,
    suggested: 20,
  },
  {
    id: "p3",
    code: "AP-4420",
    oem: "71752-EMB",
    name: { pt: "Kit embreagem 3 peças", en: "3-piece clutch kit" },
    brand: "Embrax",
    fitment: "Fiat Strada 1.4 · 2016–2020",
    vehicles: ["strada", "fiat"],
    free: 4,
    reserved: 1,
    branches: [{ name: "Filial Sul", qty: 2 }],
    price: 1240,
    equivalents: [],
    min: 6,
    monthly: 14,
    supplier: "Embrax Peças",
    leadDays: 7,
    cost: 820,
    suggested: 6,
  },
  {
    id: "p4",
    code: "AP-6075",
    oem: "94771-ONX",
    name: { pt: "Amortecedor traseiro", en: "Rear shock absorber" },
    brand: "Suspentec",
    fitment: "Chevrolet Onix 1.0 · 2019–2024",
    vehicles: ["onix", "chevrolet"],
    free: 12,
    reserved: 0,
    branches: [{ name: "Filial Sul", qty: 4 }],
    price: 389,
    equivalents: [],
    min: 8,
    monthly: 18,
    supplier: "Suspentec Indústria",
    leadDays: 6,
    cost: 240,
    suggested: 10,
  },
  {
    id: "p5",
    code: "AP-3310",
    oem: "93185-FLT",
    name: { pt: "Filtro de óleo", en: "Oil filter" },
    brand: "Filtrare",
    fitment: "Chevrolet Onix / Prisma 1.0 e 1.4",
    vehicles: ["onix", "prisma", "chevrolet"],
    free: 48,
    reserved: 4,
    branches: [{ name: "Filial Sul", qty: 30 }],
    price: 32.9,
    equivalents: [],
    min: 40,
    monthly: 120,
    supplier: "Filtrare Distribuição",
    leadDays: 3,
    cost: 18,
    suggested: 60,
  },
  {
    id: "p6",
    code: "AP-8812",
    oem: "92101-HBF",
    name: { pt: "Farol dianteiro direito", en: "Right headlamp" },
    brand: "Lumar",
    fitment: "Hyundai HB20 · 2020–2024",
    vehicles: ["hb20", "hyundai"],
    free: 3,
    reserved: 1,
    branches: [{ name: "Filial Sul", qty: 1 }],
    price: 685.5,
    equivalents: [],
    missingNcm: true,
    min: 4,
    monthly: 6,
    supplier: "Lumar Iluminação",
    leadDays: 10,
    cost: 430,
    suggested: 6,
  },
  {
    id: "p7",
    code: "AP-5120",
    oem: "24312-HBC",
    name: { pt: "Correia dentada", en: "Timing belt" },
    brand: "Dentax",
    fitment: "Hyundai HB20 1.0 · 2019–2024",
    vehicles: ["hb20", "hyundai"],
    free: 9,
    reserved: 2,
    branches: [{ name: "Filial Sul", qty: 5 }],
    price: 149,
    equivalents: [],
    min: 8,
    monthly: 15,
    supplier: "Dentax Correias",
    leadDays: 5,
    cost: 85,
    suggested: 12,
  },
  {
    id: "p8",
    code: "AP-7001",
    oem: "18855-IGN",
    name: { pt: "Vela de ignição (jogo com 4)", en: "Spark plugs (set of 4)" },
    brand: "Ignis",
    fitment: "Chevrolet Onix / Hyundai HB20 1.0",
    vehicles: ["onix", "hb20", "chevrolet", "hyundai"],
    free: 26,
    reserved: 0,
    branches: [{ name: "Filial Sul", qty: 18 }],
    price: 96,
    equivalents: [],
    min: 15,
    monthly: 40,
    supplier: "Ignis Autopeças",
    leadDays: 5,
    cost: 55,
    suggested: 20,
  },
];

export const part = (id: string) => PARTS.find((p) => p.id === id)!;

/** Dias de estoque livre, pela venda média diária. */
export const coverageDays = (p: Part) => Math.floor(p.free / (p.monthly / 30));

export const CUSTOMER = {
  name: "Oficina Boa Vista Ltda",
  doc: "12.345.678/0001-90",
  city: "Campinas · SP",
  creditLimit: 8000,
};

export const DISCOUNT_LIMIT = 10;
export const APPROVAL_LIMIT = 25000;
export const DELIVERY_FEE = 25;

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
