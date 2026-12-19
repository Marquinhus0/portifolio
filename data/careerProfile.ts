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
      label: "Implantações Conduzidas",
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
      label: "ERP Rollouts Led",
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
      "Minha entrada no mundo de produtos digitais aconteceu na prática, dentro da operação dos clientes. Entre 2020 e 2023, como Analista de Negócios na ALFA Software, conduzi mais de 15 implantações de ERP no setor de autopeças, acompanhando rotinas de compras, vendas, estoque e financeiro desde o primeiro treinamento até o sistema entrar no ar.",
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
      "My path into digital products started inside real daily operations. From 2020 to 2023, as a Business Analyst at ALFA Software, I led over 15 ERP implementations for auto parts companies, supporting purchasing, sales, inventory, and finance teams from training to go-live.",
      "Sitting next to users showed me something clear: most struggles weren't caused by missing features, but by crowded screens trying to show everything at once.",
      "In 2023, I transitioned into Product Designer at ALFA. Today, I use that business background to listen to users, organize workflows, design interfaces and components in Figma, and test everything with developers before release.",
    ],
    quote:
      "My goal is straightforward: understand the business rules, make daily work easier for users, and ship reliable software with the team.",
  },
};

export const RESUME_SUMMARY: Record<Locale, string> = {
  pt: "Product Designer na ALFA Software (desde 2023), com experiência anterior como Analista de Negócios ERP (2020 a 2023) tendo conduzido mais de 15 implantações. Atuo na pesquisa com usuários, organização de fluxos, criação de interfaces e Design System no Figma, definição de critérios de aceite e testes funcionais junto ao time de desenvolvimento.",
  en: "Product Designer at ALFA Software (since 2023), with prior experience as an ERP Business Analyst (2020 to 2023), having led 15+ implementations. Focused on user research, workflow organization, Figma interfaces and Design Systems, acceptance criteria, and functional testing with developers.",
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
        "Entrevistas, observação da rotina nos clientes e testes de usabilidade com protótipo no Figma",
        "Organização de fluxos, criação de wireframes, protótipos e telas finais no Figma",
        "Padronização de componentes visuais (Design System) para manter o sistema consistente",
        "Alinhamento de regras de negócio e critérios de aceite com PMs e desenvolvedores",
        "Testes funcionais (QA) antes de publicar melhorias e apoio em treinamentos",
      ],
      impacts: [
        "Balcão, fechamento de pedido e sugestão de compras redesenhados e em produção",
        "Biblioteca de componentes no Figma usada nas telas redesenhadas",
        "Estados de erro e validação definidos nos critérios de aceite antes do desenvolvimento",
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
        "Condução de mais de 15 implantações completas de ERP, do levantamento à entrada no ar",
        "Criação de um roteiro próprio para registrar e organizar feedbacks de clientes",
        "Documentação visual com fluxos e telas para facilitar o entendimento das regras de negócio",
        "Reestruturação das páginas e informações do site institucional da empresa",
        "Criação de manuais práticos e vídeos curtos de treinamento para clientes",
        "Atendimento e análise das rotinas de Compras, Vendas, Estoque e Financeiro",
      ],
      impacts: [
        "Mais de 15 implantações conduzidas nos módulos principais do ERP",
        "Manuais e vídeos de treinamento entregues aos clientes",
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
        "Interviews, field observation at client sites, and usability testing with Figma prototypes",
        "Workflow mapping, wireframes, interactive prototypes, and UI design in Figma",
        "Component standardization (Design System) to keep modules consistent",
        "Aligning business rules and acceptance criteria with PMs and developers",
        "Pre-release functional testing (QA) and support during client onboarding",
      ],
      impacts: [
        "Counter, checkout and purchase suggestions redesigned and in production",
        "Figma component library used across the redesigned screens",
        "Empty, loading and error states defined in acceptance criteria before development",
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
        "Led 15+ full ERP implementations from initial setup to go-live",
        "Created my own script to log and organize customer feedback",
        "Built visual documentation with flows and wireframes to explain business rules",
        "Restructured the content and navigation of the company's website",
        "Produced practical guides and training videos for customers",
        "Supported daily workflows across Purchasing, Sales, Inventory, and Finance",
      ],
      impacts: [
        "15+ rollouts led across core ERP modules",
        "Training guides and videos delivered to clients",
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
