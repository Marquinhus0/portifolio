"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import DesignSystemShowcase from "@/components/DesignSystemShowcase";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SectionHeading from "@/components/SectionHeading";
import SkillsGrid from "@/components/SkillsGrid";
import { ALFA_NARRATIVE } from "@/data/careerProfile";
import { useLanguage } from "@/context/LanguageContext";

const PRIMARY =
  "inline-flex items-center gap-2 rounded-full bg-[#0E8F73] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10A383]";
const SECONDARY =
  "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#F2F5F3] ring-1 ring-inset ring-[#2C3833] transition-colors hover:ring-[#2BB894]";

const COLLABORATION_PRACTICES = {
  pt: [
    {
      code: "Com clientes e negócio",
      title: "Entender a rotina antes de desenhar",
      items: [
        "Converso com quem usa o sistema no balcão, nas compras e no faturamento para entender onde o trabalho trava",
        "Transformo regras fiscais e comerciais em fluxos simples, sem esconder informações importantes",
      ],
    },
    {
      code: "Com desenvolvedores e QA",
      title: "Parceria próxima até ir para o ar",
      items: [
        "Entrego telas no Figma já prevendo estados vazios, carregamentos, alertas e mensagens de erro",
        "Escrevo critérios claros de validação e testo a funcionalidade junto com o time antes do lançamento",
      ],
    },
  ],
  en: [
    {
      code: "With clients and business",
      title: "Understand daily work before designing",
      items: [
        "Talk directly with counter, purchasing, and billing users to see where daily tasks slow down",
        "Turn tax and business rules into clear flows without hiding essential details",
      ],
    },
    {
      code: "With developers and QA",
      title: "Close partnership all the way to release",
      items: [
        "Deliver Figma flows already covering empty, loading, warning, and error states",
        "Write clear acceptance criteria and test features alongside developers before launch",
      ],
    },
  ],
};

export default function AboutPageClient() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const narrative = ALFA_NARRATIVE[locale];

  return (
    <div className="min-h-screen bg-[#0B100E] text-[#F2F5F3]">
      <section className="border-b border-[#24302B] py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-6 sm:px-8">
          <p className="flex items-center gap-3 text-sm font-medium text-[#3DDBB0]">
            <span className="h-px w-8 bg-[#3A4A43]" aria-hidden />
            {isEn ? "About" : "Sobre"}
          </p>
          <div className="max-w-4xl space-y-6">
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Marcus Ritta
            </h1>
            <p className="text-lg leading-relaxed text-[#BCC8C2] sm:text-xl">
              {isEn
                ? "Product Designer for ERP and B2B systems. I combine hands-on experience rolling out software at ALFA Software with UX research, a Figma design system, front-end knowledge and quality testing."
                : "Product Designer de sistemas ERP e B2B. Junto a vivência de implantar sistemas na ALFA Software com pesquisa de UX, Design System no Figma, noções de front-end e testes de qualidade."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/resume" className={PRIMARY}>
              {isEn ? "View resume" : "Ver currículo"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="https://linkedin.com/in/marcusritta" target="_blank" rel="noopener noreferrer" className={SECONDARY}>
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-[#24302B] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading index="01" eyebrow={narrative.eyebrow} title={narrative.heading} />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-[#BCC8C2] lg:col-span-7">
            {narrative.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <blockquote className="border-l-2 border-[#2BB894] pl-6 text-xl font-medium leading-snug text-[#F2F5F3]">
              “{narrative.quote}”
            </blockquote>
          </div>
        </div>
      </section>

      <ExperienceTimeline />

      <section className="border-b border-[#24302B] py-20 md:py-28">
        <div className="mx-auto max-w-7xl space-y-12 px-6 sm:px-8">
          <SectionHeading
            index="03"
            eyebrow={isEn ? "How I collaborate" : "Trabalho em equipe"}
            title={isEn ? "Connecting business, design and development" : "Conectando negócio, design e desenvolvimento"}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {COLLABORATION_PRACTICES[locale].map((block) => (
              <div key={block.code} className="space-y-4 rounded-2xl bg-[#121A17] p-6 ring-1 ring-[#24302B] sm:p-8">
                <p className="text-sm font-medium text-[#3DDBB0]">{block.code}</p>
                <h3 className="text-xl font-semibold tracking-tight">{block.title}</h3>
                <ul className="space-y-3 text-base leading-relaxed text-[#BCC8C2]">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#3DDBB0]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SkillsGrid />
      <DesignSystemShowcase />

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#121A17] p-8 ring-1 ring-[#24302B] lg:flex-row lg:items-center">
            <h2 className="max-w-2xl text-2xl font-semibold tracking-tight">
              {isEn
                ? "See this experience in practice in the ALFA ERP case, or get in touch"
                : "Veja isso aplicado no case do ALFA ERP ou me chame para conversar"}
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/work/erp-enterprise-redesign" className={PRIMARY}>
                {isEn ? "ALFA ERP case" : "Ver case ALFA ERP"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className={SECONDARY}>
                {isEn ? "Contact" : "Contato"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
