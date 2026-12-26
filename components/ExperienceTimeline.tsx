"use client";

import { Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { CANONICAL_EXPERIENCE } from "@/data/careerProfile";
import { useLanguage } from "@/context/LanguageContext";

export default function ExperienceTimeline() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  return (
    <section id="experiencia" className="scroll-mt-20 border-b border-[#24302B] bg-[#121A17] py-20 md:py-28">
      <div className="mx-auto max-w-7xl space-y-12 px-6 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow={isEn ? "Experience" : "Experiência"}
          title={isEn ? "From ERP Business Analyst to Product Designer" : "De Analista de Negócios ERP a Product Designer"}
          description={
            isEn
              ? "Both ISBET (6 months) and the start at ALFA Software happened in 2020, so they are listed by year."
              : "O período no ISBET (6 meses) e o início na ALFA Software aconteceram em 2020, por isso estão registrados por ano."
          }
        />

        <ol className="space-y-6">
          {CANONICAL_EXPERIENCE[locale].map((item) => (
            <li
              key={`${item.company}-${item.period}`}
              className="grid grid-cols-1 gap-8 rounded-3xl bg-[#0B100E] p-6 ring-1 ring-[#24302B] sm:p-8 lg:grid-cols-12 lg:p-10"
            >
              <div className="space-y-4 lg:col-span-5">
                <p className="text-sm tabular-nums text-[#8C9C95]">{item.period}</p>
                <div className="space-y-1">
                  <h3 className="text-2xl font-semibold tracking-tight text-[#F2F5F3]">{item.role}</h3>
                  <p className="text-sm font-medium text-[#3DDBB0]">{item.company}</p>
                </div>
                <p className="text-base leading-relaxed text-[#BCC8C2]">{item.description}</p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {item.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-[#121A17] px-3 py-1 text-xs text-[#BCC8C2] ring-1 ring-inset ring-[#24302B]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#F2F5F3]">
                    {isEn ? "Responsibilities" : "Responsabilidades"}
                  </h4>
                  <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-[#BCC8C2] marker:text-[#3A4A43]">
                    {item.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3 border-t border-[#24302B] pt-5">
                  <h4 className="text-sm font-semibold text-[#F2F5F3]">{isEn ? "Deliveries" : "Entregas"}</h4>
                  <ul className="space-y-2 text-sm leading-relaxed text-[#F2F5F3]">
                    {item.impacts.map((imp) => (
                      <li key={imp} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3DDBB0]" aria-hidden />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
