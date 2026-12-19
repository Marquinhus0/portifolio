import type { ExperienceItem, SkillCategory } from "@/types";
import type { Locale } from "@/context/LanguageContext";
import { CANONICAL_EXPERIENCE } from "@/data/careerProfile";

export const NAV_TRANSLATIONS = {
  pt: {
    links: {
      home: "Início",
      work: "Projetos",
      decisionLab: "Decision Lab",
      about: "Sobre",
      contact: "Contato",
    },
    available: "Disponível",
    availableTitle: "Disponível para novas oportunidades e projetos",
    resume: "Currículo",
    openMenu: "Abrir menu",
    brandAria: "Marcus Ritta - Início",
    mainNavAria: "Navegação principal",
  },
  en: {
    links: {
      home: "Home",
      work: "Projects",
      decisionLab: "Decision Lab",
      about: "About",
      contact: "Contact",
    },
    available: "Available",
    availableTitle: "Open to new roles and B2B product engagements",
    resume: "Resume",
    openMenu: "Toggle menu",
    brandAria: "Marcus Ritta - Home",
    mainNavAria: "Main navigation",
  },
} as const;

export const FOOTER_TRANSLATIONS = {
  pt: {
    tagline: "Sistemas de Gestão • Plataformas B2B • Produtos Digitais Complexos",
    navAria: "Navegação do rodapé",
    links: [
      { name: "Início", href: "/" },
      { name: "Projetos", href: "/work" },
      { name: "Decision Lab", href: "/decision-lab" },
      { name: "Sobre", href: "/about" },
      { name: "Currículo", href: "/resume" },
      { name: "Contato", href: "/contact" },
    ],
    rights: "Todos os direitos reservados.",
    location: "Brasil • Remoto / Híbrido",
  },
  en: {
    tagline: "Management Systems • B2B Platforms • Complex Digital Products",
    navAria: "Footer navigation",
    links: [
      { name: "Home", href: "/" },
      { name: "Projects", href: "/work" },
      { name: "Decision Lab", href: "/decision-lab" },
      { name: "About", href: "/about" },
      { name: "Resume", href: "/resume" },
      { name: "Contact", href: "/contact" },
    ],
    rights: "All rights reserved.",
    location: "Brazil • Remote / Hybrid",
  },
} as const;

export const CASE_CARD_COPY: Record<
  Locale,
  Record<string, { title: string; subtitle: string; domainLabel: string; cta: string; year?: string }>
> = {
  pt: {
    "pulse-social-network": {
      title: "PULSE: Rede Social Focada em Presença",
      subtitle:
        "Rede social mobile-first desenhada para leitura calma, publicações intencionais e conexões por interesse sem ruído algorítmico.",
      domainLabel: "Consumer Social • Mobile App",
      cta: "Ver Estudo de Caso",
      year: "2024 (Estudo Autoral)",
    },
    "frame-interactive-video": {
      title: "FRAME: Streaming Cinemático & Notas Vivas",
      subtitle:
        "Plataforma de cinema e arquitetura onde cada segundo do vídeo carrega plantas interativas, contexto histórico e caderno de estudos.",
      domainLabel: "Cinema & Mídia Interativa",
      cta: "Ver Case & Protótipo Interativo",
      year: "2024 (Estudo Autoral)",
    },
    "flow-crm-b2b": {
      title: "FLOW CRM: Pipeline & Operação Comercial B2B",
      subtitle:
        "Estudo autoral com sandbox navegável em React para gestão visual de oportunidades, funil Kanban e alertas de follow-up com dados demonstrativos.",
      domainLabel: "CRM Comercial B2B",
      cta: "Ver Estudo & Sandbox Interativo",
      year: "2024 (Estudo Autoral)",
    },
    "supplyhub-procurement-b2b": {
      title: "SupplyHub: Procurement & Cotações B2B",
      subtitle:
        "Suite conceitual enterprise com sandbox navegável para gestão de cotações, mapa comparativo de preços e ordens de compra.",
      domainLabel: "Compras & Suprimentos B2B",
      cta: "Ver Estudo & Sandbox Interativo",
      year: "2024 (Estudo Autoral)",
    },
    "erp-enterprise-redesign": {
      title: "ALFA ERP: balcão, fechamento e compras",
      subtitle:
        "Case profissional sob NDA: três rotinas de um ERP de autopeças redesenhadas e em produção (telas reconstruídas).",
      domainLabel: "ERP B2B • NDA",
      cta: "Ler o case",
      year: "2023 - Atual",
    },
  },
  en: {
    "pulse-social-network": {
      title: "PULSE: Calm Presence Social App",
      subtitle:
        "Mobile-first social app built for calm reading, intentional publishing, and interest-driven communities without algorithmic feeds.",
      domainLabel: "Consumer Social • Mobile App",
      cta: "Read Case Study",
      year: "2024 (Independent Study)",
    },
    "frame-interactive-video": {
      title: "FRAME: Cinema Streaming & Living Notes",
      subtitle:
        "Cinema and architecture platform where every video timestamp carries interactive blueprints, historical context, and study notes.",
      domainLabel: "Cinema & Interactive Media",
      cta: "View Case & Functional Prototype",
      year: "2024 (Independent Study)",
    },
    "flow-crm-b2b": {
      title: "FLOW CRM: B2B Revenue Pipeline & Operations",
      subtitle:
        "Independent study with a navigable React sandbox for B2B pipeline tracking, Kanban stages, and SLA follow-ups using synthetic demo data.",
      domainLabel: "B2B Sales CRM",
      cta: "View Study & Interactive Sandbox",
      year: "2024 (Independent Study)",
    },
    "supplyhub-procurement-b2b": {
      title: "SupplyHub: B2B Procurement & RFQ Matrix",
      subtitle:
        "Conceptual B2B procurement suite with an interactive sandbox unifying RFQ collection, side-by-side matrices, and approval tiers.",
      domainLabel: "Procurement & Supply B2B",
      cta: "View Study & Interactive Sandbox",
      year: "2024 (Independent Study)",
    },
    "erp-enterprise-redesign": {
      title: "ALFA ERP: counter, checkout and purchasing",
      subtitle:
        "Professional case under NDA: three auto parts ERP routines redesigned and in production (rebuilt screens).",
      domainLabel: "B2B ERP • NDA",
      cta: "Read the case",
      year: "2023 - Present",
    },
  },
};

export const EXPERIENCE_TRANSLATIONS: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    respLabel: string;
    impactLabel: string;
    itemsEn?: ExperienceItem[];
  }
> = {
  pt: {
    eyebrow: "[Trajetória Profissional]",
    title: "Experiência",
    subtitle:
      "Vivência sólida no desenvolvimento de sistemas complexos, da análise de regras de negócio de ERP ao Product Design, do discovery aos testes.",
    respLabel: "Responsabilidades:",
    impactLabel: "Resultados & Impacto:",
  },
  en: {
    eyebrow: "[Professional Track Record]",
    title: "Experience",
    subtitle:
      "Hands-on track record building complex enterprise software, combining ERP business rules with Product Design from discovery to QA.",
    respLabel: "Responsibilities:",
    impactLabel: "Outcomes & Impact:",
    itemsEn: CANONICAL_EXPERIENCE.en,
  },
};

export const SKILLS_TRANSLATIONS: Record<
  Locale,
  { eyebrow: string; title: string; subtitle: string; itemsEn?: SkillCategory[] }
> = {
  pt: {
    eyebrow: "[Domínio & Ferramentas]",
    title: "Competências",
    subtitle:
      "Habilidades e ferramentas organizadas por área, com foco em softwares de gestão, plataformas B2B e rotinas de trabalho.",
  },
  en: {
    eyebrow: "[Capabilities & Stack]",
    title: "Skills",
    subtitle:
      "Capabilities organized by discipline, focused on enterprise management tools, B2B SaaS, and real delivery workflows.",
    itemsEn: [
      {
        category: "PRODUCT",
        description:
          "Strategic product framing, impact-oriented prioritization, and continuous de-risking.",
        skills: [
          "Product Discovery",
          "Product Strategy",
          "Prioritization",
          "Problem Framing",
          "Product Thinking",
          "Data-Informed Decisions",
        ],
      },
      {
        category: "UX & RESEARCH",
        description:
          "User investigation, journey mapping, and clear architecture for complex workflows.",
        skills: [
          "User Research",
          "User Interviews",
          "Field Observation",
          "Usability Testing",
          "User Flows",
          "Information Architecture",
          "Journey Mapping",
        ],
      },
      {
        category: "DESIGN",
        description:
          "High-fidelity visual systems, reusable component libraries, and accessibility.",
        skills: [
          "Figma",
          "Prototyping",
          "Design Systems",
          "UI Design",
          "Wireframes",
          "Accessibility",
          "Design QA",
        ],
      },
      {
        category: "TECHNOLOGY",
        description:
          "Technical stack organized across interactive code prototyping, web foundations, and API/engineering validation.",
        skills: [
          "React",
          "TypeScript",
          "HTML",
          "CSS",
          "Vue.js",
          "APIs",
          "Postman",
          "Technical Collaboration",
        ],
        groups: [
          {
            label: "Code Prototyping",
            items: ["React", "TypeScript"],
          },
          {
            label: "Web Development",
            items: ["HTML", "CSS", "Vue.js"],
          },
          {
            label: "Integration & Validation",
            items: ["APIs", "Postman", "Technical Collaboration"],
          },
        ],
      },
      {
        category: "QUALITY",
        description:
          "Pre-release functional validation, structured acceptance criteria, edge-case mapping, and regression testing with engineering.",
        skills: [
          "QA",
          "Functional Testing",
          "Acceptance Criteria",
          "Edge Cases",
          "Regression Testing",
        ],
      },
    ],
  },
};

export const PHILOSOPHY_TRANSLATIONS = {
  pt: {
    eyebrow: "[Filosofia de Trabalho]",
    quote:
      "Um bom produto é aquele que resolve o problema do negócio sem complicar o dia de quem está usando.",
  },
  en: {
    eyebrow: "[Work Philosophy]",
    quote:
      "A great product solves the business problem without complicating the day of the person using it.",
  },
} as const;

export const CONTACT_BLOCK_TRANSLATIONS = {
  pt: {
    eyebrow: "[Contato Direto]",
    titleLine1: "Tem um desafio no seu produto?",
    titleLine2: "Vamos torná-lo mais simples de usar.",
    desc: "Ajudo times e empresas a desenharem interfaces claras para sistemas de gestão, plataformas B2B e ferramentas de trabalho.",
    primaryChannel: "Canal Principal:",
    copied: "Copiado",
    copyAria: "Copiar endereço de e-mail",
    emailBtn: "Entrar em Contato",
    briefBtn: "Montar briefing rápido",
    linksLabel: "Redes & Canais:",
  },
  en: {
    eyebrow: "[Direct Contact]",
    titleLine1: "Solving friction in your product?",
    titleLine2: "Let's make it easier to use.",
    desc: "I help product teams design clear, reliable interfaces for enterprise systems, B2B SaaS, and daily operational tools.",
    primaryChannel: "Direct Channel:",
    copied: "Copied",
    copyAria: "Copy email address",
    emailBtn: "Send Email",
    briefBtn: "Build Quick Brief",
    linksLabel: "Links & Channels:",
  },
} as const;

export const WORK_PAGE_TRANSLATIONS = {
  pt: {
    eyebrow: "[Projetos]",
    title: "Projetos selecionados",
    subtitle:
      "Um case real de ERP na ALFA Software e estudos autorais em compras, CRM, mobile B2B, vídeo e social. Todos com fluxos claros e protótipos navegáveis.",
    filterLabel: "Filtrar:",
    showing: (shown: number, total: number) => `Mostrando ${shown} de ${total} projetos`,
    filters: {
      all: "Todos",
      b2b: "B2B & ERP",
      consumer: "Vídeo & Mobile",
      live: "Com Protótipo",
    },
    ndaEyebrow: "Experiência Real • ALFA Software",
    ndaTitle: "Evolução Real de Sistema ERP (Case [01] NDA-Safe)",
    ndaDesc:
      "O Case [01] mostra melhorias reais feitas no ERP da ALFA Software com dados ilustrativos. Os projetos [02] a [05] são estudos autorais com protótipos funcionais.",
    ndaCta: "Abrir Case do ALFA ERP",
  },
  en: {
    eyebrow: "[Projects]",
    title: "Selected projects",
    subtitle:
      "One real ERP case at ALFA Software plus independent studies in procurement, CRM, B2B mobile, video and social. All with clear flows and navigable prototypes.",
    filterLabel: "Filter:",
    showing: (shown: number, total: number) => `Showing ${shown} of ${total} projects`,
    filters: {
      all: "All",
      b2b: "B2B & ERP",
      consumer: "Video & Mobile",
      live: "Live Prototype",
    },
    ndaEyebrow: "Real Experience • ALFA Software",
    ndaTitle: "Real ERP System Evolution (Case [01] NDA-Safe)",
    ndaDesc:
      "Case [01] presents real ERP improvements at ALFA Software using illustrative data. Projects [02] to [05] are independent studies with interactive prototypes.",
    ndaCta: "Open ALFA ERP Case",
  },
} as const;
