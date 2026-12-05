"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import { CaseStudy } from "@/types";
import CaseCardVisual from "./CaseCardVisual";
import { useLanguage } from "@/context/LanguageContext";

interface CaseCardProps {
  caseStudy: CaseStudy;
  priority?: boolean;
  compact?: boolean;
  horizontal?: boolean;
  className?: string;
}

const SLUG_CONTENT: Record<
  string,
  {
    pt: {
      name: string;
      category: string;
      context: string;
      role: string;
      problem: string;
      cta: string;
      badge: string;
    };
    en: {
      name: string;
      category: string;
      context: string;
      role: string;
      problem: string;
      cta: string;
      badge: string;
    };
  }
> = {
  "erp-enterprise-redesign": {
    pt: {
      name: "ALFA ERP: Evolução de um sistema de gestão para autopeças",
      category: "Case Real • ERP & SaaS B2B (NDA-Safe)",
      context:
        "ERP especializado em autopeças na ALFA Software. Atuei na organização de fluxos, desenho de telas no Figma e validação com clientes.",
      role: "Product Designer (Fluxos, Figma, Validação, QA e Acompanhamento com Devs)",
      problem:
        "Simplificar as rotinas de Balcão de Vendas, Fechamento de Pedidos e Sugestão de Compras mantendo todas as regras fiscais.",
      cta: "Abrir Case & Comparador",
      badge: "CASE REAL • NDA-SAFE",
    },
    en: {
      name: "ALFA ERP: Auto Parts Management System Evolution",
      category: "Real Case • ERP & B2B SaaS (NDA-Safe)",
      context:
        "Auto parts ERP at ALFA Software. Worked on organizing workflows, designing Figma screens, and validating solutions with clients.",
      role: "Product Designer (Flows, Figma, Validation, QA & Dev Alignment)",
      problem:
        "Simplify Sales Counter, Order Closing, and Purchase Suggestions while keeping tax and business rules intact.",
      cta: "Open Case & Comparator",
      badge: "REAL CASE • NDA-SAFE",
    },
  },
  "supplyhub-procurement-b2b": {
    pt: {
      name: "SUPPLYHUB: Cotações e Compras B2B",
      category: "Estudo Autoral B2B • Compras & Fornecedores",
      context:
        "Plataforma B2B pensada para organizar pedidos de cotação, comparar fornecedores e controlar aprovações de compra.",
      role: "Product Designer (Fluxos B2B, UX/UI & Protótipo em React)",
      problem:
        "Reunir propostas de vários fornecedores em uma tabela clara para comparar preço final (com impostos e frete) e aprovar com segurança.",
      cta: "Ver Projeto & Protótipo",
      badge: "ESTUDO AUTORAL B2B",
    },
    en: {
      name: "SUPPLYHUB: B2B Quotes & Purchasing",
      category: "B2B Independent Study • Procurement",
      context:
        "B2B platform built to organize quote requests, compare suppliers, and manage purchase approvals.",
      role: "Product Designer (B2B Flows, UX/UI & React Prototype)",
      problem:
        "Bring multiple supplier quotes into one clear table to compare final cost (including taxes and freight) and speed up approvals.",
      cta: "View Project & Prototype",
      badge: "B2B INDEPENDENT STUDY",
    },
  },
  "flow-crm-b2b": {
    pt: {
      name: "FLOW CRM: Funil de Vendas & Rotina Comercial",
      category: "Estudo Autoral CRM • Vendas B2B",
      context:
        "CRM criado para equipes de vendas B2B acompanharem negociações, contatos no WhatsApp e metas em um só lugar.",
      role: "Product Designer (Fluxos Comerciais, Design System & Protótipo React)",
      problem:
        "Mostrar com clareza quais clientes precisam de retorno hoje, quais negociações estão paradas e por que vendas foram perdidas.",
      cta: "Ver Projeto & Protótipo",
      badge: "ESTUDO AUTORAL CRM",
    },
    en: {
      name: "FLOW CRM: Sales Pipeline & Daily Productivity",
      category: "CRM Independent Study • B2B Sales",
      context:
        "CRM built for B2B sales teams to track deals, WhatsApp follow-ups, and pipeline goals in one place.",
      role: "Product Designer (Sales Flows, Design System & React Prototype)",
      problem:
        "Show at a glance which clients need a follow-up today, which deals are stuck, and why opportunities were lost.",
      cta: "View Project & Prototype",
      badge: "CRM INDEPENDENT STUDY",
    },
  },
  "frame-interactive-video": {
    pt: {
      name: "FRAME: Vídeo Interativo para Estudos",
      category: "Estudo Autoral • Player de Vídeo & Educação",
      context:
        "Conceito de plataforma de vídeo para aulas longas, com materiais de apoio e bloco de notas ao lado do vídeo.",
      role: "Product Designer (Arquitetura da Tela, UX/UI & Protótipo)",
      problem:
        "Permitir consultar links, imagens e fazer anotações marcadas no minuto do vídeo sem precisar pausar a aula.",
      cta: "Ver Estudo & Player",
      badge: "EXPLORAÇÃO AUTORAL",
    },
    en: {
      name: "FRAME: Interactive Video for Learning",
      category: "Independent Study • Video Player UX",
      context:
        "Video platform concept for technical classes, pairing reference materials and live notes right next to the video.",
      role: "Product Designer (Layout Architecture, UX/UI & Prototype)",
      problem:
        "Let students check references and take timestamped notes without pausing the video or switching tabs.",
      cta: "View Study & Player",
      badge: "INDEPENDENT STUDY",
    },
  },
  "pulse-social-network": {
    pt: {
      name: "PULSE: Comunidades por Assunto no Mobile",
      category: "Estudo Autoral • Aplicativo Mobile",
      context:
        "Conceito de rede social mobile organizada por temas e comunidades, pensada para conversas mais úteis e sem poluição no feed.",
      role: "Product Designer (Conceito, Fluxos Mobile & UI Design)",
      problem:
        "Ajudar novos usuários a encontrarem boas discussões sobre seus assuntos favoritos logo no primeiro acesso.",
      cta: "Ver Estudo Mobile",
      badge: "EXPLORAÇÃO AUTORAL",
    },
    en: {
      name: "PULSE: Topic Communities on Mobile",
      category: "Independent Study • Mobile App",
      context:
        "Mobile social app concept organized around topics and communities for calmer reading without a noisy feed.",
      role: "Product Designer (Concept, Mobile Flows & UI Design)",
      problem:
        "Help new users find relevant discussions on topics they follow from day one.",
      cta: "View Mobile Study",
      badge: "INDEPENDENT STUDY",
    },
  },
};

export default function CaseCard({
  caseStudy,
  compact = false,
  horizontal = false,
  className = "",
}: CaseCardProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const isReal = !caseStudy.isConcept;
  const meta =
    SLUG_CONTENT[caseStudy.slug]?.[locale] || {
      name: caseStudy.title,
      category: caseStudy.category,
      context: caseStudy.context,
      role: caseStudy.role,
      problem: caseStudy.problem,
      cta: isEn ? "View Project" : "Ver Projeto",
      badge: isReal
        ? isEn
          ? "REAL CASE"
          : "CASE REAL"
        : isEn
        ? "AUTHORIAL STUDY"
        : "ESTUDO AUTORAL",
    };

  if (horizontal) {
    return (
      <article
        className={`group relative border border-[#D8E3DD] bg-white hover:border-[#0A7B64] focus-within:ring-2 focus-within:ring-[#0A7B64] transition-all duration-200 rounded-sm shadow-[0_4px_20px_rgb(17,26,22,0.03)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 ${className}`}
      >
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECF3EF] pb-3 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#111A16]">[{caseStudy.number}]</span>
                <span
                  className={`px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider font-semibold rounded-sm border ${
                    isReal
                      ? "bg-[#E3F3EE] text-[#0A7B64] border-[#0A7B64]/30"
                      : "bg-[#F6F9F7] text-[#2B3933] border-[#D8E3DD]"
                  }`}
                >
                  {meta.badge}
                </span>
              </div>
              <span className="text-[11px] text-[#51635B]">{meta.category}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111A16] group-hover:text-[#0A7B64] transition-colors">
              <Link
                href={`/work/${caseStudy.slug}`}
                className="focus:outline-none after:absolute after:inset-0"
              >
                {meta.name}
              </Link>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-[#F6F9F7] border border-[#E2EBE6] rounded-sm text-xs">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#51635B] block mb-1">
                  {isEn ? "Context" : "Contexto"}
                </span>
                <p className="text-[#2B3933] leading-relaxed">{meta.context}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#51635B] block mb-1">
                  {isEn ? "My Role" : "Meu Papel"}
                </span>
                <p className="text-[#111A16] font-medium leading-relaxed">{meta.role}</p>
              </div>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#0A7B64] font-semibold block mb-1">
                {isEn ? "Problem Solved" : "O que resolve"}
              </span>
              <p className="text-xs sm:text-sm text-[#2B3933] leading-relaxed">
                {meta.problem}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#ECF3EF] flex items-center justify-between text-xs font-mono">
            <span className="text-[#0A7B64] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
              <span>{meta.cta}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#51635B] group-hover:text-[#0A7B64]" />
          </div>
        </div>

        <div className="lg:col-span-5 p-5 sm:p-6 bg-[#ECF3EF]/60 border-t lg:border-t-0 lg:border-l border-[#D8E3DD] flex items-center">
          <div className="w-full overflow-hidden rounded-sm border border-[#CBD8D1] shadow-sm bg-[#0A0E0D]">
            <CaseCardVisual
              slug={caseStudy.slug}
              title={meta.name}
              category={caseStudy.category}
              coverImage={caseStudy.coverImage}
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group relative border border-[#D8E3DD] bg-white hover:border-[#0A7B64] focus-within:ring-2 focus-within:ring-[#0A7B64] transition-all duration-200 rounded-sm shadow-[0_4px_20px_rgb(17,26,22,0.03)] flex flex-col justify-between overflow-hidden ${className}`}
    >
      <div>
        {/* Top Meta Bar */}
        <div className="px-6 py-4 border-b border-[#ECF3EF] flex flex-wrap items-center justify-between gap-2 text-xs font-mono bg-[#F6F9F7]/70">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#111A16]">[{caseStudy.number}]</span>
            <span
              className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold rounded-sm border ${
                isReal
                  ? "bg-[#E3F3EE] text-[#0A7B64] border-[#0A7B64]/30"
                  : "bg-white text-[#2B3933] border-[#D8E3DD]"
              }`}
            >
              {meta.badge}
            </span>
          </div>
          <span className="text-[11px] text-[#51635B] truncate max-w-[230px]">
            {meta.category}
          </span>
        </div>

        {/* Visual Preview */}
        <div className={compact ? "px-6 pt-5" : "px-6 pt-6"}>
          <div className="w-full overflow-hidden rounded-sm border border-[#CBD8D1] bg-[#0A0E0D] shadow-sm">
            <CaseCardVisual
              slug={caseStudy.slug}
              title={meta.name}
              category={caseStudy.category}
              coverImage={caseStudy.coverImage}
            />
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-[#0A7B64] font-medium block">
              {meta.category}
            </span>
            <h3
              className={`${
                compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
              } font-semibold tracking-tight text-[#111A16] group-hover:text-[#0A7B64] transition-colors`}
            >
              <Link
                href={`/work/${caseStudy.slug}`}
                className="focus:outline-none after:absolute after:inset-0"
              >
                {meta.name}
              </Link>
            </h3>
          </div>

          <div className="space-y-3 p-4 rounded-sm bg-[#F6F9F7] border border-[#E2EBE6] text-xs">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#51635B] font-semibold block mb-0.5">
                {isEn ? "Context" : "Contexto"}
              </span>
              <p className="text-[#2B3933] leading-relaxed">{meta.context}</p>
            </div>

            <div className="pt-2 border-t border-[#D8E3DD]/70">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#51635B] font-semibold block mb-0.5">
                {isEn ? "My Role" : "Meu Papel"}
              </span>
              <p className="text-[#111A16] font-medium leading-snug">{meta.role}</p>
            </div>

            <div className="pt-2 border-t border-[#D8E3DD]/70">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#0A7B64] font-semibold block mb-0.5">
                {isEn ? "Problem Solved" : "O que resolve"}
              </span>
              <p className="text-[#2B3933] leading-relaxed">{meta.problem}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Link */}
      <div className="px-6 py-4 border-t border-[#ECF3EF] bg-[#F6F9F7]/60 flex items-center justify-between gap-4 text-xs font-mono">
        <span className="uppercase tracking-wider font-semibold text-[#0A7B64] inline-flex items-center gap-1.5">
          <span>{meta.cta}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
        <span className="text-[11px] text-[#51635B] inline-flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#0A7B64]" />
          <span>{isReal ? "NDA-Safe" : isEn ? "Authorial" : "Autoral"}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
}
