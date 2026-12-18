"use client";

import Link from "next/link";
import { ArrowUpRight, Smartphone, Monitor } from "lucide-react";
import { CaseStudy } from "@/types";
import CaseCardVisual from "./CaseCardVisual";
import { useLanguage } from "@/context/LanguageContext";
import { getCaseCard } from "@/data/caseCards";

interface CaseCardProps {
  caseStudy: CaseStudy;
  /** "feature": linha grande com imagem + resumo. "compact": card em grade. */
  variant?: "feature" | "compact";
  /** Inverte a ordem imagem/texto na variante feature (layout alternado). */
  reverse?: boolean;
  className?: string;
  /** Mantido por compatibilidade com usos antigos. */
  priority?: boolean;
  compact?: boolean;
  horizontal?: boolean;
}

export default function CaseCard({
  caseStudy,
  variant,
  reverse = false,
  className = "",
  compact = false,
}: CaseCardProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const resolvedVariant = variant ?? (compact ? "compact" : "feature");

  const card = getCaseCard(caseStudy.slug, locale);
  const name = card?.name ?? caseStudy.title;
  const tagline = card?.tagline ?? caseStudy.subtitle;
  const isReal = card ? card.kind === "real" : !caseStudy.isConcept;
  const year = (card?.year ?? caseStudy.year).replace("Atual", isEn ? "Present" : "Atual");
  const PlatformIcon = card?.platform === "mobile" ? Smartphone : Monitor;
  const href = `/work/${caseStudy.slug}`;

  const badge = (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        isReal
          ? "bg-[#0A7B64] text-white"
          : "bg-white text-[#2B3933] ring-1 ring-inset ring-[#D8E3DD]"
      }`}
    >
      {isReal && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      {card?.badge ?? (isReal ? (isEn ? "Real case" : "Case real") : isEn ? "Independent study" : "Estudo autoral")}
    </span>
  );

  if (resolvedVariant === "compact") {
    return (
      <article
        className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#D8E3DD] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BDCDC4] hover:shadow-[0_18px_40px_-24px_rgba(17,26,22,0.35)] focus-within:ring-2 focus-within:ring-[#0A7B64] motion-reduce:transform-none ${className}`}
      >
        <div className="relative overflow-hidden border-b border-[#ECF3EF]">
          <CaseCardVisual
            slug={caseStudy.slug}
            title={name}
            category={caseStudy.category}
            coverImage={caseStudy.coverImage}
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex items-center justify-between gap-3 text-xs text-[#51635B]">
            <span className="inline-flex items-center gap-1.5">
              <PlatformIcon className="h-3.5 w-3.5" aria-hidden />
              {card?.category ?? caseStudy.category}
            </span>
            <span className="tabular-nums">{year}</span>
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-[#111A16]">
            <Link href={href} className="focus:outline-none after:absolute after:inset-0">
              {name}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-[#2B3933]">{tagline}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-[#0A7B64]">
            {card?.cta ?? (isEn ? "View project" : "Ver projeto")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-[#D8E3DD] bg-white transition-all duration-300 hover:border-[#BDCDC4] hover:shadow-[0_30px_60px_-40px_rgba(17,26,22,0.45)] focus-within:ring-2 focus-within:ring-[#0A7B64] lg:grid-cols-12 ${className}`}
    >
      <div
        className={`relative overflow-hidden bg-[#ECF3EF] p-4 sm:p-6 lg:col-span-7 ${
          reverse ? "lg:order-2" : ""
        }`}
        style={{
          backgroundImage: card
            ? `radial-gradient(120% 80% at ${reverse ? "100%" : "0%"} 0%, ${card.accent}26, transparent 60%)`
            : undefined,
        }}
      >
        <div className="overflow-hidden rounded-xl shadow-[0_20px_50px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/5">
          <CaseCardVisual
            slug={caseStudy.slug}
            title={name}
            category={caseStudy.category}
            coverImage={caseStudy.coverImage}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:col-span-5 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {badge}
          <span className="inline-flex items-center gap-1.5 text-xs text-[#51635B]">
            <PlatformIcon className="h-3.5 w-3.5" aria-hidden />
            <span className="tabular-nums">{year}</span>
          </span>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#51635B]">
            {card?.category ?? caseStudy.category}
          </p>
          <h3 className="text-3xl font-semibold tracking-[-0.03em] text-[#111A16] sm:text-4xl">
            <Link href={href} className="focus:outline-none after:absolute after:inset-0">
              {name}
            </Link>
          </h3>
          <p className="text-base leading-relaxed text-[#2B3933] sm:text-lg">{tagline}</p>
        </div>

        {card && (
          <dl className="space-y-4 border-t border-[#ECF3EF] pt-5 text-sm">
            <div className="space-y-1">
              <dt className="font-medium text-[#111A16]">{isEn ? "Problem" : "Problema"}</dt>
              <dd className="leading-relaxed text-[#2B3933]">{card.problem}</dd>
            </div>
            <div className="space-y-1">
              <dt className="font-medium text-[#111A16]">{isEn ? "My role" : "Meu papel"}</dt>
              <dd className="leading-relaxed text-[#2B3933]">{card.role}</dd>
            </div>
          </dl>
        )}

        {card && (
          <div className="flex items-start gap-3 rounded-xl bg-[#F6F9F7] p-4 ring-1 ring-inset ring-[#E2EBE6]">
            <span
              className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                isReal ? "bg-[#0A7B64] text-white" : "bg-[#E3F3EE] text-[#0A7B64]"
              }`}
            >
              {card.outcomeLabel}
            </span>
            <p className="text-sm leading-snug text-[#111A16]">{card.outcome}</p>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-1">
          <ul className="flex flex-wrap gap-1.5" aria-label={isEn ? "Deliverables" : "Entregas"}>
            {card?.deliverables.map((d) => (
              <li
                key={d}
                className="rounded-full bg-white px-2.5 py-1 text-[11px] text-[#51635B] ring-1 ring-inset ring-[#D8E3DD]"
              >
                {d}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A7B64]">
            {card?.cta ?? (isEn ? "View project" : "Ver projeto")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
