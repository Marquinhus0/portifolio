"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FlaskConical,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeAboutSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const copy = isEn
    ? {
        eyebrow: "05 // About Me",
        title: "I learned how businesses run on the ground and brought that into Product Design.",
        paragraphs: [
          "Before designing screens, I spent three years implementing ERP software directly inside auto parts companies at ALFA Software. Sitting beside buyers, sales clerks, and billing teams across 15+ rollouts taught me how real people work under time pressure.",
          "That experience showed me what slows users down: too much information competing on the same screen. In 2023, I moved into Product Design at ALFA to organize workflows, simplify screens in Figma, and build a consistent Design System.",
          "I enjoy connecting different worlds: talking to customers, translating business rules, prototyping in code (React, TypeScript, Vue.js, HTML/CSS), and testing features with developers before launch.",
        ],
        cards: [
          {
            label: "Close to Real Users",
            text: "15+ ERP implementations alongside sales, purchasing, inventory, and finance teams.",
          },
          {
            label: "Bridge Between Teams",
            text: "I speak the language of business, design clear flows in Figma, and collaborate smoothly with developers and QA.",
          },
          {
            label: "Simple Where It Matters",
            text: "Turning heavy enterprise screens into calm, clear tools people use every day without friction.",
          },
        ],
        ctaAbout: "Read my full story",
        ctaLab: "Try the UX Decision Lab",
      }
    : {
        eyebrow: "05 // Sobre Mim",
        title: "Aprendi na prática como as empresas funcionam e levei isso para o Product Design.",
        paragraphs: [
          "Antes de desenhar interfaces, passei três anos implantando sistemas ERP dentro de empresas de autopeças pela ALFA Software. Acompanhar mais de 15 implantações ao lado de vendedores, compradores e equipes de faturamento me ensinou como as pessoas realmente trabalham no dia a dia.",
          "Foi ali que vi o que mais travava quem usava o sistema: excesso de informação competindo na mesma tela. Em 2023, migrei para Product Designer na própria ALFA para organizar fluxos, simplificar telas e padronizar componentes no Figma.",
          "Gosto de conectar pontas diferentes do produto: ouvir o cliente, entender a regra do negócio, prototipar em código quando necessário (React, TypeScript, Vue.js, HTML/CSS) e testar tudo junto com os desenvolvedores.",
        ],
        cards: [
          {
            label: "Vivência Real com Clientes",
            text: "Mais de 15 implantações acompanhadas de perto nas rotinas de vendas, compras, estoque e financeiro.",
          },
          {
            label: "Ponte entre Negócio e Código",
            text: "Facilidade para traduzir regras de negócio em telas claras no Figma e alinhar entregas com engenharia e QA.",
          },
          {
            label: "Foco em Clareza",
            text: "Gosto de pegar sistemas densos e deixá-los leves, diretos e fáceis de aprender para quem usa todo dia.",
          },
        ],
        ctaAbout: "Conhecer minha história completa",
        ctaLab: "Testar o UX Decision Lab",
      };

  return (
    <section
      id="sobre"
      className="scroll-mt-20 py-20 md:py-28 border-b border-[#D8E3DD] bg-[#F6F9F7]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-3 max-w-3xl">
          <span className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0A7B64]" />
            <span>{copy.eyebrow}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111A16] leading-tight">
            {copy.title}
          </h2>
        </div>

        {/* 12-Col Narrative + Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#D8E3DD] rounded-sm p-6 sm:p-8 lg:p-10 space-y-5 shadow-sm">
            {copy.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[#2B3933] leading-relaxed"
              >
                {p}
              </p>
            ))}

            <div className="pt-4 border-t border-[#ECF3EF] flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0A7B64] text-white text-xs font-mono font-semibold uppercase tracking-wider rounded-sm hover:bg-[#086350] transition-colors"
              >
                <Users className="w-3.5 h-3.5" />
                <span>{copy.ctaAbout}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/decision-lab"
                className="inline-flex items-center gap-2 px-4 py-3 bg-[#F6F9F7] text-[#111A16] border border-[#CBD8D1] hover:border-[#0A7B64] hover:text-[#0A7B64] text-xs font-mono font-medium uppercase tracking-wider rounded-sm transition-colors"
              >
                <FlaskConical className="w-3.5 h-3.5 text-[#0A7B64]" />
                <span>{copy.ctaLab}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Summary Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {copy.cards.map((card, i) => (
              <div
                key={card.label}
                className="p-6 bg-white border border-[#D8E3DD] rounded-sm space-y-2 shadow-sm"
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#0A7B64] font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>0{i + 1}</span>
                  </span>
                  <Compass className="w-3.5 h-3.5 text-[#51635B]" />
                </div>
                <h3 className="text-base font-semibold text-[#111A16]">
                  {card.label}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B3933] leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
