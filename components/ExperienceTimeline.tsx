"use client";

import { ArrowRight, Briefcase, CheckCircle2, Layers } from "lucide-react";
import { experienceData } from "@/data/experience";
import { useLanguage } from "@/context/LanguageContext";
import { EXPERIENCE_TRANSLATIONS } from "@/data/translations";

export default function ExperienceTimeline() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const t = EXPERIENCE_TRANSLATIONS[locale];
  const items = t.itemsEn || experienceData;

  return (
    <section
      id="experiencia"
      className="scroll-mt-20 py-20 md:py-28 border-b border-[#D8E3DD] bg-[#F6F9F7]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8E3DD]">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0A7B64]" />
              <span>
                {isEn
                  ? "03 // Professional Experience"
                  : "03 // Experiência Profissional"}
              </span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111A16]">
              {isEn
                ? "From ERP Business Analyst to Product Designer"
                : "De Analista de Negócios ERP a Product Designer"}
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              {isEn
                ? "My path at ALFA Software combines hands-on experience from 15+ ERP implementations with daily Product Design work."
                : "Minha trajetória na ALFA Software junta a vivência em mais de 15 implantações de ERP com o trabalho diário de Product Design."}
            </p>
          </div>
        </div>

        {/* Career Evolution Banner */}
        <div className="p-6 sm:p-8 rounded-sm bg-white border border-[#D8E3DD] shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-wider">
            <span className="inline-flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>
                {isEn
                  ? "Growth at ALFA Software (2020 - Present)"
                  : "Evolução na ALFA Software (2020 - Atual)"}
              </span>
            </span>
            <span className="text-[#51635B]">
              {isEn
                ? "15+ ERP Implementations • Auto Parts"
                : "15+ Implantações de ERP • Autopeças"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            <div className="md:col-span-5 p-5 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-2">
              <span className="text-xs font-mono font-bold text-[#51635B] uppercase tracking-wider block">
                2020 - 2023 • ALFA Software
              </span>
              <h3 className="text-lg font-semibold text-[#111A16]">
                {isEn ? "ERP Business Analyst" : "Analista de Negócios ERP"}
              </h3>
              <p className="text-xs text-[#2B3933] leading-relaxed">
                {isEn
                  ? "Participated in 15+ ERP implementations (Purchasing, Sales, Inventory, Finance), trained clients, created visual guides, and built the company's official customer feedback model."
                  : "Participei de mais de 15 implantações de ERP (Compras, Vendas, Estoque e Financeiro), treinei equipes de clientes e criei o modelo oficial de feedbacks da empresa."}
              </p>
            </div>

            <div className="md:col-span-1 flex justify-center">
              <div className="w-10 h-10 rounded-full bg-[#E3F3EE] border border-[#0A7B64]/30 flex items-center justify-center text-[#0A7B64]">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>

            <div className="md:col-span-5 p-5 rounded-sm bg-[#E3F3EE]/60 border-2 border-[#0A7B64] space-y-2">
              <span className="text-xs font-mono font-bold text-[#0A7B64] uppercase tracking-wider block">
                {isEn ? "2023 - Present • ALFA Software" : "2023 - Atual • ALFA Software"}
              </span>
              <h3 className="text-lg font-semibold text-[#111A16]">
                Product Designer
              </h3>
              <p className="text-xs text-[#111A16] leading-relaxed">
                {isEn
                  ? "Now applying that business foundation to lead user research, simplify flows, design interfaces and Figma components, and validate features (QA) with developers."
                  : "Hoje aplico esse conhecimento do negócio para ouvir usuários, simplificar fluxos, desenhar interfaces e componentes no Figma e testar entregas (QA) com os desenvolvedores."}
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Items */}
        <div className="divide-y divide-[#D8E3DD] bg-white border border-[#D8E3DD] rounded-sm px-6 sm:px-8 shadow-sm">
          {items.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Period & Domain */}
              <div className="lg:col-span-3 space-y-1.5">
                <span className="inline-block px-2.5 py-1 text-xs font-mono font-semibold text-[#0A7B64] bg-[#E3F3EE] rounded-sm uppercase tracking-wider">
                  {item.period}
                </span>
                <span className="text-xs font-mono text-[#51635B] block pt-1">
                  {item.domain}
                </span>
              </div>

              {/* Role & Company */}
              <div className="lg:col-span-4 space-y-2">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#111A16] tracking-tight">
                  {item.role}
                </h3>
                <p className="text-sm font-mono font-medium text-[#0A7B64]">
                  {item.company}
                </p>
                <p className="text-xs sm:text-sm text-[#2B3933] leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>

              {/* Responsibilities & Results */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#51635B] font-semibold block">
                    {t.respLabel}
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#2B3933] leading-relaxed">
                    {item.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#0A7B64] font-bold select-none">—</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-[#ECF3EF]">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#0A7B64] font-semibold block">
                    {t.impactLabel}
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#111A16]">
                    {item.impacts.map((imp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0A7B64] shrink-0 mt-0.5" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 text-[11px] font-mono text-[#2B3933] bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simple Date Note */}
        <div className="p-4 rounded-sm bg-white border border-[#D8E3DD] text-xs font-mono text-[#51635B] flex items-center gap-2.5">
          <Layers className="w-4 h-4 text-[#0A7B64] shrink-0" />
          <span>
            {isEn
              ? "Note on 2020 dates: Both ISBET (6 months) and the start at ALFA Software occurred in 2020 and are listed by year."
              : "Observação sobre 2020: tanto o período no ISBET (6 meses) quanto o início na ALFA Software aconteceram em 2020 e estão registrados por ano."}
          </span>
        </div>
      </div>
    </section>
  );
}
