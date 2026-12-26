"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const copy = isEn
    ? {
        status: "Open to Mid-level Product Designer roles · Remote / Hybrid",
        kicker: "Marcus Ritta — Product Designer",
        headlineStart: "I make ERP and B2B software",
        headlineEmphasis: "easy to operate",
        headlineEnd: "every day.",
        description:
          "Before designing screens, I spent three years implementing ERP systems inside auto parts companies. Today I bring that field knowledge to discovery, Figma flows, Design Systems and QA with engineering.",
        ctaProjects: "See selected work",
        ctaResume: "Resume",
        facts: [
          { value: "2020", label: "at ALFA Software, auto parts ERP" },
          { value: "15+", label: "ERP rollouts led (2020–2023)" },
          { value: "2023", label: "from Business Analyst to Product Designer" },
          { value: "6", label: "cases: 1 professional, 5 independent studies" },
        ],
      }
    : {
        status: "Disponível para Product Designer Pleno · Remoto / Híbrido",
        kicker: "Marcus Ritta — Product Designer",
        headlineStart: "Deixo ERPs e softwares B2B",
        headlineEmphasis: "simples de operar",
        headlineEnd: "no dia a dia.",
        description:
          "Antes de desenhar telas, passei três anos implantando ERP dentro de empresas de autopeças. Hoje levo essa vivência de campo para discovery, fluxos no Figma, Design System e QA junto com a engenharia.",
        ctaProjects: "Ver projetos",
        ctaResume: "Currículo",
        facts: [
          { value: "2020", label: "na ALFA Software, ERP de autopeças" },
          { value: "15+", label: "implantações de ERP conduzidas (2020–2023)" },
          { value: "2023", label: "de Analista de Negócios a Product Designer" },
          { value: "6", label: "cases: 1 profissional e 5 estudos autorais" },
        ],
      };

  return (
    <section className="relative overflow-hidden border-b border-[#24302B] bg-[#0B100E]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[#0E8F73]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-16 sm:px-8 md:pb-20 md:pt-24">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#121A17] px-3 py-1.5 text-xs font-medium text-[#BCC8C2] ring-1 ring-inset ring-[#24302B]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0E8F73] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0E8F73]" />
            </span>
            {copy.status}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#8C9C95]">{copy.kicker}</p>
            <h1 className="mt-4 text-[clamp(2.1rem,10.8vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#F2F5F3] sm:text-6xl lg:text-[5.25rem]">
              {copy.headlineStart}{" "}
              <span className="relative whitespace-nowrap text-[#3DDBB0]">
                {copy.headlineEmphasis}
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-3 w-full text-[#3DDBB0]/30"
                >
                  <path d="M2 9C60 3 140 2 298 7" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                </svg>
              </span>{" "}
              {copy.headlineEnd}
            </h1>
          </div>

          <div className="flex flex-col justify-end gap-8 lg:col-span-4">
            <p className="text-base leading-relaxed text-[#BCC8C2] sm:text-lg">{copy.description}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-full bg-[#0E8F73] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10A383]"
              >
                {copy.ctaProjects}
                <ArrowDown className="h-4 w-4" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full bg-[#121A17] px-5 py-3 text-sm font-semibold text-[#F2F5F3] ring-1 ring-inset ring-[#24302B] transition-colors hover:ring-[#2BB894] hover:text-[#3DDBB0]"
              >
                {copy.ctaResume}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#24302B] ring-1 ring-[#24302B] md:mt-20 lg:grid-cols-4">
          {copy.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 bg-[#121A17] p-5 sm:p-6">
              <dt className="order-2 text-sm leading-snug text-[#8C9C95]">{fact.label}</dt>
              <dd className="order-1 text-3xl font-semibold tracking-tight text-[#F2F5F3] tabular-nums sm:text-4xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
