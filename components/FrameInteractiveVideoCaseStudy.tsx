"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CaseStudy } from "@/types";
import FramePlayerShowcase from "./FramePlayerShowcase";

interface FrameInteractiveVideoCaseStudyProps {
  caseStudy: CaseStudy;
  nextCase: CaseStudy;
  prevCase: CaseStudy;
}

export default function FrameInteractiveVideoCaseStudy({
  caseStudy,
  nextCase,
  prevCase,
}: FrameInteractiveVideoCaseStudyProps) {
  return (
    <article className="min-h-screen bg-[#F6F9F7] text-[#111A16] font-sans antialiased">
      {/* Top Bar */}
      <div className="border-b border-[#D8E3DD] bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-12 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#51635B]">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-[#2B3933] hover:text-[#0A7B64] font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar para projetos</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-[#E3F3EE] text-[#0A7B64] border border-[#0A7B64]/30 font-semibold rounded-sm">
              ESTUDO AUTORAL • PLAYER UX
            </span>
            <Link
              href={`/work/${prevCase.slug}`}
              className="hidden sm:inline-flex px-2 py-0.5 bg-[#F6F9F7] border border-[#D8E3DD] hover:border-[#0A7B64] text-[#2B3933] rounded-sm"
            >
              ← [{prevCase.number}]
            </Link>
            <Link
              href={`/work/${nextCase.slug}`}
              className="hidden sm:inline-flex px-2 py-0.5 bg-[#F6F9F7] border border-[#D8E3DD] hover:border-[#0A7B64] text-[#2B3933] rounded-sm"
            >
              [{nextCase.number}] →
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Section Nav */}
      <nav
        aria-label="Seções do projeto"
        className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-[#D8E3DD] py-2.5 px-6 sm:px-8 overflow-x-auto scrollbar-none"
      >
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono min-w-max">
          {[
            { href: "#workspace", label: "01. Player Interativo" },
            { href: "#problema", label: "02. Problema & Solução" },
            { href: "#decisoes", label: "03. Decisões de Design" },
            { href: "#resultados", label: "04. Como Medir" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-sm text-[#2B3933] hover:text-[#0A7B64] hover:bg-[#E3F3EE]/60 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 01. Abertura + Player Interativo em Destaque */}
      <section id="workspace" className="scroll-mt-28 py-12 border-b border-[#D8E3DD]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#E3F3EE] border border-[#0A7B64]/25 text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>04 • VÍDEO INTERATIVO &amp; ESTUDO</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#111A16] leading-[1.12]">
                FRAME: Player com Painel de Apoio e Notas Sincronizadas
              </h1>

              <p className="text-base text-[#2B3933] leading-relaxed">
                Plantas, busca na fala e anotações funcionam ao lado do vídeo, para estudar sem pausar a aula nem abrir outras abas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-mono shrink-0">
              <span className="px-3 py-1.5 bg-white border border-[#D8E3DD] rounded-sm text-[#111A16]">
                Product Designer • UX/UI &amp; React
              </span>
              <span className="px-3 py-1.5 bg-white border border-[#D8E3DD] rounded-sm text-[#0A7B64] font-semibold">
                Estudo Autoral (4 semanas)
              </span>
            </div>
          </div>

          {/* Player Funcional */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#51635B]">
              <strong className="font-mono uppercase text-[#0A7B64]">
                Simulador Interativo do Player FRAME
              </strong>
              <span>
                Teste as 3 aulas, clique nos pontos da barra, abra a planta ou salve notas com <code className="px-1 bg-white border border-[#D8E3DD]">B</code>.
              </span>
            </div>
            <FramePlayerShowcase />
          </div>

          <div className="p-3.5 rounded-sm bg-white border border-[#D8E3DD] border-l-4 border-l-[#0A7B64] flex items-center gap-3 text-xs text-[#2B3933]">
            <ShieldCheck className="w-4 h-4 text-[#0A7B64] shrink-0" />
            <p>
              <strong>Nota:</strong> Estudo autoral criado para demonstrar arquitetura de player, sincronia por minuto e prototipação em código.
            </p>
          </div>
        </div>
      </section>

      {/* 02. Problema vs. Solução */}
      <section id="problema" className="scroll-mt-28 py-14 border-b border-[#D8E3DD] bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-mono text-[#0A7B64] font-bold uppercase tracking-wider block">
              02. O Problema &amp; A Solução
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111A16]">
              Por que players comuns atrapalham quem estuda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="p-6 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#D8E3DD] pb-2">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#FEF3C7] text-[#92400E] rounded-sm">
                  ANTES (PLAYERS COMUNS)
                </span>
                <Layers className="w-4 h-4 text-[#92400E]" />
              </div>
              <ul className="space-y-2 text-[#2B3933]">
                <li>• Links e PDFs escondidos abaixo do vídeo.</li>
                <li>• Barra de tempo lisa sem mostrar onde começa cada assunto.</li>
                <li>• Precisar pausar a fala toda hora para ler ou anotar.</li>
              </ul>
            </div>

            <div className="p-6 bg-white border-2 border-[#0A7B64] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#ECF3EF] pb-2">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#E3F3EE] text-[#0A7B64] rounded-sm">
                  DEPOIS (FRAME)
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#0A7B64]" />
              </div>
              <ul className="space-y-2 text-[#111A16]">
                <li>• Painel ao lado do vídeo sincronizado ao segundo atual.</li>
                <li>• Pontos clicáveis na barra com prévia do tema.</li>
                <li>• Notas salvam o minuto sozinhas e baixam em `.md`.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Principais Decisões de Design */}
      <section id="decisoes" className="scroll-mt-28 py-14 border-b border-[#D8E3DD]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-mono text-[#0A7B64] font-bold uppercase tracking-wider block">
              03. Principais Decisões de Design
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111A16]">
              Escolhas que guiam a experiência
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            {[
              {
                title: "Painel de Apoio ao Lado do Vídeo",
                problem: "Popups sobre o vídeo tampam a imagem e forçam pausas.",
                choice: "Coluna lateral sincronizada mantém a aula limpa e o áudio rodando.",
              },
              {
                title: "Barra de Tempo com Marcadores",
                problem: "Achar um trecho específico em vídeos longos vira chute.",
                choice: "Marcadores na barra mostram o título do momento antes do clique.",
              },
              {
                title: "Notas com Minuto + Exportação .MD",
                problem: "Alternar entre player e bloco de notas quebra a concentração.",
                choice: "Anotações ficam salvas por aula e geram resumo pronto em 1 clique.",
              },
            ].map((dec) => (
              <div
                key={dec.title}
                className="p-5 bg-white border border-[#D8E3DD] rounded-sm space-y-2.5"
              >
                <h3 className="text-sm font-semibold text-[#111A16] border-b border-[#ECF3EF] pb-2">
                  {dec.title}
                </h3>
                <p className="text-[#2B3933]">
                  <strong className="text-[#92400E] font-mono uppercase text-[10px] block">
                    Problema:
                  </strong>
                  {dec.problem}
                </p>
                <p className="text-[#111A16] font-medium">
                  <strong className="text-[#0A7B64] font-mono uppercase text-[10px] block">
                    Solução:
                  </strong>
                  {dec.choice}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Como Medir & Aprendizados */}
      <section id="resultados" className="scroll-mt-28 py-14 border-b border-[#D8E3DD] bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-mono text-[#0A7B64] font-bold uppercase tracking-wider block">
              04. Como Medir &amp; Aprendizados
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111A16]">
              Indicadores para validar em testes reais
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            <div className="p-5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#0A7B64] font-bold">
                01 • Foco Contínuo
              </span>
              <h3 className="text-sm font-semibold text-[#111A16]">
                Consultas sem pausar
              </h3>
              <p className="text-[#2B3933]">
                Quantas vezes o aluno abre a planta ou a fala sem parar o vídeo.
              </p>
            </div>
            <div className="p-5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#0A7B64] font-bold">
                02 • Revisão
              </span>
              <h3 className="text-sm font-semibold text-[#111A16]">
                Tempo até achar um trecho
              </h3>
              <p className="text-[#2B3933]">
                Segundos gastos usando marcadores e busca na fala versus barra comum.
              </p>
            </div>
            <div className="p-5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#0A7B64] font-bold">
                03 • Retenção
              </span>
              <h3 className="text-sm font-semibold text-[#111A16]">
                Notas baixadas
              </h3>
              <p className="text-[#2B3933]">
                Aulas concluídas com anotações salvas e exportadas no final.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {caseStudy.learnings.map((learning, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#E3F3EE]/45 border border-[#0A7B64]/25 rounded-sm flex items-start gap-2.5 text-[#111A16]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0A7B64] shrink-0 mt-0.5" />
                <span>{learning}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Prev / Next */}
      <footer className="py-12 bg-[#F6F9F7]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-[#D8E3DD] p-6 rounded-sm text-xs font-mono">
          <Link
            href={`/work/${prevCase.slug}`}
            className="inline-flex items-center gap-2 text-[#2B3933] hover:text-[#0A7B64] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              Anterior: [{prevCase.number}] {prevCase.title.split(":")[0]}
            </span>
          </Link>

          <Link
            href="/work"
            className="text-[#51635B] hover:text-[#0A7B64] uppercase tracking-wider"
          >
            Todos os Projetos
          </Link>

          <Link
            href={`/work/${nextCase.slug}`}
            className="inline-flex items-center gap-2 text-[#111A16] font-semibold hover:text-[#0A7B64] transition-colors"
          >
            <span>
              Próximo: [{nextCase.number}] {nextCase.title.split(":")[0]}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
