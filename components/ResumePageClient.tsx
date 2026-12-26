"use client";

import { ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { CANONICAL_EXPERIENCE, RESUME_SUMMARY } from "@/data/careerProfile";
import { SKILLS } from "@/data/skills";
import { useLanguage } from "@/context/LanguageContext";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-6 border-t border-[#24302B] pt-8 print:space-y-2 print:pt-3">
      <h2 className="text-xl font-semibold tracking-tight text-[#F2F5F3] print:text-base">{title}</h2>
      {children}
    </section>
  );
}

export default function ResumePageClient() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const education = [
    {
      school: "Informatize",
      period: "2021",
      course: isEn
        ? "Technical Program, Information Technology / Software"
        : "Curso Técnico, Tecnologia em Informática / Software",
    },
    {
      school: "UI Pro",
      period: "2022 – 2023",
      course: isEn ? "Technical Program, Interface and Design" : "Curso Técnico, Interface e Design",
    },
  ];
  const certifications = isEn
    ? ["Accessibility with NVDA (HTML/CSS/JS)", "UX Design training", "APIs with Laravel", "SEO and optimization", "Digital marketing strategy"]
    : ["Acessibilidade com NVDA (HTML/CSS/JS)", "Formação UX Design", "APIs com Laravel", "SEO e otimização", "Estratégias de marketing digital"];

  return (
    <div className="min-h-screen bg-[#0B100E] py-12 text-[#F2F5F3] md:py-16 print:min-h-0 print:bg-white print:py-0">
      <div className="mx-auto max-w-4xl space-y-6 px-6 sm:px-8 print:max-w-none print:px-0">
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 py-2 text-sm text-[#BCC8C2] transition-colors hover:text-[#3DDBB0]"
          >
            <ArrowLeft className="h-4 w-4" />
            {isEn ? "Back to portfolio" : "Voltar ao portfólio"}
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#0E8F73] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10A383]"
          >
            <Printer className="h-4 w-4" />
            {isEn ? "Print or save as PDF" : "Imprimir ou salvar PDF"}
          </button>
        </div>

        <article className="print-page space-y-10 rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B] sm:p-12 print:space-y-3 print:rounded-none print:p-0 print:ring-0">
          <header className="space-y-6 print:space-y-3">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end print:flex-row print:items-end">
              <div className="space-y-1">
                <h1 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl print:text-3xl">Marcus Ritta</h1>
                <p className="text-lg text-[#3DDBB0] print:text-sm">
                  {isEn ? "Product Designer · ERP and B2B SaaS" : "Product Designer · ERP e SaaS B2B"}
                </p>
              </div>
              <div className="space-y-1 text-sm text-[#BCC8C2] sm:text-right print:text-right print:text-xs print:leading-[1.4]">
                <p>{isEn ? "Brazil · Remote or hybrid" : "Brasil · Remoto ou híbrido"}</p>
                <p>
                  <a href="mailto:marcuszhrt@gmail.com" className="hover:text-[#3DDBB0]">marcuszhrt@gmail.com</a>
                </p>
                <p>
                  <a href="https://linkedin.com/in/marcusritta" className="hover:text-[#3DDBB0]">linkedin.com/in/marcusritta</a>
                </p>
              </div>
            </div>
            <p className="text-base leading-relaxed text-[#BCC8C2] print:text-xs print:leading-[1.4]">{RESUME_SUMMARY[locale]}</p>
          </header>

          <Block title={isEn ? "Professional experience" : "Experiência profissional"}>
            <div className="space-y-10 print:space-y-3">
              {CANONICAL_EXPERIENCE[locale].map((exp) => (
                <div key={exp.period} className="space-y-3 print:break-inside-avoid print:space-y-1">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline print:flex-row print:items-baseline">
                    <h3 className="text-lg font-semibold tracking-tight print:text-sm">
                      {exp.role}
                      <span className="font-normal text-[#3DDBB0]"> · {exp.company}</span>
                    </h3>
                    <p className="shrink-0 text-sm tabular-nums text-[#8C9C95] print:text-xs print:leading-[1.4]">{exp.period}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#BCC8C2] print:text-xs print:leading-[1.4]">{exp.description}</p>
                  <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[#BCC8C2] marker:text-[#3DDBB0] print:space-y-0.5 print:text-xs print:leading-[1.4]">
                    {exp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>

          <Block title={isEn ? "Skills" : "Competências"}>
            <dl className="space-y-4 text-sm leading-relaxed print:space-y-1 print:text-xs print:leading-[1.4]">
              {SKILLS[locale].map((area) => (
                <div key={area.category} className="grid grid-cols-1 gap-1 sm:grid-cols-[140px_1fr] print:grid-cols-[110px_1fr]">
                  <dt className="font-semibold text-[#F2F5F3]">{area.category}</dt>
                  <dd className="text-[#BCC8C2]">{area.skills.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block title={isEn ? "Education and certifications" : "Formação e certificações"}>
            <div className="space-y-4 text-sm leading-relaxed print:space-y-0.5 print:text-xs print:leading-[1.4]">
              {education.map((e) => (
                <div key={e.school} className="flex items-baseline justify-between gap-4">
                  <p className="text-[#BCC8C2]">
                    <span className="font-semibold text-[#F2F5F3]">{e.school}</span> · {e.course}
                  </p>
                  <p className="shrink-0 tabular-nums text-[#8C9C95]">{e.period}</p>
                </div>
              ))}
              <p className="text-[#BCC8C2]">
                <span className="font-semibold text-[#F2F5F3]">{isEn ? "Certifications" : "Certificações"}</span> ·{" "}
                {certifications.join(", ")}
              </p>
            </div>
          </Block>
        </article>
      </div>
    </div>
  );
}
