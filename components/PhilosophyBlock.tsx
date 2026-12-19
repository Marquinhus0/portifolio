"use client";

import { useLanguage } from "@/context/LanguageContext";
import { PHILOSOPHY_TRANSLATIONS } from "@/data/translations";

export default function PhilosophyBlock() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const t = PHILOSOPHY_TRANSLATIONS[locale];

  return (
    <section className="py-20 border-b border-[#24302B] bg-[#0B100E]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="border border-[#24302B] bg-[#121A17] rounded-sm p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-sm">
          <div className="absolute top-0 left-0 w-40 h-1 bg-[#0E8F73]" />

          <div className="flex items-center justify-between text-xs font-mono text-[#8C9C95] pb-6 border-b border-[#18211D]">
            <span className="uppercase tracking-widest text-[#3DDBB0] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E8F73]" />
              <span>{t.eyebrow}</span>
            </span>
            <span>{isEn ? "HOW I THINK" : "VISÃO DE PRODUTO"}</span>
          </div>

          <div className="pt-8 max-w-4xl space-y-5">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F5F3] leading-tight">
              {isEn
                ? "Design shows in how clearly a product works."
                : "Design bom faz o sistema funcionar com clareza."}
            </h2>
            <blockquote className="text-lg sm:text-2xl font-normal text-[#BCC8C2] leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
          </div>

          <div className="pt-8 mt-8 border-t border-[#18211D] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#3DDBB0] font-semibold">
            <span>{isEn ? "CLARITY FIRST" : "CLAREZA EM PRIMEIRO LUGAR"}</span>
            <span>{isEn ? "COMPLETE WORKFLOWS" : "FLUXOS COMPLETOS"}</span>
            <span>{isEn ? "REAL SOLUTIONS" : "FOCO EM PROBLEMAS REAIS"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
