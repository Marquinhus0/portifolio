import type { Locale } from "@/context/LanguageContext";

/**
 * Resumo bilíngue de cada case, usado nos cards da Home e da página /work.
 * Mantém a vitrine separada do conteúdo longo de cada estudo (data/cases.ts).
 */
export interface CaseCardContent {
  name: string;
  tagline: string;
  category: string;
  badge: string;
  problem: string;
  role: string;
  deliverables: string[];
  outcomeLabel: string;
  outcome: string;
  cta: string;
}

export interface CaseCardEntry {
  kind: "real" | "authorial";
  platform: "web" | "mobile";
  accent: string;
  year: string;
  pt: CaseCardContent;
  en: CaseCardContent;
}

export const CASE_CARDS: Record<string, CaseCardEntry> = {
  "erp-enterprise-redesign": {
    kind: "real",
    platform: "web",
    accent: "#2F6FE4",
    year: "2020 – Atual",
    pt: {
      name: "ALFA ERP",
      tagline: "Balcão, fechamento de pedido e compras mais simples num ERP de autopeças em produção.",
      category: "Case real · ERP B2B",
      badge: "Case real · NDA",
      problem:
        "Três rotinas diárias (balcão de vendas, fechamento de pedido e sugestão de compras) tinham telas lotadas que atrasavam o atendimento e confundiam quem estava começando.",
      role: "Product Designer: discovery em campo, fluxos, Figma, critérios de aceite e QA com devs.",
      deliverables: ["Discovery em campo", "Fluxos", "Design System", "QA"],
      outcomeLabel: "Base",
      outcome: "15+ implantações acompanhadas e método de feedback adotado pela empresa",
      cta: "Ler o case",
    },
    en: {
      name: "ALFA ERP",
      tagline: "Simpler counter sales, order closing and purchasing in a live auto parts ERP.",
      category: "Real case · B2B ERP",
      badge: "Real case · NDA",
      problem:
        "Three daily routines (counter sales, order closing and purchase suggestions) had crowded screens that slowed service and confused new staff.",
      role: "Product Designer: field discovery, flows, Figma, acceptance criteria and QA with devs.",
      deliverables: ["Field discovery", "Flows", "Design System", "QA"],
      outcomeLabel: "Grounded in",
      outcome: "15+ rollouts followed on site and a feedback method adopted company-wide",
      cta: "Read the case",
    },
  },
  "peca-certa-mobile-b2b": {
    kind: "authorial",
    platform: "mobile",
    accent: "#E8590C",
    year: "2026",
    pt: {
      name: "Peça Certa",
      tagline: "App para oficinas pedirem autopeças pela placa do carro, sem áudio no WhatsApp nem peça errada.",
      category: "Estudo autoral · Mobile B2B",
      badge: "Novo · Estudo autoral",
      problem:
        "Oficinas pedem peças por WhatsApp e telefone com descrições vagas. O balcão perde tempo confirmando aplicação, e a peça errada deixa o carro parado no elevador.",
      role: "Product Designer: problema, jornada, arquitetura mobile, UI, estados de erro e protótipo em código.",
      deliverables: ["Jornada", "Mobile UI", "Estados de erro", "Protótipo"],
      outcomeLabel: "Meta",
      outcome: "Pedido completo em menos de 2 minutos e menos devoluções por aplicação errada",
      cta: "Ver o case e o protótipo",
    },
    en: {
      name: "Peça Certa",
      tagline: "An app for repair shops to order auto parts by license plate, with no voice notes and no wrong parts.",
      category: "Independent study · B2B mobile",
      badge: "New · Independent study",
      problem:
        "Repair shops order parts over WhatsApp and phone calls with vague descriptions. The counter loses time confirming fitment, and a wrong part leaves the car stuck on the lift.",
      role: "Product Designer: problem framing, journey, mobile architecture, UI, error states and coded prototype.",
      deliverables: ["Journey", "Mobile UI", "Error states", "Prototype"],
      outcomeLabel: "Target",
      outcome: "A full order in under 2 minutes and fewer returns caused by wrong fitment",
      cta: "See case and prototype",
    },
  },
  "supplyhub-procurement-b2b": {
    kind: "authorial",
    platform: "web",
    accent: "#16845A",
    year: "2024",
    pt: {
      name: "SupplyHub",
      tagline: "Cotações de vários fornecedores numa tabela só, comparando o custo final e não só o preço.",
      category: "Estudo autoral · Compras B2B",
      badge: "Estudo autoral",
      problem:
        "Cotações chegavam por e-mail e PDF. O comprador somava frete e impostos na mão e a aprovação acontecia por mensagem, sem histórico.",
      role: "Product Designer: fluxo de compra, tabela comparativa, alçadas de aprovação, permissões e protótipo em React.",
      deliverables: ["Fluxo de compra", "Tabelas densas", "Permissões", "Protótipo"],
      outcomeLabel: "Meta",
      outcome: "Comparar propostas na própria tela, sem exportar para planilha",
      cta: "Ver o case e o protótipo",
    },
    en: {
      name: "SupplyHub",
      tagline: "Quotes from several suppliers in one table, comparing final cost instead of unit price.",
      category: "Independent study · B2B procurement",
      badge: "Independent study",
      problem:
        "Quotes arrived by email and PDF. Buyers added freight and taxes by hand and approvals happened in chat, with no record.",
      role: "Product Designer: purchasing flow, comparison table, approval limits, permissions and React prototype.",
      deliverables: ["Purchasing flow", "Dense tables", "Permissions", "Prototype"],
      outcomeLabel: "Target",
      outcome: "Compare proposals on screen, without exporting to a spreadsheet",
      cta: "See case and prototype",
    },
  },
  "flow-crm-b2b": {
    kind: "authorial",
    platform: "web",
    accent: "#1683E8",
    year: "2024",
    pt: {
      name: "Flow CRM",
      tagline: "Um CRM que mostra para quem ligar hoje, o que está parado e por que a venda foi perdida.",
      category: "Estudo autoral · CRM B2B",
      badge: "Estudo autoral",
      problem:
        "Vendedores B2B começavam o dia sem saber quem precisava de retorno. Propostas esfriavam e ninguém registrava o motivo da perda.",
      role: "Product Designer: funil, painel do cliente, rotina de retornos, design system e protótipo em React.",
      deliverables: ["Funil", "Kanban", "Design System", "Protótipo"],
      outcomeLabel: "Meta",
      outcome: "Nenhuma negociação sem próximo passo definido",
      cta: "Ver o case e o protótipo",
    },
    en: {
      name: "Flow CRM",
      tagline: "A CRM that shows who to call today, which deals are stuck and why a sale was lost.",
      category: "Independent study · B2B CRM",
      badge: "Independent study",
      problem:
        "B2B reps started the day without knowing who needed a follow-up. Proposals went cold and nobody recorded why deals were lost.",
      role: "Product Designer: pipeline, client panel, follow-up routine, design system and React prototype.",
      deliverables: ["Pipeline", "Kanban", "Design System", "Prototype"],
      outcomeLabel: "Target",
      outcome: "No open deal without a defined next step",
      cta: "See case and prototype",
    },
  },
  "frame-interactive-video": {
    kind: "authorial",
    platform: "web",
    accent: "#FF5352",
    year: "2024",
    pt: {
      name: "Frame",
      tagline: "Um YouTube melhorado: o layout que todos conhecem, com capítulos, busca na fala, notas e modo foco.",
      category: "Exploração · Vídeo",
      badge: "Exploração",
      problem: "No YouTube, achar um trecho, lembrar o que foi dito e anotar exigem sair do player.",
      role: "Product Designer: arquitetura da tela, UX/UI e protótipo em código.",
      deliverables: ["Layout", "Interação", "Protótipo"],
      outcomeLabel: "Meta",
      outcome: "Achar um trecho na metade do tempo",
      cta: "Ver exploração",
    },
    en: {
      name: "Frame",
      tagline: "A better YouTube: the layout everyone knows, plus chapters, transcript search, notes and focus mode.",
      category: "Exploration · Video",
      badge: "Exploration",
      problem: "On YouTube, finding a passage, recalling what was said and taking notes mean leaving the player.",
      role: "Product Designer: screen architecture, UX/UI and coded prototype.",
      deliverables: ["Layout", "Interaction", "Prototype"],
      outcomeLabel: "Target",
      outcome: "Find a passage in half the time",
      cta: "See exploration",
    },
  },
  "pulse-social-network": {
    kind: "authorial",
    platform: "mobile",
    accent: "#6D5DF5",
    year: "2024",
    pt: {
      name: "Pulse",
      tagline: "Rede social mobile organizada por assunto, com feed útil já no primeiro acesso.",
      category: "Exploração · App mobile",
      badge: "Exploração",
      problem: "Quem chega numa rede social nova vê um feed genérico até seguir dezenas de contas.",
      role: "Product Designer: arquitetura, fluxos, UI e protótipo em código.",
      deliverables: ["Arquitetura", "Fluxos mobile", "Protótipo"],
      outcomeLabel: "Meta",
      outcome: "Feed relevante a partir de 3 assuntos escolhidos",
      cta: "Ver exploração",
    },
    en: {
      name: "Pulse",
      tagline: "A topic-first mobile social app with a useful feed from the first session.",
      category: "Exploration · Mobile app",
      badge: "Exploration",
      problem: "New users of a social app see a generic feed until they follow dozens of accounts.",
      role: "Product Designer: architecture, flows, UI and coded prototype.",
      deliverables: ["Architecture", "Mobile flows", "Prototype"],
      outcomeLabel: "Target",
      outcome: "A relevant feed from 3 chosen topics",
      cta: "See exploration",
    },
  },
};

export function getCaseCard(slug: string, locale: Locale): (CaseCardContent & Omit<CaseCardEntry, "pt" | "en">) | null {
  const entry = CASE_CARDS[slug];
  if (!entry) return null;
  const { pt, en, ...rest } = entry;
  return { ...rest, ...(locale === "en" ? en : pt) };
}
