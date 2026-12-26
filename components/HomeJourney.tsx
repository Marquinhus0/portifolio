"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { CANONICAL_EXPERIENCE } from "@/data/careerProfile";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeJourney() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const experience = CANONICAL_EXPERIENCE[locale];

  const toolkit = isEn
    ? [
        { area: "Product", items: ["Discovery", "Problem framing", "Prioritization"] },
        { area: "UX and research", items: ["Interviews", "Field observation", "Usability tests", "Flows and IA"] },
        { area: "Design", items: ["Figma", "Design Systems", "Prototyping", "Accessibility"] },
        { area: "Tech and quality", items: ["React / TypeScript", "HTML / CSS", "Acceptance criteria", "Functional QA"] },
      ]
    : [
        { area: "Produto", items: ["Discovery", "Enquadramento do problema", "Priorização"] },
        { area: "UX e pesquisa", items: ["Entrevistas", "Observação em campo", "Testes de usabilidade", "Arquitetura da informação"] },
        { area: "Design", items: ["Figma", "Design System", "Prototipação", "Acessibilidade"] },
        { area: "Tecnologia e qualidade", items: ["React / TypeScript", "HTML / CSS", "Critérios de aceite", "QA funcional"] },
      ];

  return (
    <section id="sobre" className="scroll-mt-20 border-b border-[#24302B] bg-[#0B100E] py-20 md:py-28">
      <div id="experiencia" className="mx-auto max-w-7xl scroll-mt-20 space-y-14 px-6 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow={isEn ? "Journey" : "Trajetória"}
          title={
            isEn ? (
              <>I learned the business first. Now I design the product.</>
            ) : (
              <>Primeiro aprendi o negócio. Hoje desenho o produto.</>
            )
          }
          description={
            isEn
              ? "Sitting next to buyers, cashiers and sales reps during ERP rollouts taught me that most struggles came from crowded screens, not missing features."
              : "Sentar ao lado de compradores, caixas e vendedores durante as implantações me mostrou que a maior parte das dificuldades vinha de telas lotadas, não da falta de recurso."
          }
          action={
            <Link
              href="/about"
              className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#3DDBB0] hover:text-[#6EE7C5]"
            >
              {isEn ? "Full story" : "História completa"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <ol className="relative space-y-0 lg:col-span-7">
            {experience.map((item, i) => (
              <li key={item.period + item.role} className="relative grid grid-cols-[auto_1fr] gap-5 pb-10 last:pb-0">
                <div className="flex flex-col items-center">
                  <span
                    className={`mt-1.5 h-3 w-3 rounded-full ring-4 ${
                      i === 0 ? "bg-[#0E8F73] ring-[#0F2A22]" : "bg-[#3A4A43] ring-[#0B100E]"
                    }`}
                  />
                  {i < experience.length - 1 && <span className="mt-2 w-px flex-1 bg-[#24302B]" />}
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium tabular-nums text-[#8C9C95]">
                    {item.period} · {item.company}
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-[#F2F5F3]">{item.role}</h3>
                  <p className="max-w-xl text-sm leading-relaxed text-[#BCC8C2]">{item.description}</p>
                  {item.impacts.length > 0 && i < 2 && (
                    <ul className="space-y-1 pt-1">
                      {item.impacts.slice(0, 2).map((impact) => (
                        <li key={impact} className="flex gap-2 text-sm text-[#F2F5F3]">
                          <span className="text-[#3DDBB0]">✓</span>
                          <span>{impact}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#121A17] p-7 ring-1 ring-[#24302B] sm:p-8">
              <h3 className="text-lg font-semibold tracking-tight text-[#F2F5F3]">
                {isEn ? "Toolkit" : "Caixa de ferramentas"}
              </h3>
              <div className="mt-6 space-y-6">
                {toolkit.map((group) => (
                  <div key={group.area} className="space-y-2.5">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#8C9C95]">{group.area}</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full bg-[#0B100E] px-3 py-1 text-sm text-[#F2F5F3] ring-1 ring-inset ring-[#1E2925]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link
                href="/resume"
                className="mt-8 inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#3DDBB0] hover:text-[#6EE7C5]"
              >
                {isEn ? "See full resume" : "Ver currículo completo"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
