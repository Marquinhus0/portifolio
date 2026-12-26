"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Figma } from "lucide-react";
import type { CaseStudy } from "@/types";
import { getCaseCard } from "@/data/caseCards";
import { useLanguage } from "@/context/LanguageContext";
import { FIGMA_PAGES } from "@/data/figmaPages";

/** Navegação de fim de case: anterior (link discreto) e próximo (card com capa). */
export default function CaseFooterNav({
  prevCase,
  nextCase,
  currentSlug,
  tone = "light",
}: {
  prevCase: CaseStudy;
  nextCase: CaseStudy;
  currentSlug?: string;
  tone?: "light" | "dark";
}) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const next = getCaseCard(nextCase.slug, locale);
  const prev = getCaseCard(prevCase.slug, locale);
  const dark = tone === "dark";
  const figma = currentSlug ? FIGMA_PAGES[currentSlug] : undefined;

  return (
    <nav
      aria-label={isEn ? "Case navigation" : "Navegação entre cases"}
      className={dark ? "bg-[#080808] py-16" : "border-t border-[#24302B] bg-[#0B100E] py-16"}
    >
      <div className="mx-auto max-w-7xl space-y-6 px-6 sm:px-8">
        {figma && (
          <p className="flex items-start gap-2 text-sm leading-relaxed text-[#8C9C95]">
            <Figma className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isEn
                ? figma.shared
                  ? `In Figma: this study is on the shared page “${figma.page}” of the portfolio design file.`
                  : `In Figma: this case has its own page, “${figma.page}”, in the portfolio design file.`
                : figma.shared
                  ? `No Figma: este estudo está na página compartilhada “${figma.page}” do arquivo de design do portfólio.`
                  : `No Figma: este case tem página própria, “${figma.page}”, no arquivo de design do portfólio.`}
            </span>
          </p>
        )}
        <Link
          href={`/work/${nextCase.slug}`}
          className={`group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl p-4 transition-colors sm:grid-cols-[1fr_auto] sm:p-6 md:grid-cols-[280px_1fr_auto] ${
            dark ? "bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-600" : "bg-[#121A17] ring-1 ring-[#24302B] hover:ring-[#2BB894]"
          }`}
        >
          {nextCase.coverImage && (
            <div className="relative hidden aspect-[16/10] overflow-hidden rounded-2xl md:block">
              <Image
                src={nextCase.coverImage}
                alt=""
                fill
                sizes="280px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          )}
          <div className="space-y-2">
            <p className={`text-sm font-medium ${dark ? "text-[#3cd68e]" : "text-[#3DDBB0]"}`}>
              {isEn ? "Next case" : "Próximo case"}
            </p>
            <p className={`text-2xl font-semibold tracking-tight sm:text-3xl ${dark ? "text-white" : "text-[#F2F5F3]"}`}>
              {next?.name ?? nextCase.title}
            </p>
            <p className={`max-w-xl text-sm leading-relaxed ${dark ? "text-neutral-400" : "text-[#BCC8C2]"}`}>
              {next?.tagline ?? nextCase.subtitle}
            </p>
          </div>
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full transition-transform group-hover:translate-x-1 ${
              dark ? "bg-white text-black" : "bg-[#0E8F73] text-white"
            }`}
          >
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>

        <div className={`flex flex-wrap items-center justify-between gap-4 text-sm ${dark ? "text-neutral-400" : "text-[#8C9C95]"}`}>
          <Link
            href={`/work/${prevCase.slug}`}
            className={`inline-flex items-center gap-2 py-2 ${dark ? "hover:text-white" : "hover:text-[#F2F5F3]"}`}
          >
            <ArrowLeft className="h-4 w-4" />
            {isEn ? "Previous:" : "Anterior:"} {prev?.name ?? prevCase.title}
          </Link>
          <Link href="/work" className={`py-2 ${dark ? "hover:text-white" : "hover:text-[#F2F5F3]"}`}>
            {isEn ? "All projects" : "Todos os projetos"}
          </Link>
        </div>
      </div>
    </nav>
  );
}
