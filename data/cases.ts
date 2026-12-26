import type { CaseStudy } from "@/types";

/**
 * Índice dos cases: só o necessário para rotas, metadados, listas e busca.
 * O conteúdo de cada case fica em data/{erp,pecaCerta,supply,flow,frame,pulse}.ts
 * e o texto dos cards em data/caseCards.ts.
 */
export const casesData: CaseStudy[] = [
  {
    id: "case-01",
    slug: "erp-enterprise-redesign",
    number: "01",
    title: "ALFA ERP: Evolução da experiência de um sistema de gestão para autopeças",
    subtitle: "Como redesenhei o balcão de vendas, o fechamento de pedidos e a sugestão de compras de um ERP de autopeças. As três rotinas estão em produção; as telas do case são reconstruções sob NDA.",
    category: "ERP Corporativo • Setor de Autopeças (case profissional)",
    year: "2023 – Atual",
    company: "ALFA Software (sob NDA)",
    role: "Product Designer",
    tags: [
      "Case profissional",
      "NDA",
      "ERP Autopeças",
      "Pesquisa e fluxos",
      "Design System",
      "Implantação e QA"
    ],
    featured: true,
    coverImage: "/cases/erp-alfa-cover.jpg",
    isConcept: false
  },
  {
    id: "case-06",
    slug: "peca-certa-mobile-b2b",
    number: "02",
    title: "Peça Certa: pedido de autopeças pela placa do carro",
    subtitle: "App mobile para oficinas pedirem peças à distribuidora pela placa, com compatibilidade, preço e prazo de entrega na mesma tela.",
    category: "Estudo Autoral Mobile B2B • Autopeças e oficinas",
    year: "2026 (Estudo Autoral)",
    company: "Estudo Autoral (Dados Fictícios)",
    role: "Product Designer (end-to-end)",
    tags: [
      "Estudo Autoral",
      "Mobile B2B",
      "Autopeças",
      "Estados de Erro",
      "Protótipo"
    ],
    featured: true,
    coverImage: "/cases/peca-certa-cover.jpg",
    isConcept: true
  },
  {
    id: "case-02",
    slug: "supplyhub-procurement-b2b",
    number: "03",
    title: "SupplyHub: comprar pelo custo total, aprovar com contexto",
    subtitle: "Estudo autoral para organizar compras corporativas: abertura de pedido, cotação com vários fornecedores, cálculo do custo real (com impostos e frete) e aprovação por valor.",
    category: "Estudo Autoral B2B • Compras e fornecedores",
    year: "2024 (Estudo Autoral)",
    company: "Projeto Autoral",
    role: "Product Designer (Fluxos B2B, UX/UI e protótipo em React)",
    tags: [
      "Compras B2B",
      "Cotações",
      "Comparação de Fornecedores",
      "Custo Total",
      "Fluxo de Aprovação",
      "Estudo Autoral"
    ],
    featured: true,
    coverImage: "/cases/supplyhub-studio-cover.jpg",
    isConcept: true
  },
  {
    id: "case-03",
    slug: "flow-crm-b2b",
    number: "04",
    title: "Flow CRM: o dia do vendedor B2B, sem negócio esquecido",
    subtitle: "Estudo autoral de CRM para vendas entre empresas: visão clara do funil, alertas de clientes sem retorno e ações rápidas para o vendedor ganhar tempo.",
    category: "Estudo Autoral CRM • Vendas B2B",
    year: "2024 (Estudo Autoral)",
    company: "Projeto Autoral",
    role: "Product Designer (Fluxos Comerciais, UX/UI e protótipo em React)",
    tags: [
      "Flow CRM",
      "CRM B2B",
      "Quadro Kanban",
      "Gestão de Clientes",
      "Produtividade Comercial",
      "Estudo Autoral"
    ],
    featured: true,
    coverImage: "/cases/flow-crm-studio-cover.jpg",
    isConcept: true
  },
  {
    id: "case-04",
    slug: "frame-interactive-video",
    number: "05",
    title: "Frame: um YouTube melhorado",
    subtitle: "Player com o layout familiar do YouTube e o que nele falta ou fica escondido: capítulos com prévia, busca no que foi dito, notas com minuto, resumo e modo foco.",
    category: "Estudo Autoral • Vídeo",
    year: "2024 (Estudo Autoral)",
    company: "Projeto Autoral",
    role: "Product Designer (Experiência do Player, Fluxos e protótipo)",
    tags: [
      "Vídeo Interativo",
      "YouTube melhorado",
      "Player UX",
      "Notas Sincronizadas",
      "Atalhos de Teclado",
      "Estudo Autoral"
    ],
    featured: true,
    coverImage: "/cases/frame-studio-cover.jpg",
    isConcept: true
  },
  {
    id: "case-05",
    slug: "pulse-social-network",
    number: "06",
    title: "Pulse: rede social por assuntos",
    subtitle: "Estudo autoral de aplicativo social que organiza o conteúdo pelos temas que você gosta, sem disputa por curtidas nem feed bagunçado.",
    category: "Estudo Autoral • App Mobile e comunidades",
    year: "2024 (Estudo Autoral)",
    company: "Projeto Autoral",
    role: "Product Designer (Conceito, Arquitetura Mobile, UX/UI e protótipo)",
    tags: [
      "App Mobile",
      "Comunidades",
      "Arquitetura da Informação",
      "Descoberta de Conteúdo",
      "Leitura Calma",
      "Estudo Autoral"
    ],
    featured: true,
    coverImage: "/cases/pulse-dark-cover.jpg",
    isConcept: true
  }
];
