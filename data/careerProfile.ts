import type { ExperienceItem } from "@/types";
import type { Locale } from "@/context/LanguageContext";

export interface CareerMetricItem {
  value: string;
  label: string;
  sub: string;
}

export interface AlfaNarrativeContent {
  eyebrow: string;
  heading: string;
  summary: string;
  paragraphs: string[];
  quote: string;
}

export const CAREER_METRICS: Record<Locale, CareerMetricItem[]> = {
  pt: [
    {
      value: "2020 - Atual",
      label: "Experiência em ERP & B2B",
      sub: "ALFA Software • Negócio + Produto",
    },
    {
      value: "2023 - Atual",
      label: "Product Designer",
      sub: "Pesquisa, Fluxos, Figma & Testes",
    },
    {
      value: "2020 - 2023",
      label: "Analista de Negócios ERP",
      sub: "Processos, Clientes & Implantação",
    },
    {
      value: "15+",
      label: "Implantações Acompanhadas",
      sub: "Compras, Vendas, Financeiro e Estoque",
    },
  ],
  en: [
    {
      value: "2020 - Present",
      label: "ERP & B2B Experience",
      sub: "ALFA Software • Business + Product",
    },
    {
      value: "2023 - Present",
      label: "Product Designer",
      sub: "Research, Flows, Figma & QA",
    },
    {
      value: "2020 - 2023",
      label: "ERP Business Analyst",
      sub: "Workflows, Clients & Rollouts",
    },
    {
      value: "15+",
      label: "ERP Implementations",
      sub: "Purchasing, Sales, Finance & Inventory",
    },
  ],
};

export const ALFA_NARRATIVE: Record<Locale, AlfaNarrativeContent> = {
  pt: {
    eyebrow: "Minha história na prática",
    heading: "Comecei entendendo o negócio. Hoje desenho o produto.",
    summary:
      "Estou na ALFA Software desde 2020. Comecei implantando sistemas ERP direto nos clientes (2020 a 2023) e, desde 2023, atuo como Product Designer criando fluxos mais simples, interfaces claras no Figma e acompanhando a entrega com o time de desenvolvimento.",
    paragraphs: [
      "Minha entrada no mundo de produtos digitais aconteceu na prática, dentro da operação dos clientes. Entre 2020 e 2023, como Analista de Negócios na ALFA Software, participei de mais de 15 implantações de ERP no setor de autopeças, acompanhando rotinas de compras, vendas, estoque e financeiro desde o primeiro treinamento até o sistema entrar no ar.",
      "Ver de perto onde as pessoas tinham dúvidas me mostrou algo importante: na maioria das vezes, o problema não era falta de recurso no sistema, mas telas confusas e cheias de informação ao mesmo tempo.",
      "Em 2023, fiz a transição para Product Designer na própria empresa. Hoje uso toda essa bagagem de negócio para ouvir usuários, organizar fluxos, desenhar telas e componentes no Figma e testar cada detalhe junto com os desenvolvedores antes de lançar.",
    ],
    quote:
      "Meu foco é simples: entender a regra do negócio, facilitar a vida de quem usa o sistema todo dia e ajudar o time a entregar com qualidade.",
  },
  en: {
    eyebrow: "My story in practice",
    heading: "I started by learning the business. Today I design the product.",
    summary:
      "I have been at ALFA Software since 2020. I started implementing ERP systems directly with clients (2020 to 2023), and since 2023 I work as a Product Designer creating clearer workflows, Figma interfaces, and validating releases with engineering.",
    paragraphs: [
      "My path into digital products started inside real daily operations. From 2020 to 2023, as a Business Analyst at ALFA Software, I took part in over 15 ERP implementations for auto parts companies, supporting purchasing, sales, inventory, and finance teams from training to go-live.",
      "Sitting next to users showed me something clear: most struggles weren't caused by missing features, but by crowded screens trying to show everything at once.",
      "In 2023, I transitioned into Product Designer at ALFA. Today, I use that business background to listen to users, organize workflows, design interfaces and components in Figma, and test everything with developers before release.",
    ],
    quote:
      "My goal is straightforward: understand the business rules, make daily work easier for users, and ship reliable software with the team.",
  },
};

export const RESUME_SUMMARY: Record<Locale, string> = {
  pt: "Product Designer na ALFA Software (desde 2023), com experiência anterior como Analista de Negócios ERP (2020 a 2023) e participação em mais de 15 implantações. Atuo na pesquisa com usuários, organização de fluxos, criação de interfaces e Design System no Figma, definição de critérios de aceite e testes funcionais junto ao time de desenvolvimento.",
  en: "Product Designer at ALFA Software (since 2023), with prior experience as an ERP Business Analyst (2020 to 2023) across 15+ implementations. Focused on user research, workflow organization, Figma interfaces and Design Systems, acceptance criteria, and functional testing with developers.",
};

export const CANONICAL_EXPERIENCE: Record<Locale, ExperienceItem[]> = {
  pt: [
    {
      period: "2023 - Atual",
      company: "ALFA Software",
      role: "Product Designer",
      domain: "ERP • SaaS B2B",
      description:
        "Responsável pela experiência de uso do ERP da empresa. Participo desde a conversa com clientes e entendimento do problema até o desenho no Figma e os testes finais com os desenvolvedores.",
      responsibilities: [
        "Conversas com usuários, observação da rotina nos clientes e testes de usabilidade",
        "Organização de fluxos, criação de wireframes, protótipos e telas finais no Figma",
        "Padronização de componentes visuais (Design System) para manter o sistema consistente",
        "Alinhamento de regras de negócio e critérios de aceite com PMs e desenvolvedores",
        "Testes funcionais (QA) antes de publicar melhorias e apoio em treinamentos",
      ],
      impacts: [
        "Telas de balcão, fechamento de pedido e compras mais limpas e fáceis de aprender",
        "Biblioteca de componentes organizada no Figma, agilizando novas entregas do time",
        "Menos retrabalho no desenvolvimento graças à definição clara de estados de erro e validação",
      ],
      technologies: [
        "Figma",
        "Discovery",
        "UX Research",
        "Design Systems",
        "Testes de Usabilidade",
        "QA & Testes",
        "ERP B2B",
      ],
    },
    {
      period: "2020 - 2023",
      company: "ALFA Software",
      role: "Analista de Negócios ERP",
      domain: "ERP • Negócios & Processos",
      description:
        "Ponte direta entre os clientes e a equipe técnica. Levantava necessidades, configurava processos do ERP e acompanhava implantações do levantamento ao go-live.",
      responsibilities: [
        "Participação em mais de 15 implantações completas de ERP, do levantamento à entrada no ar",
        "Criação de um modelo prático para organizar feedbacks de clientes, adotado oficialmente pela empresa",
        "Documentação visual com fluxos e telas para facilitar o entendimento das regras de negócio",
        "Reestruturação das páginas e informações do site institucional da empresa",
        "Criação de manuais práticos e vídeos curtos de treinamento para clientes",
        "Atendimento e análise das rotinas de Compras, Vendas, Estoque e Financeiro",
      ],
      impacts: [
        "Mais de 15 empresas implantadas e operando nos módulos principais do ERP",
        "Processo de coleta de feedbacks organizado e usado como padrão pela equipe",
        "Base de materiais visuais que reduziu dúvidas básicas no suporte",
      ],
      technologies: [
        "Análise de Negócios",
        "Mapeamento de Processos",
        "Sistemas ERP",
        "Arquitetura da Informação",
        "Testes Funcionais",
        "Wireframes",
      ],
    },
    {
      period: "2020 (6 meses)",
      company: "ISBET (Instituto Brasileiro Pró-Educação)",
      role: "Auxiliar Administrativo & Suporte",
      domain: "Rotinas Administrativas & Suporte",
      description:
        "Atuação no controle de cadastros no sistema interno, organização de documentos e suporte técnico básico aos computadores e rede local.",
      responsibilities: [
        "Atualização e conferência de cadastros no sistema de gestão de jovens aprendizes",
        "Organização de contratos e documentos administrativos",
        "Suporte no dia a dia com computadores, impressoras e rede interna",
      ],
      impacts: [
        "Cadastros sempre revisados e rotina de documentos mais organizada",
      ],
      technologies: [
        "Sistemas Internos",
        "Organização de Dados",
        "Suporte Técnico",
      ],
    },
  ],
  en: [
    {
      period: "2023 - Present",
      company: "ALFA Software",
      role: "Product Designer",
      domain: "ERP • B2B SaaS",
      description:
        "Responsible for the user experience of the company's ERP. Working from customer conversations and problem framing to Figma prototypes and final validation with developers.",
      responsibilities: [
        "User conversations, field observation at client sites, and usability testing",
        "Workflow mapping, wireframes, interactive prototypes, and UI design in Figma",
        "Component standardization (Design System) to keep modules consistent",
        "Aligning business rules and acceptance criteria with PMs and developers",
        "Pre-release functional testing (QA) and support during client onboarding",
      ],
      impacts: [
        "Cleaner, easier-to-learn screens across sales counter, order closing, and purchasing",
        "Shared Figma component library speeding up new screen delivery",
        "Less engineering rework by defining empty, loading, and error states upfront",
      ],
      technologies: [
        "Figma",
        "Discovery",
        "UX Research",
        "Design Systems",
        "Usability Testing",
        "QA & Testing",
        "B2B ERP",
      ],
    },
    {
      period: "2020 - 2023",
      company: "ALFA Software",
      role: "ERP Business Analyst",
      domain: "ERP • Business & Workflows",
      description:
        "Direct bridge between clients and the tech team, mapping daily routines, validating ERP rules, and supporting full implementations.",
      responsibilities: [
        "Participated in 15+ full ERP implementations from initial setup to go-live",
        "Created a clear method to collect and organize customer feedback, adopted company-wide",
        "Built visual documentation with flows and wireframes to explain business rules",
        "Restructured the content and navigation of the company's website",
        "Produced practical guides and training videos for customers",
        "Supported daily workflows across Purchasing, Sales, Inventory, and Finance",
      ],
      impacts: [
        "15+ client companies onboarded across core ERP modules",
        "Customer feedback method adopted as the team's official standard",
        "Visual guides that reduced recurring basic support questions",
      ],
      technologies: [
        "Business Analysis",
        "Workflow Mapping",
        "ERP Systems",
        "Information Architecture",
        "Functional Testing",
        "Wireframes",
      ],
    },
    {
      period: "2020 (6 mos)",
      company: "ISBET (Instituto Brasileiro Pró-Educação)",
      role: "Administrative & Support Assistant",
      domain: "Admin Operations & Tech Support",
      description:
        "Managed records in the internal system, organized documentation, and provided day-to-day computer and network support.",
      responsibilities: [
        "Updated and checked records in the apprentice management system",
        "Organized contracts and administrative files",
        "Hands-on support for workstations, printers, and local network",
      ],
      impacts: [
        "Kept registration records accurate and administrative files organized",
      ],
      technologies: [
        "Internal Systems",
        "Data Organization",
        "Tech Support",
      ],
    },
  ],
};
