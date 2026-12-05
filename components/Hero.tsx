"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const copy = isEn
    ? {
        positioning:
          "Product Designer | Discovery & Product Strategy | UX/UI | ERP & SaaS B2B",
        name: "Marcus Ritta",
        roleTitle: "Product Designer",
        headline:
          "Making dense ERP and B2B workflows clear to operate.",
        description:
          "I design ERP, B2B SaaS, and business software, aligning user research, business rules, and engineering so daily operations run with less friction.",
        ctaProjects: "Explore projects",
        ctaTrajectory: "See my journey",
        ctaResume: "View resume",
        dossierHeader: "Real Product Experience",
        dossierLocation: "Brazil • Remote / Hybrid",
        alfaRole: "ALFA Software • Auto Parts ERP (2020 - Present)",
        alfaSummary:
          "Product Designer since 2023 and former Business Analyst (2020 to 2023), having participated in 15+ ERP implementations directly with clients.",
        highlights: [
          "Discovery and user research based on real day-to-day operations",
          "Clear workflows, interfaces, and Design System built in Figma",
          "Close collaboration with developers (Front-End & APIs) and quality testing (QA)",
        ],
        bridgePillars: [
          "Product Discovery",
          "Business Analysis",
          "UX Research",
          "Information Architecture",
          "UX/UI Design",
          "ERP & B2B",
          "Design Systems",
          "Front-End & APIs",
          "QA & Testing",
        ],
      }
    : {
        positioning:
          "Product Designer | Discovery & Product Strategy | UX/UI | ERP & SaaS B2B",
        name: "Marcus Ritta",
        roleTitle: "Product Designer",
        headline:
          "Deixando sistemas de ERP e softwares B2B mais simples de usar no dia a dia.",
        description:
          "Desenho produtos digitais com foco em ERP, SaaS B2B e sistemas de gestão, juntando entendimento do negócio, rotina dos usuários e parceria técnica com engenharia.",
        ctaProjects: "Explorar projetos",
        ctaTrajectory: "Conhecer minha trajetória",
        ctaResume: "Acessar currículo",
        dossierHeader: "Experiência Real em Produto",
        dossierLocation: "Brasil • Remoto / Híbrido",
        alfaRole: "ALFA Software • ERP para Autopeças (2020 - Atual)",
        alfaSummary:
          "Product Designer desde 2023 e ex-Analista de Negócios (2020 a 2023), com participação em mais de 15 implantações de ERP direto nos clientes.",
        highlights: [
          "Pesquisa e entendimento do problema direto com quem usa o sistema",
          "Fluxos claros, interfaces e Design System organizados no Figma",
          "Parceria próxima com desenvolvedores (Front-End e APIs) e testes de qualidade (QA)",
        ],
        bridgePillars: [
          "Product Discovery",
          "Análise de Negócios",
          "UX Research",
          "Arquitetura da Informação",
          "UX/UI Design",
          "Sistemas ERP & B2B",
          "Design Systems",
          "Front-End & APIs",
          "QA & Testes",
        ],
      };

  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#D8E3DD] bg-[#F6F9F7] overflow-hidden">
      <div className="absolute -top-24 right-0 w-[32rem] h-[32rem] bg-[#0A7B64]/[0.05] rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Top Positioning Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8E3DD] pb-5">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-sm bg-[#E3F3EE] border border-[#0A7B64]/25 text-xs font-mono text-[#0A7B64] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#0A7B64]" />
            <span>{copy.positioning}</span>
          </div>
          <span className="text-xs font-mono text-[#51635B]">
            {copy.dossierLocation}
          </span>
        </div>

        {/* Main 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-widest text-[#0A7B64] font-semibold">
                {copy.name} | {copy.roleTitle}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-[#111A16] leading-[1.08]">
                {copy.headline}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#2B3933] font-normal leading-relaxed max-w-2xl">
              {copy.description}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-5 py-3.5 bg-[#0A7B64] text-white font-semibold hover:bg-[#086350] transition-colors rounded-sm shadow-sm"
              >
                <span>{copy.ctaProjects}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#experiencia"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-5 py-3.5 bg-white text-[#111A16] font-medium border border-[#BDCDC4] hover:border-[#0A7B64] hover:text-[#0A7B64] transition-colors rounded-sm"
              >
                <span>{copy.ctaTrajectory}</span>
                <Compass className="w-3.5 h-3.5 text-[#0A7B64]" />
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider px-4 py-3.5 text-[#2B3933] hover:text-[#0A7B64] border border-transparent hover:border-[#D8E3DD] hover:bg-white transition-colors rounded-sm"
              >
                <span>{copy.ctaResume}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#0A7B64]" />
              </Link>
            </div>
          </div>

          {/* Right Column (5 cols): Quick Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#D8E3DD] rounded-sm p-6 sm:p-7 shadow-[0_8px_30px_rgb(17,26,22,0.04)] space-y-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#0A7B64]" />

              <div className="flex items-center justify-between gap-2 border-b border-[#ECF3EF] pb-3.5 text-xs font-mono">
                <span className="text-[#0A7B64] font-semibold uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 shrink-0" />
                  <span>{copy.dossierHeader}</span>
                </span>
                <span className="px-2 py-0.5 bg-[#ECF3EF] text-[#2B3933] rounded-sm text-[11px]">
                  {isEn ? "15+ Rollouts" : "15+ Implantações"}
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-base sm:text-lg font-semibold text-[#111A16] tracking-tight">
                  {copy.alfaRole}
                </h2>
                <p className="text-xs sm:text-sm text-[#2B3933] leading-relaxed">
                  {copy.alfaSummary}
                </p>
              </div>

              <ul className="space-y-2.5 pt-1 border-t border-[#ECF3EF]">
                {copy.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs text-[#2B3933] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0A7B64] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3.5 border-t border-[#ECF3EF] flex items-center justify-between gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-[#51635B]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0A7B64]" />
                  <span>
                    {isEn
                      ? "1 Real ERP Case + 4 Authorial Projects"
                      : "1 Case Real ERP + 4 Projetos Autorais"}
                  </span>
                </span>
                <Link
                  href="/work/erp-enterprise-redesign"
                  className="text-[#0A7B64] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>{isEn ? "See ALFA ERP" : "Ver ALFA ERP"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Specialties Strip */}
        <div className="pt-6 border-t border-[#D8E3DD] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {copy.bridgePillars.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-mono text-[#2B3933] bg-white border border-[#D8E3DD] rounded-sm"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="hidden xl:inline-flex items-center gap-1.5 text-xs font-mono text-[#51635B]">
            <Layers className="w-3.5 h-3.5 text-[#0A7B64]" />
            <span>
              {isEn
                ? "Business + UX + Front-End + QA"
                : "Negócios + UX + Front-End + QA"}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
