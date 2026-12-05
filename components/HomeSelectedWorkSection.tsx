"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import CaseCard from "@/components/CaseCard";
import CaseCardVisual from "@/components/CaseCardVisual";
import { casesData } from "@/data/cases";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeSelectedWorkSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const alfaErpCase =
    casesData.find((c) => c.slug === "erp-enterprise-redesign") || casesData[0];
  const supplyHubCase = casesData.find(
    (c) => c.slug === "supplyhub-procurement-b2b"
  );
  const flowCrmCase = casesData.find((c) => c.slug === "flow-crm-b2b");
  const complementaryCases = casesData.filter(
    (c) =>
      c.slug === "frame-interactive-video" || c.slug === "pulse-social-network"
  );

  const primaryB2BCases = [supplyHubCase, flowCrmCase].filter(
    Boolean
  ) as typeof casesData;

  const featuredAlfa = isEn
    ? {
        eyebrow: "01 // Featured Projects",
        heading: "Projects that simplify complex workflows",
        sub: "Highlighting my real-world ERP case at ALFA Software, followed by B2B studies (SUPPLYHUB and FLOW CRM) and complementary explorations (FRAME and PULSE).",
        allLink: "See all projects",
        badge: "01 • REAL CASE • ALFA SOFTWARE (NDA-SAFE)",
        name: "ALFA ERP: Management System Evolution for Auto Parts",
        category: "ERP & B2B Systems • Sales, Order Closing & Purchasing",
        context:
          "Enterprise ERP specialized in the auto parts sector at ALFA Software. I worked on organizing features, simplifying user flows, designing interfaces, and validating solutions.",
        role: "Product Designer (Requirements, Flows, Wireframes, Figma, Client Validation, QA & Dev Follow-up)",
        problem:
          "How to make three daily routines (Sales Counter, Order Closing, and Purchase Suggestions) faster and clearer without losing essential tax and business rules.",
        highlights: [
          "3 practical fronts: Sales Counter, Order Closing, and Purchase Suggestions",
          "Interactive Before vs. After comparison showing real usability improvements",
          "Safe, anonymized demonstration respecting company confidentiality (NDA)",
        ],
        cta: "Read ALFA ERP Case Study",
      }
    : {
        eyebrow: "01 // Projetos em Destaque",
        heading: "Projetos focados em clareza e eficiência",
        sub: "Começando pelo meu projeto profissional real na ALFA Software (ERP para autopeças), seguido pelos estudos B2B (SUPPLYHUB e FLOW CRM) e explorações complementares (FRAME e PULSE).",
        allLink: "Ver todos os projetos",
        badge: "01 • CASE REAL • ALFA SOFTWARE (NDA-SAFE)",
        name: "ALFA ERP: Evolução de um sistema de gestão para autopeças",
        category: "ERP & SaaS B2B • Vendas, Fechamento de Pedidos e Compras",
        context:
          "Sistema de gestão especializado no setor de autopeças na ALFA Software. Participei da organização de funcionalidades, fluxos, desenho de telas e validação com clientes.",
        role: "Product Designer (Requisitos, Fluxos, Wireframes, Figma, Validação, QA e Acompanhamento com Devs)",
        problem:
          "Deixar três rotinas pesadas (Balcão de Vendas, Fechamento de Pedidos e Sugestão de Compras) mais simples e rápidas no dia a dia.",
        highlights: [
          "3 frentes práticas: Balcão de vendas, Fechamento de pedidos e Sugestão de compras",
          "Comparador interativo mostrando o Antes e o Depois de cada tela",
          "Dados ilustrativos respeitando o sigilo da empresa (NDA)",
        ],
        cta: "Abrir Case do ALFA ERP",
      };

  return (
    <section
      id="projetos"
      className="scroll-mt-20 py-20 md:py-28 border-b border-[#D8E3DD] bg-[#F6F9F7]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8E3DD]">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0A7B64]" />
              <span>{featuredAlfa.eyebrow}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111A16]">
              {featuredAlfa.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              {featuredAlfa.sub}
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0A7B64] font-semibold hover:text-[#086350] transition-colors shrink-0"
          >
            <span>{featuredAlfa.allLink}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 1. ALFA ERP — FEATURED REAL CASE */}
        <article className="group relative rounded-sm border-2 border-[#0A7B64] bg-white shadow-[0_16px_48px_rgb(10,123,100,0.08)] overflow-hidden transition-all duration-200">
          <div className="bg-[#0A7B64] text-white px-6 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>{featuredAlfa.badge}</span>
            </span>
            <span className="text-white/90">
              {isEn
                ? "Auto Parts ERP • 15+ Rollouts • 2020 - Present"
                : "ERP Autopeças • 15+ Implantações • 2020 - Atual"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0A7B64] font-semibold block">
                    {featuredAlfa.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#111A16] group-hover:text-[#0A7B64] transition-colors">
                    <Link
                      href={`/work/${alfaErpCase.slug}`}
                      className="focus:outline-none after:absolute after:inset-0"
                    >
                      {featuredAlfa.name}
                    </Link>
                  </h3>
                </div>

                {/* Context & Role */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] text-xs">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#51635B] font-semibold block">
                      {isEn ? "Context" : "Contexto"}
                    </span>
                    <p className="text-[#2B3933] leading-relaxed">
                      {featuredAlfa.context}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#51635B] font-semibold block">
                      {isEn ? "My Role" : "Meu Papel"}
                    </span>
                    <p className="text-[#111A16] font-semibold leading-relaxed">
                      {featuredAlfa.role}
                    </p>
                  </div>
                </div>

                {/* Problem Solved */}
                <div className="p-4 rounded-sm bg-[#E3F3EE]/55 border border-[#0A7B64]/25 space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#0A7B64] font-semibold block">
                    {isEn ? "Main Challenge" : "Desafio Principal"}
                  </span>
                  <p className="text-xs sm:text-sm text-[#111A16] leading-relaxed">
                    {featuredAlfa.problem}
                  </p>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 text-xs text-[#2B3933]">
                  {featuredAlfa.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0A7B64] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#ECF3EF] flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 px-5 py-3 bg-[#0A7B64] text-white text-xs font-mono font-semibold uppercase tracking-wider rounded-sm group-hover:bg-[#086350] transition-colors">
                  <span>{featuredAlfa.cta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="text-xs font-mono text-[#51635B] inline-flex items-center gap-1">
                  <span>
                    {isEn ? "Interactive Before/After" : "Comparador Antes/Depois"}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#0A7B64]" />
                </span>
              </div>
            </div>

            {/* Right Visual Preview Column (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#ECF3EF]/70 border-t lg:border-t-0 lg:border-l border-[#D8E3DD] flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-[#2B3933]">
                  <span className="font-semibold uppercase tracking-wider">
                    {isEn ? "Visual Preview" : "Preview da Interface"}
                  </span>
                  <span className="px-2 py-0.5 bg-white border border-[#CBD8D1] rounded-sm text-[10px] text-[#0A7B64] font-semibold">
                    Antes → Depois
                  </span>
                </div>
                <div className="w-full overflow-hidden rounded-sm border border-[#CBD8D1] bg-[#0A0E0D] shadow-md">
                  <CaseCardVisual
                    slug={alfaErpCase.slug}
                    title={featuredAlfa.name}
                    category={alfaErpCase.category}
                    coverImage={alfaErpCase.coverImage}
                  />
                </div>
              </div>

              {/* Mini Before/After Summary */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white border border-[#D8E3DD] rounded-sm space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#B45309] font-semibold block">
                    {isEn ? "Before" : "Antes"}
                  </span>
                  <p className="text-[11px] text-[#2B3933] leading-snug">
                    {isEn
                      ? "Too many separate filters, unlabeled icons, and crowded order closing."
                      : "Muitos filtros espalhados, ícones sem nome e fechamento confuso em uma tela só."}
                  </p>
                </div>
                <div className="p-3 bg-[#E3F3EE]/70 border border-[#0A7B64]/30 rounded-sm space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#0A7B64] font-semibold block">
                    {isEn ? "After" : "Depois"}
                  </span>
                  <p className="text-[11px] text-[#111A16] leading-snug">
                    {isEn
                      ? "Single smart search, clear stock status, and step-by-step order closing."
                      : "Busca única inteligente, estoque fácil de ler e fechamento guiado passo a passo."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* 2 & 3. SUPPLYHUB & FLOW CRM */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8E3DD] pb-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold">
              <Layers className="w-4 h-4" />
              <span>
                {isEn
                  ? "02 & 03 // B2B & CRM Projects (SUPPLYHUB & FLOW CRM)"
                  : "02 & 03 // Estudos de Produto B2B & CRM (SUPPLYHUB & FLOW CRM)"}
              </span>
            </div>
            <span className="text-xs font-mono text-[#51635B]">
              {isEn
                ? "Authorial studies with interactive prototypes"
                : "Projetos autorais com protótipos navegáveis"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {primaryB2BCases.map((cs) => (
              <CaseCard
                key={cs.id}
                caseStudy={cs}
                priority
                className="lg:col-span-6"
              />
            ))}
          </div>
        </div>

        {/* 4. OTHER PROJECTS — FRAME & PULSE */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8E3DD] pb-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#51635B] font-semibold">
              <Sparkles className="w-4 h-4 text-[#0A7B64]" />
              <span>
                {isEn
                  ? "04 & 05 // Other Explorations (FRAME & PULSE)"
                  : "04 & 05 // Outros Projetos: Explorações Complementares (FRAME & PULSE)"}
              </span>
            </div>
            <span className="text-xs font-mono text-[#51635B]">
              {isEn
                ? "Interactive video & mobile community concepts"
                : "Estudos em vídeo interativo e aplicativo mobile"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {complementaryCases.map((cs) => (
              <CaseCard key={cs.id} caseStudy={cs} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
