"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CaseCard from "@/components/CaseCard";
import { casesData } from "@/data/cases";
import { useLanguage } from "@/context/LanguageContext";
import { WORK_PAGE_TRANSLATIONS } from "@/data/translations";

type FilterKey = "all" | "b2b" | "consumer" | "live";

const INTERACTIVE_SLUGS = new Set([
  "peca-certa-mobile-b2b",
  "supplyhub-procurement-b2b",
  "flow-crm-b2b",
  "frame-interactive-video",
  "erp-enterprise-redesign",
]);

const B2B_SLUGS = new Set([
  "peca-certa-mobile-b2b",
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

  const featureCases = filteredCases.filter((c) => B2B_SLUGS.has(c.slug));
  const otherCases = filteredCases.filter((c) => !B2B_SLUGS.has(c.slug));

  return (
    <div className="min-h-screen bg-[#0B100E] py-16 text-[#F2F5F3] md:py-24">
      <div className="mx-auto max-w-7xl space-y-12 px-6 sm:px-8">
        <header className="max-w-3xl space-y-5">
          <p className="flex items-center gap-3 text-sm font-medium text-[#3DDBB0]">
            <span className="h-px w-8 bg-[#3A4A43]" aria-hidden />
            {isEn ? "Projects" : "Projetos"}
          </p>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            {t.title}
          </h1>
          <p className="text-lg leading-relaxed text-[#BCC8C2]">{t.subtitle}</p>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#24302B] py-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.filterLabel}>
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={selectedFilter === f.key}
                onClick={() => setSelectedFilter(f.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selectedFilter === f.key
                    ? "bg-[#0E8F73] text-white"
                    : "bg-[#121A17] text-[#BCC8C2] ring-1 ring-inset ring-[#24302B] hover:ring-[#F2F5F3]"
                }`}
              >
                {f.label}
                <span className={`text-xs tabular-nums ${selectedFilter === f.key ? "text-white/60" : "text-[#8C9C95]"}`}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>
          <span className="text-sm text-[#8C9C95]" aria-live="polite">
            {t.showing(filteredCases.length, casesData.length)}
          </span>
        </div>

        {featureCases.length > 0 && (
          <div className="space-y-8">
            {featureCases.map((cs, i) => (
              <CaseCard key={cs.id} caseStudy={cs} variant="feature" reverse={i % 2 === 1} />
            ))}
          </div>
        )}

        {otherCases.length > 0 && (
          <div className="space-y-6">
            {featureCases.length > 0 && (
              <h2 className="border-t border-[#24302B] pt-10 text-2xl font-semibold tracking-tight">
                {isEn ? "Explorations" : "Explorações"}
              </h2>
            )}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherCases.map((cs) => (
                <CaseCard key={cs.id} caseStudy={cs} variant="compact" />
              ))}
            </div>
          </div>
        )}

        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#121A17] p-8 ring-1 ring-[#24302B] lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">
              {isEn ? "Want to see how I make decisions?" : "Quer ver como eu tomo decisões?"}
            </h2>
            <p className="text-[#BCC8C2]">
              {isEn
                ? "The UX Decision Lab walks through diagnosis, prioritization, trade-offs and acceptance criteria in B2B scenarios."
                : "O UX Decision Lab passa por diagnóstico, priorização, trade-offs e critérios de aceite em cenários B2B."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/decision-lab"
              className="inline-flex items-center gap-2 rounded-full bg-[#0E8F73] px-5 py-3 text-sm font-semibold text-white hover:bg-[#10A383]"
            >
              {isEn ? "Open Decision Lab" : "Abrir Decision Lab"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ring-1 ring-inset ring-[#24302B] hover:ring-[#F2F5F3]"
            >
              {isEn ? "Resume" : "Currículo"}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
