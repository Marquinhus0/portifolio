"use client";

import { CheckCircle2, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function SkillsGrid() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const pillars = isEn
    ? [
        {
          category: "PRODUCT",
          subtitle: "Understanding the problem and choosing what to solve first",
          roleContext:
            "Aligning business goals and real user needs before opening Figma.",
          skills: [
            "Product Discovery",
            "Product Strategy",
            "Prioritization",
            "Problem Framing",
          ],
        },
        {
          category: "UX & RESEARCH",
          subtitle: "Listening to users and organizing clear paths",
          roleContext:
            "Finding where daily tasks get stuck in ERP and B2B workflows.",
          skills: [
            "User Research",
            "User Interviews",
            "Usability Testing",
            "User Flows",
            "Journey Mapping",
          ],
        },
        {
          category: "DESIGN",
          subtitle: "Clean interfaces, reusable components, and accessibility",
          roleContext:
            "Turning dense screens into organized, consistent layouts.",
          skills: [
            "Figma",
            "Wireframes",
            "Prototyping",
            "Design Systems",
            "UI Design",
            "Accessibility",
          ],
        },
        {
          category: "TECHNOLOGY",
          subtitle: "Code prototypes and smooth communication with developers",
          roleContext:
            "Technical base used to prototype real interactions and understand APIs.",
          skills: ["Vue.js", "React", "TypeScript", "HTML", "CSS", "APIs"],
        },
        {
          category: "QUALITY",
          subtitle: "Testing features and checking edge cases before launch",
          roleContext:
            "Making sure the final software works as planned in real life.",
          skills: [
            "QA",
            "Functional Testing",
            "Acceptance Criteria",
            "Edge Cases",
            "Regression Testing",
          ],
        },
      ]
    : [
        {
          category: "PRODUCT",
          subtitle: "Entender o problema certo e definir prioridades",
          roleContext:
            "Alinho objetivos do negócio e necessidades reais antes de desenhar qualquer tela.",
          skills: [
            "Product Discovery",
            "Product Strategy",
            "Prioritization",
            "Problem Framing",
          ],
        },
        {
          category: "UX & RESEARCH",
          subtitle: "Ouvir usuários e organizar caminhos simples",
          roleContext:
            "Descubro onde as pessoas travam no dia a dia e desenho fluxos mais diretos.",
          skills: [
            "User Research",
            "User Interviews",
            "Usability Testing",
            "User Flows",
            "Journey Mapping",
          ],
        },
        {
          category: "DESIGN",
          subtitle: "Interfaces limpas, componentes reutilizáveis e acessibilidade",
          roleContext:
            "Transformo telas cheias de informação em layouts claros e fáceis de usar.",
          skills: [
            "Figma",
            "Wireframes",
            "Prototyping",
            "Design Systems",
            "UI Design",
            "Accessibility",
          ],
        },
        {
          category: "TECHNOLOGY",
          subtitle: "Protótipos em código e conversa direta com desenvolvedores",
          roleContext:
            "Base técnica que uso para testar interações reais e entender integrações/APIs.",
          skills: ["Vue.js", "React", "TypeScript", "HTML", "CSS", "APIs"],
        },
        {
          category: "QUALITY",
          subtitle: "Testes práticos e cuidado com detalhes antes de lançar",
          roleContext:
            "Garanto que o que vai para o ar respeita as regras do negócio e funciona bem.",
          skills: [
            "QA",
            "Functional Testing",
            "Acceptance Criteria",
            "Edge Cases",
            "Regression Testing",
          ],
        },
      ];

  return (
    <section
      id="competencias"
      className="scroll-mt-20 py-20 md:py-28 border-b border-[#D8E3DD] bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8E3DD]">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0A7B64]" />
              <span>
                {isEn ? "04 // Core Skills" : "04 // Competências"}
              </span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111A16]">
              {isEn
                ? "Skills organized across 5 practical areas"
                : "Habilidades organizadas em 5 frentes práticas"}
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              {isEn
                ? "Tools are means to solve problems. Here is how I combine product thinking, UX, interface craft, code, and quality checks."
                : "Ferramentas servem para resolver problemas. Abaixo estão as áreas que conecto no meu dia a dia como Product Designer."}
            </p>
          </div>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {pillars.map((pillar, idx) => {
            const colSpan = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";
            return (
              <div
                key={pillar.category}
                className={`${colSpan} p-6 sm:p-7 rounded-sm border border-[#D8E3DD] bg-[#F6F9F7]/70 hover:bg-white hover:border-[#0A7B64] transition-all flex flex-col justify-between space-y-5 shadow-sm`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#D8E3DD] pb-3">
                    <h3 className="text-base sm:text-lg font-semibold text-[#111A16] tracking-tight font-mono">
                      {pillar.category}
                    </h3>
                    <span className="px-2 py-0.5 text-xs font-mono text-[#0A7B64] bg-[#E3F3EE] rounded-sm font-semibold">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-[#111A16] leading-snug">
                    {pillar.subtitle}
                  </p>
                  <p className="text-xs text-[#51635B] leading-relaxed">
                    {pillar.roleContext}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {pillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-mono font-medium text-[#111A16] bg-white border border-[#CBD8D1] rounded-sm inline-flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#0A7B64] shrink-0" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Positioning Note */}
        <div className="p-4 sm:p-5 rounded-sm bg-[#E3F3EE]/60 border border-[#0A7B64]/25 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-[#111A16] font-medium">
            <Layers className="w-4 h-4 text-[#0A7B64] shrink-0" />
            <span>
              {isEn
                ? "Main focus: Product Designer who understands business, Front-End, and QA."
                : "Foco principal: Product Designer com base sólida em negócios, Front-End e QA."}
            </span>
          </div>
          <span className="font-mono text-[#0A7B64] font-semibold uppercase tracking-wider">
            Product • UX • Design • Tech • QA
          </span>
        </div>
      </div>
    </section>
  );
}
