"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/types";
import { getCaseCard } from "@/data/caseCards";
import { useLanguage } from "@/context/LanguageContext";

/** Navegação de fim de case: anterior (link discreto) e próximo (card com capa). */
export default function CaseFooterNav({
  prevCase,
  nextCase,
  tone = "light",
}: {
  prevCase: CaseStudy;
  nextCase: CaseStudy;
  tone?: "light" | "dark";
}) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const next = getCaseCard(nextCase.slug, locale);
  const prev = getCaseCard(prevCase.slug, locale);
  const dark = tone === "dark";

  return (
    <nav
      aria-label={isEn ? "Case navigation" : "Navegação entre cases"}
      className={dark ? "bg-[#080808] py-16" : "border-t border-[#D8E3DD] bg-[#F6F9F7] py-16"}
    >
      <div className="mx-auto max-w-7xl space-y-6 px-6 sm:px-8">
        <Link
          href={`/work/${nextCase.slug}`}
          className={`group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl p-4 transition-colors sm:grid-cols-[1fr_auto] sm:p-6 md:grid-cols-[280px_1fr_auto] ${
            dark ? "bg-neutral-900 ring-1 ring-neutral-800 hover:ring-neutral-600" : "bg-white ring-1 ring-[#D8E3DD] hover:ring-[#0A7B64]"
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
            <p className={`text-sm font-medium ${dark ? "text-[#3cd68e]" : "text-[#0A7B64]"}`}>
              {isEn ? "Next case" : "Próximo case"}
            </p>
            <p className={`text-2xl font-semibold tracking-tight sm:text-3xl ${dark ? "text-white" : "text-[#111A16]"}`}>
              {next?.name ?? nextCase.title}
            </p>
            <p className={`max-w-xl text-sm leading-relaxed ${dark ? "text-neutral-400" : "text-[#2B3933]"}`}>
              {next?.tagline ?? nextCase.subtitle}
            </p>
          </div>
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full transition-transform group-hover:translate-x-1 ${
              dark ? "bg-white text-black" : "bg-[#111A16] text-white"
            }`}
          >
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>

        <div className={`flex flex-wrap items-center justify-between gap-4 text-sm ${dark ? "text-neutral-400" : "text-[#51635B]"}`}>
          <Link
            href={`/work/${prevCase.slug}`}
            className={`inline-flex items-center gap-2 ${dark ? "hover:text-white" : "hover:text-[#111A16]"}`}
          >
            <ArrowLeft className="h-4 w-4" />
            {isEn ? "Previous:" : "Anterior:"} {prev?.name ?? prevCase.title}
          </Link>
          <Link href="/work" className={dark ? "hover:text-white" : "hover:text-[#111A16]"}>
            {isEn ? "All projects" : "Todos os projetos"}
          </Link>
        </div>
      </div>
    </nav>
  );
}
