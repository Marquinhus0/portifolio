"use client";

import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import CaseCard from "@/components/CaseCard";
import SectionHeading from "@/components/SectionHeading";
import { casesData } from "@/data/cases";
import { CASE_CARDS } from "@/data/caseCards";
import { useLanguage } from "@/context/LanguageContext";

const FEATURED_ORDER = [
  "erp-enterprise-redesign",
  "peca-certa-mobile-b2b",
  "supplyhub-procurement-b2b",
  "flow-crm-b2b",
];

export default function HomeSelectedWorkSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const featured = FEATURED_ORDER.map((slug) => casesData.find((c) => c.slug === slug)).filter(
    Boolean
  ) as typeof casesData;
  const explorations = casesData.filter((c) => !FEATURED_ORDER.includes(c.slug));

  return (
    <section id="projetos" className="scroll-mt-20 border-b border-[#24302B] bg-[#0B100E] py-20 md:py-28">
      <div className="mx-auto max-w-7xl space-y-14 px-6 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow={isEn ? "Selected work" : "Projetos selecionados"}
          title={isEn ? "Products where clarity saves time" : "Produtos onde clareza economiza tempo"}
          description={
            isEn
              ? "One professional case from my work at ALFA Software, now in production, followed by independent studies in the same B2B universe: counter sales, purchasing, sales pipeline and mobile ordering for repair shops."
              : "Um case profissional do meu trabalho na ALFA Software, hoje em produção, e estudos autorais no mesmo universo B2B: balcão, compras, funil de vendas e pedido mobile para oficinas."
          }
          action={
            <Link
              href="/work"
              className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#3DDBB0] hover:text-[#6EE7C5]"
            >
              {isEn ? "All projects" : "Todos os projetos"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="space-y-8">
          {featured.map((cs, i) => (
            <CaseCard key={cs.id} caseStudy={cs} variant="feature" reverse={i % 2 === 1} />
          ))}
        </div>

        <div className="space-y-6 pt-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[#24302B] pt-10">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#F2F5F3]">
                {isEn ? "Explorations" : "Explorações"}
              </h3>
              <p className="mt-1 text-sm text-[#8C9C95]">
                {isEn
                  ? "Shorter studies outside B2B, to practice interaction and mobile UI."
                  : "Estudos mais curtos fora do B2B, para praticar interação e UI mobile."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {explorations
              .filter((c) => CASE_CARDS[c.slug])
              .map((cs) => (
                <CaseCard key={cs.id} caseStudy={cs} variant="compact" />
              ))}
          </div>

          <Link
            href="/decision-lab"
            className="group flex flex-col gap-4 rounded-2xl border border-[#24302B] px-5 py-4 transition-colors hover:border-[#33413B] hover:bg-[#0F1513] sm:flex-row sm:items-center"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#121A17] ring-1 ring-[#24302B]">
              <FlaskConical className="h-4 w-4 text-[#8C9C95]" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-[#F2F5F3]">
                UX Decision Lab
                <span className="ml-2 text-xs font-normal text-[#8C9C95]">
                  {isEn ? "Interactive exercise · fictional scenarios" : "Exercício interativo · cenários fictícios"}
                </span>
              </span>
              <span className="mt-0.5 block text-sm text-[#8C9C95]">
                {isEn
                  ? "How I prioritize problems, choose a solution and plan tests, in a step-by-step simulator."
                  : "Como priorizo problemas, escolho uma solução e planejo testes, num simulador passo a passo."}
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#3DDBB0]">
              {isEn ? "Open" : "Abrir"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
