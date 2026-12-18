/**
 * Dados fictícios do protótipo do Flow CRM.
 * Empresas, pessoas, telefones e valores foram inventados.
 */

export type Txt = { pt: string; en: string };
export type Stage = "novo" | "qualificacao" | "proposta" | "negociacao" | "ganho";
export type LossReason = "preco" | "concorrente" | "orcamento" | "prazo" | "resposta";
export type EventKind = "call" | "whats" | "meeting" | "note" | "stage" | "created";

export interface TimelineEvent {
  kind: EventKind;
  text: Txt;
  /** dias atrás (0 = hoje) */
  ago: number;
}

export interface Deal {
  id: string;
  company: string;
  contact: string;
  role: Txt;
  value: number;
  stage: Stage;
  /** due: dias a partir de hoje (negativo = atrasado) */
  next: { text: Txt; due: number } | null;
  /** dias desde o último contato registrado */
  idle: number;
  source: Txt;
  timeline: TimelineEvent[];
}

export const STAGES: { id: Stage; label: Txt }[] = [
  { id: "novo", label: { pt: "Novo contato", en: "New contact" } },
  { id: "qualificacao", label: { pt: "Qualificação", en: "Qualified" } },
  { id: "proposta", label: { pt: "Proposta", en: "Proposal" } },
  { id: "negociacao", label: { pt: "Negociação", en: "Negotiation" } },
  { id: "ganho", label: { pt: "Ganho", en: "Won" } },
];

export const LOSS_REASONS: { id: LossReason; label: Txt }[] = [
  { id: "preco", label: { pt: "Preço", en: "Price" } },
  { id: "concorrente", label: { pt: "Concorrente", en: "Competitor" } },
  { id: "orcamento", label: { pt: "Sem orçamento", en: "No budget" } },
  { id: "prazo", label: { pt: "Prazo de entrega", en: "Delivery time" } },
  { id: "resposta", label: { pt: "Sem resposta", en: "No reply" } },
];

/** Sugestões de próximo passo por etapa */
export const NEXT_SUGGESTIONS: Record<Stage, Txt[]> = {
  novo: [
    { pt: "Primeira ligação", en: "First call" },
    { pt: "Qualificar por WhatsApp", en: "Qualify over WhatsApp" },
  ],
  qualificacao: [
    { pt: "Marcar reunião com quem decide", en: "Book a meeting with the decision maker" },
    { pt: "Enviar apresentação", en: "Send the deck" },
  ],
  proposta: [
    { pt: "Enviar proposta", en: "Send proposal" },
    { pt: "Confirmar recebimento da proposta", en: "Confirm the proposal was received" },
  ],
  negociacao: [
    { pt: "Responder contraproposta", en: "Reply to counteroffer" },
    { pt: "Enviar contrato", en: "Send contract" },
  ],
  ganho: [{ pt: "Agendar implantação", en: "Schedule onboarding" }],
};

export const WHATS_TEMPLATES: { id: string; label: Txt; body: Txt }[] = [
  {
    id: "retomar",
    label: { pt: "Retomar proposta", en: "Follow up on proposal" },
    body: {
      pt: "Oi, {nome}! Tudo bem? Conseguiu olhar a proposta que enviei? Posso te ligar hoje para tirar dúvidas.",
      en: "Hi {nome}! Did you get a chance to look at the proposal I sent? I can call you today to answer any questions.",
    },
  },
  {
    id: "reuniao",
    label: { pt: "Confirmar reunião", en: "Confirm meeting" },
    body: {
      pt: "Oi, {nome}! Confirmando nossa conversa. Qual horário fica melhor para você esta semana?",
      en: "Hi {nome}! Following up on our chat. What time works best for you this week?",
    },
  },
  {
    id: "contrato",
    label: { pt: "Enviar contrato", en: "Send contract" },
    body: {
      pt: "Oi, {nome}! Segue o contrato com as condições que combinamos. Qualquer ajuste, me avisa por aqui.",
      en: "Hi {nome}! Here's the contract with the terms we agreed on. Let me know here if anything needs changing.",
    },
  },
];

const t = (pt: string, en: string): Txt => ({ pt, en });

export const INITIAL_DEALS: Deal[] = [
  {
    id: "d1",
    company: "Distribuidora Vale Sul",
    contact: "Ana Prado",
    role: t("Gerente de compras", "Purchasing manager"),
    value: 48000,
    stage: "proposta",
    next: { text: t("Ligar para negociar prazo", "Call to negotiate timeline"), due: -2 },
    idle: 5,
    source: t("Indicação", "Referral"),
    timeline: [
      { kind: "whats", text: t("Proposta enviada pelo WhatsApp", "Proposal sent over WhatsApp"), ago: 5 },
      { kind: "meeting", text: t("Reunião de apresentação", "Intro meeting"), ago: 9 },
      { kind: "created", text: t("Negócio criado", "Deal created"), ago: 14 },
    ],
  },
  {
    id: "d2",
    company: "Rede AutoMais",
    contact: "Paulo Reis",
    role: t("Diretor de operações", "Operations director"),
    value: 120000,
    stage: "negociacao",
    next: { text: t("Enviar contrato revisado", "Send revised contract"), due: 0 },
    idle: 1,
    source: t("Evento", "Event"),
    timeline: [
      { kind: "call", text: t("Ligação: pediu 5% de desconto", "Call: asked for a 5% discount"), ago: 1 },
      { kind: "stage", text: t("Movido para Negociação", "Moved to Negotiation"), ago: 4 },
      { kind: "created", text: t("Negócio criado", "Deal created"), ago: 21 },
    ],
  },
  {
    id: "d3",
    company: "Metalúrgica Ipê",
    contact: "Luiza Campos",
    role: t("Coordenadora de suprimentos", "Supply coordinator"),
    value: 32500,
    stage: "qualificacao",
    next: { text: t("Marcar demo com o diretor", "Book a demo with the director"), due: 0 },
    idle: 4,
    source: t("Site", "Website"),
    timeline: [
      { kind: "call", text: t("Ligação de qualificação", "Qualification call"), ago: 4 },
      { kind: "created", text: t("Negócio criado", "Deal created"), ago: 6 },
    ],
  },
  {
    id: "d4",
    company: "Horizonte Logística",
    contact: "Diego Alves",
    role: t("Gerente administrativo", "Admin manager"),
    value: 75000,
    stage: "proposta",
    next: { text: t("Confirmar recebimento da proposta", "Confirm the proposal was received"), due: 1 },
    idle: 3,
    source: t("WhatsApp", "WhatsApp"),
    timeline: [
      { kind: "note", text: t("Proposta enviada por e-mail", "Proposal emailed"), ago: 3 },
      { kind: "created", text: t("Negócio criado", "Deal created"), ago: 12 },
    ],
  },
  {
    id: "d5",
    company: "Farmácias Bem Estar",
    contact: "Cláudia Nunes",
    role: t("Sócia", "Partner"),
    value: 18900,
    stage: "novo",
    next: { text: t("Primeira ligação", "First call"), due: 0 },
    idle: 0,
    source: t("Site", "Website"),
    timeline: [{ kind: "created", text: t("Negócio criado pelo formulário do site", "Deal created from the website form"), ago: 0 }],
  },
  {
    id: "d6",
    company: "Atacado Costa Norte",
    contact: "Fábio Lima",
    role: t("Comprador", "Buyer"),
    value: 56000,
    stage: "negociacao",
    next: { text: t("Responder contraproposta", "Reply to counteroffer"), due: -1 },
    idle: 2,
    source: t("Prospecção", "Outbound"),
    timeline: [
      { kind: "whats", text: t("Mandou contraproposta de prazo", "Sent a timeline counteroffer"), ago: 2 },
      { kind: "created", text: t("Negócio criado", "Deal created"), ago: 18 },
    ],
  },
  {
    id: "d7",
    company: "Clínicas Viva",
    contact: "Sandra Melo",
    role: t("Gerente financeira", "Finance manager"),
    value: 22000,
    stage: "novo",
    next: { text: t("Qualificar por WhatsApp", "Qualify over WhatsApp"), due: 2 },
    idle: 0,
    source: t("Indicação", "Referral"),
    timeline: [{ kind: "created", text: t("Negócio criado", "Deal created"), ago: 0 }],
  },
  {
    id: "d8",
    company: "Construtora Prisma",
    contact: "Rui Teixeira",
    role: t("Diretor de compras", "Procurement director"),
    value: 210000,
    stage: "qualificacao",
    next: { text: t("Reunião com a engenharia", "Meeting with engineering"), due: 3 },
    idle: 1,
    source: t("Evento", "Event"),
    timeline: [
      { kind: "meeting", text: t("Visita ao canteiro", "Site visit"), ago: 1 },
      { kind: "created", text: t("Negócio criado", "Deal created"), ago: 7 },
    ],
  },
  {
    id: "d9",
    company: "Supermercados Bom Preço",
    contact: "Helena Dias",
    role: t("Diretora", "Director"),
    value: 64000,
    stage: "ganho",
    next: null,
    idle: 0,
    source: t("Indicação", "Referral"),
    timeline: [
      { kind: "stage", text: t("Contrato assinado", "Contract signed"), ago: 0 },
      { kind: "created", text: t("Negócio criado", "Deal created"), ago: 30 },
    ],
  },
];

export const IDLE_LIMIT = 3;

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export const brlShort = (n: number, locale: "pt" | "en" = "pt") =>
  n >= 1000
    ? locale === "en"
      ? `R$ ${(n / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}k`
      : `R$ ${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil`
    : brl(n);

export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
