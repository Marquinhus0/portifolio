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
          ? "bg-[#0E8F73] text-white"
          : "bg-[#121A17] text-[#BCC8C2] ring-1 ring-inset ring-[#24302B]"
      }`}
    >
      {isReal && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      {card?.badge ?? (isReal ? (isEn ? "Professional case" : "Case profissional") : isEn ? "Independent study" : "Estudo autoral")}
    </span>
  );

  if (resolvedVariant === "compact") {
    return (
      <article
        className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#24302B] bg-[#121A17] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3A4A43] hover:shadow-[0_18px_40px_-24px_rgba(17,26,22,0.35)] focus-within:ring-2 focus-within:ring-[#2BB894] motion-reduce:transform-none ${className}`}
      >
        <div className="relative overflow-hidden border-b border-[#18211D]">
          <CaseCardVisual
            slug={caseStudy.slug}
            title={name}
            category={caseStudy.category}
            coverImage={caseStudy.coverImage}
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex items-center justify-between gap-3 text-xs text-[#8C9C95]">
            <span className="inline-flex items-center gap-1.5">
              <PlatformIcon className="h-3.5 w-3.5" aria-hidden />
              {card?.category ?? caseStudy.category}
            </span>
            <span className="tabular-nums">{year}</span>
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-[#F2F5F3]">
            <Link href={href} className="focus:outline-none after:absolute after:inset-0">
              {name}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-[#BCC8C2]">{tagline}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-[#3DDBB0]">
            {card?.cta ?? (isEn ? "View project" : "Ver projeto")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-[#24302B] bg-[#121A17] transition-all duration-300 hover:border-[#3A4A43] hover:shadow-[0_30px_60px_-40px_rgba(17,26,22,0.45)] focus-within:ring-2 focus-within:ring-[#2BB894] lg:grid-cols-12 ${className}`}
    >
      <div
        className={`relative overflow-hidden bg-[#18211D] p-4 sm:p-6 lg:col-span-7 lg:flex lg:items-center lg:p-8 ${
          reverse ? "lg:order-2" : ""
        }`}
        style={{
          backgroundImage: card
            ? `radial-gradient(120% 80% at ${reverse ? "100%" : "0%"} 0%, ${card.accent}26, transparent 60%)`
            : undefined,
        }}
      >
        <div className="w-full overflow-hidden rounded-xl shadow-[0_20px_50px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/5">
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
          <span className="inline-flex items-center gap-1.5 text-xs text-[#8C9C95]">
            <PlatformIcon className="h-3.5 w-3.5" aria-hidden />
            <span className="tabular-nums">{year}</span>
          </span>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#8C9C95]">
            {card?.category ?? caseStudy.category}
          </p>
          <h3 className="text-3xl font-semibold tracking-[-0.03em] text-[#F2F5F3] sm:text-4xl">
            <Link href={href} className="focus:outline-none after:absolute after:inset-0">
              {name}
            </Link>
          </h3>
          <p className="text-base leading-relaxed text-[#BCC8C2] sm:text-lg">{tagline}</p>
        </div>

        {card && (
          <dl className="space-y-4 border-t border-[#18211D] pt-5 text-sm">
            <div className="space-y-1">
              <dt className="font-medium text-[#F2F5F3]">{isEn ? "Problem" : "Problema"}</dt>
              <dd className="leading-relaxed text-[#BCC8C2]">{card.problem}</dd>
            </div>
            <div className="space-y-1">
              <dt className="font-medium text-[#F2F5F3]">{isEn ? "My role" : "Meu papel"}</dt>
              <dd className="leading-relaxed text-[#BCC8C2]">{card.role}</dd>
            </div>
          </dl>
        )}

        {card && (
          <div className="flex items-start gap-3 rounded-xl bg-[#0B100E] p-4 ring-1 ring-inset ring-[#1E2925]">
            <span
              className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                isReal ? "bg-[#0E8F73] text-white" : "bg-[#0F2A22] text-[#3DDBB0]"
              }`}
            >
              {card.outcomeLabel}
            </span>
            <p className="text-sm leading-snug text-[#F2F5F3]">{card.outcome}</p>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-1">
          <ul className="flex flex-wrap gap-1.5" aria-label={isEn ? "Deliverables" : "Entregas"}>
            {card?.deliverables.map((d) => (
              <li
                key={d}
                className="rounded-full bg-[#121A17] px-2.5 py-1 text-[11px] text-[#8C9C95] ring-1 ring-inset ring-[#24302B]"
              >
                {d}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3DDBB0]">
            {card?.cta ?? (isEn ? "View project" : "Ver projeto")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
