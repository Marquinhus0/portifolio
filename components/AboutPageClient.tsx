"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import DesignSystemShowcase from "@/components/DesignSystemShowcase";
import PhilosophyBlock from "@/components/PhilosophyBlock";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsGrid from "@/components/SkillsGrid";
import { ALFA_NARRATIVE } from "@/data/careerProfile";
import { useLanguage } from "@/context/LanguageContext";

const TRANSITION_STAGES = {
  pt: [
    {
      period: "2020 (6 meses)",
      org: "ISBET",
      role: "Auxiliar Administrativo & Suporte",
      shift:
        "Rotina de organização de cadastros no sistema interno, conferência de documentos e suporte técnico aos usuários.",
    },
    {
      period: "2020 - 2023",
      org: "ALFA Software",
      role: "Analista de Negócios ERP",
      shift:
        "Mais de 15 implantações de ERP no setor de autopeças (Compras, Vendas, Estoque e Financeiro), treinamentos e criação do modelo oficial de feedbacks da empresa.",
    },
    {
      period: "2023 - Atual",
      org: "ALFA Software",
      role: "Product Designer",
      shift:
        "Pesquisa com clientes, organização de fluxos, desenho de interfaces e Design System no Figma, além de testes funcionais (QA) com o time de desenvolvimento.",
    },
  ],
  en: [
    {
      period: "2020 (6 mos)",
      org: "ISBET",
      role: "Administrative & Support Assistant",
      shift:
        "Day-to-day record management in the internal system, document organization, and user tech support.",
    },
    {
      period: "2020 - 2023",
      org: "ALFA Software",
      role: "ERP Business Analyst",
      shift:
        "15+ ERP implementations in the auto parts sector (Purchasing, Sales, Inventory, Finance), client training, and creating the company's official feedback method.",
    },
    {
      period: "2023 - Present",
      org: "ALFA Software",
      role: "Product Designer",
      shift:
        "Customer research, workflow organization, UI design and Figma Design Systems, plus functional QA testing alongside developers.",
    },
  ],
};

const COLLABORATION_PRACTICES = {
  pt: [
    {
      code: "COM CLIENTES & NEGÓCIO",
      title: "Entender a rotina antes de desenhar",
      items: [
        "Converso com quem usa o sistema no balcão, nas compras e no faturamento para entender onde o trabalho trava",
        "Transformo regras fiscais e comerciais em fluxos simples, sem esconder informações importantes",
      ],
    },
    {
      code: "COM DESENVOLVEDORES & QA",
      title: "Parceria próxima até ir para o ar",
      items: [
        "Entrego telas no Figma já prevendo estados vazios, carregamentos, alertas e mensagens de erro",
        "Escrevo critérios claros de validação e testo a funcionalidade junto com o time antes do lançamento",
      ],
    },
  ],
  en: [
    {
      code: "WITH CLIENTS & BUSINESS",
      title: "Understand daily work before designing",
      items: [
        "Talk directly with counter, purchasing, and billing users to see where daily tasks slow down",
        "Turn tax and business rules into clear flows without hiding essential details",
      ],
    },
    {
      code: "WITH DEVELOPERS & QA",
      title: "Close partnership all the way to release",
      items: [
        "Deliver Figma flows already covering empty, loading, warning, and error states",
        "Write clear acceptance criteria and test features alongside developers before launch",
      ],
    },
  ],
};

export default function AboutPageClient() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const narrative = ALFA_NARRATIVE[locale];
  const stages = TRANSITION_STAGES[locale];
  const collab = COLLABORATION_PRACTICES[locale];

  return (
    <div className="bg-[#0B100E] text-[#F2F5F3] min-h-screen">
      {/* 01. About Hero */}
      <section className="pt-16 pb-16 border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#3DDBB0] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0E8F73]" />
            <span>{isEn ? "About Me" : "Sobre Mim"}</span>
          </span>
          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#F2F5F3] leading-none">
              Marcus Ritta
            </h1>
            <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#3DDBB0] font-semibold">
              Product Designer | Discovery &amp; Product Strategy | UX/UI | ERP &amp; SaaS B2B
            </p>
            <p className="text-base sm:text-xl text-[#BCC8C2] leading-relaxed">
              {isEn
                ? "I design clear, practical digital products for ERP and B2B systems, combining real implementation experience at ALFA Software with UX research, Figma Design Systems, Front-End knowledge, and quality testing."
                : "Desenho produtos digitais claros e práticos para sistemas ERP e B2B, unindo minha vivência real implantando sistemas na ALFA Software com pesquisa de UX, Design System no Figma, noções sólidas de Front-End e testes de qualidade."}
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-sm border border-[#24302B] bg-[#0B100E] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3 text-xs text-[#BCC8C2]">
              <ShieldCheck className="w-5 h-5 text-[#3DDBB0] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-[#F2F5F3] font-mono uppercase tracking-wider font-semibold block">
                  {isEn ? "Links & Resume" : "Perfil & Currículo"}
                </span>
                <p className="leading-relaxed">
                  {isEn
                    ? "Check my full career history on LinkedIn or open the print-ready resume."
                    : "Confira meu histórico profissional no LinkedIn ou acesse a versão completa do currículo."}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-xs">
              <a
                href="https://linkedin.com/in/marcusritta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0E8F73] text-white font-semibold uppercase tracking-wider hover:bg-[#10A383] transition-colors rounded-sm"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#2C3833] bg-[#121A17] text-[#F2F5F3] hover:border-[#2BB894] hover:text-[#3DDBB0] uppercase tracking-wider transition-colors rounded-sm font-medium"
              >
                <span>{isEn ? "View Resume" : "Ver Currículo"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Story Narrative */}
      <section className="py-20 border-b border-[#24302B] bg-[#0B100E]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#3DDBB0] font-semibold block">
                {narrative.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F3] tracking-tight">
                {narrative.heading}
              </h2>
            </div>

            <div className="lg:col-span-8 bg-[#121A17] border border-[#24302B] rounded-sm p-6 sm:p-8 space-y-5 text-[#BCC8C2] leading-relaxed text-base shadow-2xs">
              {narrative.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
              <p className="text-sm font-mono text-[#F2F5F3] border-l-4 border-[#2BB894] bg-[#0F2A22]/50 pl-4 py-2.5">
                &ldquo;{narrative.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Career Steps */}
      <section className="py-20 border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#3DDBB0] font-semibold flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>{isEn ? "Step by Step" : "Passo a Passo da Carreira"}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F3] tracking-tight">
              {isEn
                ? "How working with clients shaped the way I design"
                : "Como o contato com clientes moldou meu jeito de projetar"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stages.map((stage, idx) => (
              <div
                key={stage.period}
                className="p-6 sm:p-7 rounded-sm border border-[#24302B] bg-[#0B100E] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono border-b border-[#24302B] pb-3">
                    <span className="text-[#3DDBB0] font-bold">0{idx + 1}</span>
                    <span className="text-[#8C9C95]">{stage.period}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#3DDBB0] font-semibold block">
                      {stage.org}
                    </span>
                    <h3 className="text-lg font-semibold text-[#F2F5F3] tracking-tight pt-0.5">
                      {stage.role}
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#BCC8C2] leading-relaxed">
                  {stage.shift}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Day-to-Day Collaboration */}
      <section className="py-20 border-b border-[#24302B] bg-[#0B100E]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#3DDBB0] font-semibold flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              <span>{isEn ? "How I Collaborate" : "Trabalho em Equipe"}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F2F5F3] tracking-tight">
              {isEn
                ? "Connecting business rules, UX, and development"
                : "Conectando negócio, design e desenvolvimento sem ruído"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collab.map((block) => (
              <div
                key={block.code}
                className="p-7 rounded-sm border border-[#24302B] bg-[#121A17] space-y-4 shadow-2xs"
              >
                <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-widest block">
                  [{block.code}]
                </span>
                <h3 className="text-xl font-semibold text-[#F2F5F3] tracking-tight">
                  {block.title}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#BCC8C2]">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3DDBB0] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experiência detalhada e competências (movidas da Home) */}
      <ExperienceTimeline />
      <SkillsGrid />

      {/* 05. Interactive Design System Playground */}
      <DesignSystemShowcase />

      {/* 06. Philosophy */}
      <PhilosophyBlock />

      {/* 07. Next Step */}
      <section className="py-16 bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="p-8 rounded-sm border border-[#24302B] border-l-4 border-l-[#2BB894] bg-[#0B100E] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono text-[#3DDBB0] font-semibold uppercase tracking-widest block">
                {isEn ? "Next Step" : "Próximo Passo"}
              </span>
              <h2 className="text-2xl font-semibold text-[#F2F5F3] tracking-tight">
                {isEn
                  ? "See this experience in practice in the ALFA ERP case or get in touch"
                  : "Veja tudo isso aplicado no case do ALFA ERP ou me chame para conversar"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-xs uppercase tracking-wider">
              <Link
                href="/work/erp-enterprise-redesign"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0E8F73] text-white font-semibold hover:bg-[#10A383] transition-colors rounded-sm"
              >
                <span>{isEn ? "ALFA ERP Case" : "Ver Case ALFA ERP"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#2C3833] bg-[#121A17] text-[#F2F5F3] hover:border-[#2BB894] hover:text-[#3DDBB0] transition-colors rounded-sm font-medium"
              >
                <span>{isEn ? "Contact" : "Contato"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
