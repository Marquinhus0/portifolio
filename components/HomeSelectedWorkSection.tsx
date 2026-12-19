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
              ? "One real case from my work at ALFA Software, followed by independent studies in the same B2B universe: counter sales, purchasing, sales pipeline and now mobile ordering for repair shops."
              : "Um case real do meu trabalho na ALFA Software e estudos autorais no mesmo universo B2B: balcão, compras, funil de vendas e, agora, pedido mobile para oficinas."
          }
          action={
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3DDBB0] hover:text-[#6EE7C5]"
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {explorations
              .filter((c) => CASE_CARDS[c.slug])
              .map((cs) => (
                <CaseCard key={cs.id} caseStudy={cs} variant="compact" />
              ))}

            <Link
              href="/decision-lab"
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-[#0F2A22] p-6 text-white ring-1 ring-[#1F4A3D] transition-transform hover:-translate-y-0.5 motion-reduce:transform-none"
            >
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:18px_18px]"
              />
              <div className="relative space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <FlaskConical className="h-5 w-5 text-[#5EE0BF]" />
                </span>
                <h3 className="text-xl font-semibold tracking-tight">UX Decision Lab</h3>
                <p className="text-sm leading-relaxed text-white/70">
                  {isEn
                    ? "An interactive simulator of how I diagnose a problem, prioritize, pick a solution and write acceptance criteria."
                    : "Simulador interativo de como diagnostico um problema, priorizo, escolho a solução e escrevo critérios de aceite."}
                </p>
              </div>
              <span className="relative inline-flex items-center gap-1.5 text-sm font-semibold text-[#5EE0BF]">
                {isEn ? "Try the simulator" : "Testar o simulador"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
