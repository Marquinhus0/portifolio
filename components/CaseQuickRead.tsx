"use client";

import { Clock } from "lucide-react";
import { getCaseCard } from "@/data/caseCards";
import { useLanguage } from "@/context/LanguageContext";

/** Resumo de 30 segundos no topo do case: problema, papel, resultado/meta e entregas. */
export default function CaseQuickRead({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const card = getCaseCard(slug, locale);
  if (!card) return null;

  const isReal = card.kind === "real";
  const items = [
    { label: isEn ? "Problem" : "Problema", text: card.problem },
    { label: isEn ? "My role" : "Meu papel", text: card.role },
    {
      label: isReal ? (isEn ? "What backs it" : "O que sustenta") : isEn ? "Target" : "Meta",
      text: card.outcome,
    },
  ];

  return (
    <section aria-label={isEn ? "Quick read" : "Resumo rápido"} className="border-b border-[#D8E3DD] bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#111A16]">
            <Clock className="h-4 w-4 text-[#0A7B64]" />
            {isEn ? "30-second read" : "Resumo em 30 segundos"}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {card.deliverables.map((d) => (
              <li
                key={d}
                className="rounded-full bg-[#F6F9F7] px-2.5 py-1 text-xs text-[#51635B] ring-1 ring-inset ring-[#E2EBE6]"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>
        <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-[#E2EBE6] ring-1 ring-[#E2EBE6] md:grid-cols-3">
          {items.map((item) => (
            <div key={item.label} className="space-y-2 bg-white p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A7B64]">{item.label}</dt>
              <dd className="leading-relaxed text-[#111A16]">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
