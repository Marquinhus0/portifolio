"use client";

import { Printer, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CANONICAL_EXPERIENCE, RESUME_SUMMARY } from "@/data/careerProfile";
import { skillsData } from "@/data/skills";
import { useLanguage } from "@/context/LanguageContext";
import { SKILLS_TRANSLATIONS } from "@/data/translations";

export default function ResumePageClient() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const expList = CANONICAL_EXPERIENCE[locale];
  const skillList = SKILLS_TRANSLATIONS[locale].itemsEn || skillsData;
  const summaryBio = RESUME_SUMMARY[locale];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-16 bg-[#F6F9F7] text-[#111A16] print:bg-white print:py-0 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 print:px-0 space-y-10 print:space-y-6">
        {/* Controls Bar (hidden on print) */}
        <div className="no-print flex items-center justify-between border-b border-[#D8E3DD] pb-6 text-xs font-mono text-[#51635B]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[#2B3933] hover:text-[#0A7B64] font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? "Back to portfolio" : "Voltar ao portfólio"}</span>
          </Link>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A7B64] text-white font-semibold hover:bg-[#086350] transition-colors uppercase tracking-wider rounded-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isEn ? "Print / Save PDF" : "Imprimir / Salvar PDF"}</span>
            </button>
          </div>
        </div>

        {/* Resume Sheet Content */}
        <div className="print-page border border-[#D8E3DD] bg-white rounded-sm shadow-sm print:bg-white print:border-0 p-8 sm:p-14 print:p-0 space-y-12 print:space-y-8">
          {/* Header */}
          <div className="border-b border-[#D8E3DD] print:border-neutral-300 pb-8 print:pb-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111A16] uppercase flex items-center">
                  Marcus Ritta
                  <span className="w-2 h-2 rounded-full bg-[#0A7B64] inline-block ml-2" />
                </h1>
                <p className="text-xs sm:text-sm font-mono text-[#0A7B64] font-semibold pt-1.5 uppercase tracking-wider">
                  Product Designer | Discovery &amp; Product Strategy | UX/UI | ERP &amp; SaaS B2B
                </p>
              </div>
              <div className="text-xs font-mono text-[#51635B] space-y-1 text-left sm:text-right">
                <p>{isEn ? "Brazil • Remote / Hybrid" : "Brasil • Remoto / Híbrido"}</p>
                <p className="text-[#111A16] font-medium">marcuszhrt@gmail.com</p>
                <p>linkedin.com/in/marcusritta</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#2B3933] leading-relaxed pt-2">
              {summaryBio}
            </p>
          </div>

          {/* Experience Section */}
          <div className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold border-b border-[#D8E3DD] pb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A7B64]" />
              <span>{isEn ? "Professional Experience" : "Experiência Profissional"}</span>
            </h2>

            <div className="space-y-8">
              {expList.map((exp, idx) => (
                <div key={idx} className="space-y-2.5 print:break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <span className="text-base font-semibold text-[#111A16] tracking-tight">
                        {exp.role}
                      </span>
                      <span className="text-[#51635B] font-mono text-xs mx-2">•</span>
                      <span className="text-xs font-mono font-semibold text-[#0A7B64]">
                        {exp.company}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-medium text-[#51635B] whitespace-nowrap shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-xs text-[#2B3933] leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="space-y-1.5 pt-1 text-xs text-[#2B3933]">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0A7B64] shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[10px] font-mono text-[#2B3933] bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div className="space-y-4 print:break-inside-avoid">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold border-b border-[#D8E3DD] pb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A7B64]" />
              <span>{isEn ? "Core Competencies" : "Competências & Repertório"}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              {skillList.map((cat) => (
                <div key={cat.category} className="space-y-1 p-3 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm">
                  <span className="text-[#111A16] font-semibold uppercase tracking-wider block">
                    {cat.category}
                  </span>
                  <p className="text-[#2B3933] leading-relaxed font-sans">
                    {cat.skills.join(" • ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Background */}
          <div className="space-y-5 print:break-inside-avoid">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold border-b border-[#D8E3DD] pb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A7B64]" />
              <span>
                {isEn ? "Education & Certifications" : "Formação Acadêmica & Certificações"}
              </span>
            </h2>
            <div className="space-y-4 text-xs font-mono">
              <div className="space-y-1">
                <div className="flex justify-between text-[#111A16]">
                  <span className="font-semibold">Informatize</span>
                  <span className="text-[#51635B]">2021</span>
                </div>
                <p className="text-[#2B3933] font-sans">
                  {isEn
                    ? "Technical Program, Information Technology / Software"
                    : "Curso Técnico, Tecnologia em Informática / Software"}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[#111A16]">
                  <span className="font-semibold">UI Pro</span>
                  <span className="text-[#51635B]">2022 - 2023</span>
                </div>
                <p className="text-[#2B3933] font-sans">
                  {isEn
                    ? "Technical Program, Interface & Digital Design"
                    : "Curso Técnico, Interface & Design"}
                </p>
              </div>

              <div className="pt-3 border-t border-[#ECF3EF] space-y-1">
                <span className="text-[#0A7B64] font-semibold uppercase text-[10px] tracking-widest block">
                  {isEn ? "Relevant Certifications:" : "Certificações Relevantes:"}
                </span>
                <p className="text-[#2B3933] font-sans leading-relaxed">
                  {isEn
                    ? "Accessibility with NVDA (HTML/CSS/JS) • UX Design Training • Laravel APIs • SEO & Optimization • Digital Marketing Strategy"
                    : "Acessibilidade com NVDA (HTML/CSS/JS) • Formação UX Design • APIs com Laravel • SEO & Otimização • Estratégias de Marketing Digital"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
