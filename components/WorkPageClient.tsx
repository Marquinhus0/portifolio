"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import CaseCard from "@/components/CaseCard";
import { casesData } from "@/data/cases";
import { useLanguage } from "@/context/LanguageContext";
import { WORK_PAGE_TRANSLATIONS } from "@/data/translations";

type FilterKey = "all" | "b2b" | "consumer" | "live";

const INTERACTIVE_SLUGS = new Set([
  "supplyhub-procurement-b2b",
  "flow-crm-b2b",
  "frame-interactive-video",
  "erp-enterprise-redesign",
]);

const B2B_SLUGS = new Set([
  "flow-crm-b2b",
  "supplyhub-procurement-b2b",
  "erp-enterprise-redesign",
]);

export default function WorkPageClient() {
  const [selectedFilter, setSelectedFilter] = useState<FilterKey>("all");
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const t = WORK_PAGE_TRANSLATIONS[locale];

  const filteredCases = casesData.filter((cs) => {
    if (selectedFilter === "b2b") return B2B_SLUGS.has(cs.slug);
    if (selectedFilter === "consumer") return !B2B_SLUGS.has(cs.slug);
    if (selectedFilter === "live") return INTERACTIVE_SLUGS.has(cs.slug);
    return true;
  });

  const filters: { key: FilterKey; label: string; count: number }[] = [
    { key: "all", label: t.filters.all, count: casesData.length },
    {
      key: "b2b",
      label: t.filters.b2b,
      count: casesData.filter((c) => B2B_SLUGS.has(c.slug)).length,
    },
    {
      key: "consumer",
      label: t.filters.consumer,
      count: casesData.filter((c) => !B2B_SLUGS.has(c.slug)).length,
    },
    {
      key: "live",
      label: t.filters.live,
      count: casesData.filter((c) => INTERACTIVE_SLUGS.has(c.slug)).length,
    },
  ];

  const realCases = filteredCases.filter((c) => !c.isConcept);
  const authorialCases = filteredCases.filter((c) => c.isConcept);

  return (
    <div className="py-16 md:py-24 bg-[#F6F9F7] text-[#111A16] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-[#D8E3DD] pb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0A7B64]" />
            <span>{t.eyebrow}</span>
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#111A16] leading-tight">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-[#2B3933] leading-relaxed pt-1">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D8E3DD]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#51635B] uppercase tracking-widest mr-2">
              {t.filterLabel}
            </span>
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setSelectedFilter(f.key)}
                className={`px-3.5 py-1.5 text-xs font-mono transition-all rounded-sm flex items-center gap-2 ${
                  selectedFilter === f.key
                    ? "bg-[#0A7B64] text-white font-semibold"
                    : "bg-white text-[#2B3933] hover:text-[#0A7B64] border border-[#D8E3DD]"
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-sm ${
                    selectedFilter === f.key
                      ? "bg-white/20 text-white"
                      : "bg-[#F6F9F7] text-[#51635B]"
                  }`}
                >
                  {f.count}
                </span>
              </button>
            ))}
          </div>
          <span className="text-xs font-mono text-[#51635B]">
            {t.showing(filteredCases.length, casesData.length)}
          </span>
        </div>

        {/* Real Production Case vs Authorial Studies */}
        <div className="space-y-12">
          {realCases.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {isEn
                    ? "01 // Real Production Case • ALFA Software (NDA-Safe)"
                    : "01 // Case Profissional Real • ALFA Software (NDA-Safe)"}
                </span>
              </div>
              <div className="space-y-6">
                {realCases.map((cs) => (
                  <CaseCard
                    key={cs.id}
                    caseStudy={cs}
                    priority
                    horizontal
                  />
                ))}
              </div>
            </section>
          )}

          {authorialCases.length > 0 && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#111A16] font-semibold">
                  {isEn
                    ? "02 to 05 // Independent Case Studies & Interactive Prototypes (Synthetic Data)"
                    : "02 a 05 // Estudos Autorais & Protótipos Interativos (Dados Sintéticos)"}
                </span>
                <span className="text-[11px] font-mono text-[#51635B]">
                  {isEn
                    ? "Independent explorations clearly separated from real production work"
                    : "Estudos autorais claramente identificados e separados do case real"}
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {authorialCases.map((cs, idx) => (
                  <CaseCard
                    key={cs.id}
                    caseStudy={cs}
                    priority={idx < 2}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Next Step Callout */}
        <section className="pt-4">
          <div className="p-8 rounded-sm border border-[#D8E3DD] border-l-4 border-l-[#0A7B64] bg-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {isEn
                    ? "Product Thinking & Career Track"
                    : "Raciocínio de Produto & Trajetória"}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#111A16] tracking-tight">
                {isEn
                  ? "Try the UX Decision Lab or view my full Resume"
                  : "Teste decisões no UX Decision Lab ou veja meu Currículo"}
              </h2>
              <p className="text-xs sm:text-sm text-[#2B3933] leading-relaxed">
                {isEn
                  ? "Practice step-by-step product decisions in B2B scenarios or open my complete, print-ready CV."
                  : "Simule escolhas práticas de produto passo a passo ou consulte meu histórico profissional completo."}
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/decision-lab"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0A7B64] text-white hover:bg-[#086350] text-xs font-mono font-semibold uppercase tracking-wider transition-colors rounded-sm"
              >
                <span>{isEn ? "Open Decision Lab" : "Abrir Decision Lab"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#CBD8D1] bg-[#F6F9F7] text-[#111A16] hover:border-[#0A7B64] hover:text-[#0A7B64] text-xs font-mono font-medium uppercase tracking-wider transition-colors rounded-sm"
              >
                <span>{isEn ? "Resume / CV" : "Currículo / CV"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
