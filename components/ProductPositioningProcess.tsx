"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  FileCheck2,
  FlaskConical,
  GitBranch,
  Layers,
  LayoutTemplate,
  Search,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ProductPositioningProcess() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const stages = isEn
    ? [
        {
          num: "01",
          title: "Discovery",
          phase: "Understand",
          icon: Compass,
          desc: "Talk with clients, support, and business teams to understand daily routines and rules.",
          deliverable: "Process Map & Opportunities",
        },
        {
          num: "02",
          title: "Problem Framing",
          phase: "Understand",
          icon: GitBranch,
          desc: "Define what matters most to solve first, respecting business and technical limits.",
          deliverable: "Clear Priorities & Hypotheses",
        },
        {
          num: "03",
          title: "Research",
          phase: "Structure",
          icon: Users,
          desc: "Observe users in action, run interviews, and organize real customer feedback.",
          deliverable: "Practical User Insights",
        },
        {
          num: "04",
          title: "Information Architecture",
          phase: "Structure",
          icon: Layers,
          desc: "Organize screen flows and group information so the most important data stands out first.",
          deliverable: "Simple User Flows",
        },
        {
          num: "05",
          title: "UX/UI Design",
          phase: "Design",
          icon: LayoutTemplate,
          desc: "Create wireframes, clean interfaces, and reusable Design System components in Figma.",
          deliverable: "Screens, Components & States",
        },
        {
          num: "06",
          title: "Prototyping",
          phase: "Design",
          icon: Code2,
          desc: "Build clickable Figma flows and code prototypes (React, TypeScript, Vue.js) to test ideas.",
          deliverable: "Interactive Prototypes",
        },
        {
          num: "07",
          title: "Validation",
          phase: "Deliver",
          icon: Search,
          desc: "Review solutions with users, PMs, and developers to catch edge cases early.",
          deliverable: "Validated Solution",
        },
        {
          num: "08",
          title: "Delivery & QA",
          phase: "Deliver",
          icon: FileCheck2,
          desc: "Write acceptance criteria, test the built feature (QA), and follow the rollout.",
          deliverable: "Quality Check & Launch",
        },
      ]
    : [
        {
          num: "01",
          title: "Discovery",
          phase: "Entendimento",
          icon: Compass,
          desc: "Converso com clientes, suporte e negócio para entender a rotina e as regras do sistema.",
          deliverable: "Mapa da rotina e oportunidades",
        },
        {
          num: "02",
          title: "Problem Framing",
          phase: "Entendimento",
          icon: GitBranch,
          desc: "Separo o que é mais urgente resolver, alinhando objetivos e limites técnicos.",
          deliverable: "Prioridades claras",
        },
        {
          num: "03",
          title: "Research",
          phase: "Estrutura",
          icon: Users,
          desc: "Observo o uso real na prática, escuto usuários e organizo os feedbacks recebidos.",
          deliverable: "Aprendizados práticos",
        },
        {
          num: "04",
          title: "Information Architecture",
          phase: "Estrutura",
          icon: Layers,
          desc: "Organizo o caminho do usuário e destaco primeiro o que importa na tela.",
          deliverable: "Fluxos simples e diretos",
        },
        {
          num: "05",
          title: "UX/UI Design",
          phase: "Design",
          icon: LayoutTemplate,
          desc: "Desenho rascunhos, telas finais e componentes padronizados no Figma.",
          deliverable: "Interfaces, Design System e estados",
        },
        {
          num: "06",
          title: "Prototyping",
          phase: "Design",
          icon: Code2,
          desc: "Crio protótipos navegáveis no Figma ou em código (React, TypeScript, Vue.js).",
          deliverable: "Protótipos para testar de verdade",
        },
        {
          num: "07",
          title: "Validation",
          phase: "Entrega",
          icon: Search,
          desc: "Valido a solução com clientes, produto e engenharia para ajustar detalhes cedo.",
          deliverable: "Fluxo revisado e viável",
        },
        {
          num: "08",
          title: "Delivery & QA",
          phase: "Entrega",
          icon: FileCheck2,
          desc: "Escrevo critérios de aceite, testo a entrega (QA) e acompanho a entrada no ar.",
          deliverable: "Entrega testada em produção",
        },
      ];

  const macroLoop = isEn
    ? [
        {
          step: "Step 01",
          name: "Understand the Problem",
          items: "01 Discovery → 02 Problem Framing",
          outcome: "Clear business rules and real user needs",
        },
        {
          step: "Step 02",
          name: "Organize the Path",
          items: "03 Research → 04 Information Architecture",
          outcome: "Direct flows without visual clutter",
        },
        {
          step: "Step 03",
          name: "Design & Prototype",
          items: "05 UX/UI Design → 06 Prototyping",
          outcome: "Consistent Figma components and live prototypes",
        },
        {
          step: "Step 04",
          name: "Test & Ship",
          items: "07 Validation → 08 Delivery & QA",
          outcome: "Quality assurance alongside developers",
        },
      ]
    : [
        {
          step: "Etapa 01",
          name: "Entender o Problema",
          items: "01 Discovery → 02 Problem Framing",
          outcome: "Regras claras e foco na dor certa",
        },
        {
          step: "Etapa 02",
          name: "Organizar o Caminho",
          items: "03 Research → 04 Information Architecture",
          outcome: "Fluxos simples e sem poluição visual",
        },
        {
          step: "Etapa 03",
          name: "Desenhar & Prototipar",
          items: "05 UX/UI Design → 06 Prototyping",
          outcome: "Design System no Figma e protótipos vivos",
        },
        {
          step: "Etapa 04",
          name: "Validar & Entregar",
          items: "07 Validation → 08 Delivery & QA",
          outcome: "Testes de qualidade junto aos devs",
        },
      ];

  return (
    <section
      id="posicionamento"
      className="scroll-mt-20 py-20 md:py-28 border-b border-[#D8E3DD] bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8E3DD]">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0A7B64]" />
              <span>
                {isEn ? "02 // How I Work" : "02 // Como Eu Trabalho"}
              </span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111A16]">
              {isEn
                ? "From understanding the problem to testing in production"
                : "Do entendimento do problema até a entrega funcionando"}
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              {isEn
                ? "My work goes beyond drawing screens: I connect business rules, user research, Figma design, and quality checks with developers."
                : "Meu trabalho vai além de desenhar telas: participo desde a conversa sobre regras de negócio até o teste final junto com a engenharia."}
            </p>
          </div>

          <Link
            href="/decision-lab"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-sm bg-[#E3F3EE] border border-[#0A7B64]/30 text-xs font-mono font-semibold text-[#0A7B64] hover:bg-[#0A7B64] hover:text-white transition-colors shrink-0"
          >
            <FlaskConical className="w-4 h-4" />
            <span>
              {isEn
                ? "Try the UX Decision Lab"
                : "Praticar no UX Decision Lab"}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Visual Summary of the 4 Blocks */}
        <div className="p-6 sm:p-8 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#51635B]">
            <span className="uppercase tracking-wider font-semibold text-[#0A7B64]">
              {isEn ? "Overview of My Process" : "Visão Geral do Meu Processo"}
            </span>
            <span>
              {isEn
                ? "Business ↔ UX/UI ↔ Development ↔ QA"
                : "Negócio ↔ UX/UI ↔ Desenvolvimento ↔ QA"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {macroLoop.map((block, i) => (
              <div
                key={block.step}
                className="relative p-4 bg-white border border-[#D8E3DD] rounded-sm space-y-2 shadow-sm"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="px-2 py-0.5 bg-[#E3F3EE] text-[#0A7B64] font-semibold rounded-sm">
                    {block.step}
                  </span>
                  {i < 3 && (
                    <ArrowRight className="hidden md:block w-4 h-4 text-[#0A7B64]" />
                  )}
                </div>
                <h3 className="text-sm font-semibold text-[#111A16]">
                  {block.name}
                </h3>
                <p className="text-xs font-mono text-[#0A7B64]">{block.items}</p>
                <p className="text-xs text-[#51635B] pt-1 border-t border-[#ECF3EF]">
                  {block.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 01 to 08 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stages.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="p-6 rounded-sm border border-[#D8E3DD] bg-[#F6F9F7]/60 hover:bg-white hover:border-[#0A7B64] transition-all flex flex-col justify-between space-y-5 shadow-[0_2px_10px_rgb(17,26,22,0.02)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#D8E3DD] pb-3">
                    <span className="text-xs font-mono font-bold text-[#0A7B64]">
                      {st.num}. {st.title}
                    </span>
                    <Icon className="w-4 h-4 text-[#0A7B64]" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#51635B] block">
                    {st.phase}
                  </span>
                  <p className="text-xs text-[#2B3933] leading-relaxed">
                    {st.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D8E3DD]/80">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#51635B] block">
                    {isEn ? "Result:" : "O que gera:"}
                  </span>
                  <p className="text-xs font-medium text-[#111A16] pt-0.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A7B64] shrink-0" />
                    <span>{st.deliverable}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
