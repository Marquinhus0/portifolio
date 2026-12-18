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
import CaseFooterNav from "./CaseFooterNav";
import CaseQuickRead from "./CaseQuickRead";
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
    <article className="min-h-screen bg-[#0B100E] text-[#F2F5F3] font-sans antialiased">
      {/* Top Bar */}
      <div className="border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-12 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#8C9C95]">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-[#BCC8C2] hover:text-[#3DDBB0] font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar para projetos</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-[#0F2A22] text-[#3DDBB0] border border-[#2BB894]/30 font-semibold rounded-sm">
              ESTUDO AUTORAL • PLAYER UX
            </span>
            <Link
              href={`/work/${prevCase.slug}`}
              className="hidden sm:inline-flex px-2 py-0.5 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] text-[#BCC8C2] rounded-sm"
            >
              ← [{prevCase.number}]
            </Link>
            <Link
              href={`/work/${nextCase.slug}`}
              className="hidden sm:inline-flex px-2 py-0.5 bg-[#0B100E] border border-[#24302B] hover:border-[#2BB894] text-[#BCC8C2] rounded-sm"
            >
              [{nextCase.number}] →
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Section Nav */}
      <nav
        aria-label="Seções do projeto"
        className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-[#24302B] py-2.5 px-6 sm:px-8 overflow-x-auto scrollbar-none"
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
              className="px-3 py-1.5 rounded-sm text-[#BCC8C2] hover:text-[#3DDBB0] hover:bg-[#0F2A22]/60 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 01. Abertura + Player Interativo em Destaque */}
      <section id="workspace" className="scroll-mt-28 py-12 border-b border-[#24302B]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0F2A22] border border-[#2BB894]/25 text-xs font-mono text-[#3DDBB0] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>04 • VÍDEO INTERATIVO &amp; ESTUDO</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F5F3] leading-[1.12]">
                FRAME: Player com Painel de Apoio e Notas Sincronizadas
              </h1>

              <p className="text-base text-[#BCC8C2] leading-relaxed">
                Plantas, busca na fala e anotações funcionam ao lado do vídeo, para estudar sem pausar a aula nem abrir outras abas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-mono shrink-0">
              <span className="px-3 py-1.5 bg-[#121A17] border border-[#24302B] rounded-sm text-[#F2F5F3]">
                Product Designer • UX/UI &amp; React
              </span>
              <span className="px-3 py-1.5 bg-[#121A17] border border-[#24302B] rounded-sm text-[#3DDBB0] font-semibold">
                Estudo Autoral (4 semanas)
              </span>
            </div>
          </div>

          {/* Player Funcional */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8C9C95]">
              <strong className="font-mono uppercase text-[#3DDBB0]">
                Simulador Interativo do Player FRAME
              </strong>
              <span>
                Teste as 3 aulas, clique nos pontos da barra, abra a planta ou salve notas com <code className="px-1 bg-[#121A17] border border-[#24302B]">B</code>.
              </span>
            </div>
            <FramePlayerShowcase />
          </div>

          <div className="p-3.5 rounded-sm bg-[#121A17] border border-[#24302B] border-l-4 border-l-[#2BB894] flex items-center gap-3 text-xs text-[#BCC8C2]">
            <ShieldCheck className="w-4 h-4 text-[#3DDBB0] shrink-0" />
            <p>
              <strong>Nota:</strong> Estudo autoral criado para demonstrar arquitetura de player, sincronia por minuto e prototipação em código.
            </p>
          </div>
        </div>
      </section>

      <CaseQuickRead slug="frame-interactive-video" />

      {/* 02. Problema vs. Solução */}
      <section id="problema" className="scroll-mt-28 py-14 border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider block">
              02. O Problema &amp; A Solução
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F2F5F3]">
              Por que players comuns atrapalham quem estuda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="p-6 bg-[#0B100E] border border-[#24302B] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#24302B] pb-2">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#3A2A0A] text-[#FCD34D] rounded-sm">
                  ANTES (PLAYERS COMUNS)
                </span>
                <Layers className="w-4 h-4 text-[#FCD34D]" />
              </div>
              <ul className="space-y-2 text-[#BCC8C2]">
                <li>• Links e PDFs escondidos abaixo do vídeo.</li>
                <li>• Barra de tempo lisa sem mostrar onde começa cada assunto.</li>
                <li>• Precisar pausar a fala toda hora para ler ou anotar.</li>
              </ul>
            </div>

            <div className="p-6 bg-[#121A17] border-2 border-[#2BB894] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#18211D] pb-2">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#0F2A22] text-[#3DDBB0] rounded-sm">
                  DEPOIS (FRAME)
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#3DDBB0]" />
              </div>
              <ul className="space-y-2 text-[#F2F5F3]">
                <li>• Painel ao lado do vídeo sincronizado ao segundo atual.</li>
                <li>• Pontos clicáveis na barra com prévia do tema.</li>
                <li>• Notas salvam o minuto sozinhas e baixam em `.md`.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Principais Decisões de Design */}
      <section id="decisoes" className="scroll-mt-28 py-14 border-b border-[#24302B]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider block">
              03. Principais Decisões de Design
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F2F5F3]">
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
                className="p-5 bg-[#121A17] border border-[#24302B] rounded-sm space-y-2.5"
              >
                <h3 className="text-sm font-semibold text-[#F2F5F3] border-b border-[#18211D] pb-2">
                  {dec.title}
                </h3>
                <p className="text-[#BCC8C2]">
                  <strong className="text-[#FCD34D] font-mono uppercase text-[10px] block">
                    Problema:
                  </strong>
                  {dec.problem}
                </p>
                <p className="text-[#F2F5F3] font-medium">
                  <strong className="text-[#3DDBB0] font-mono uppercase text-[10px] block">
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
      <section id="resultados" className="scroll-mt-28 py-14 border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider block">
              04. Como Medir &amp; Aprendizados
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F2F5F3]">
              Indicadores para validar em testes reais
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            <div className="p-5 bg-[#0B100E] border border-[#24302B] rounded-sm space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#3DDBB0] font-bold">
                01 • Foco Contínuo
              </span>
              <h3 className="text-sm font-semibold text-[#F2F5F3]">
                Consultas sem pausar
              </h3>
              <p className="text-[#BCC8C2]">
                Quantas vezes o aluno abre a planta ou a fala sem parar o vídeo.
              </p>
            </div>
            <div className="p-5 bg-[#0B100E] border border-[#24302B] rounded-sm space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#3DDBB0] font-bold">
                02 • Revisão
              </span>
              <h3 className="text-sm font-semibold text-[#F2F5F3]">
                Tempo até achar um trecho
              </h3>
              <p className="text-[#BCC8C2]">
                Segundos gastos usando marcadores e busca na fala versus barra comum.
              </p>
            </div>
            <div className="p-5 bg-[#0B100E] border border-[#24302B] rounded-sm space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#3DDBB0] font-bold">
                03 • Retenção
              </span>
              <h3 className="text-sm font-semibold text-[#F2F5F3]">
                Notas baixadas
              </h3>
              <p className="text-[#BCC8C2]">
                Aulas concluídas com anotações salvas e exportadas no final.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {caseStudy.learnings.map((learning, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#0F2A22]/45 border border-[#2BB894]/25 rounded-sm flex items-start gap-2.5 text-[#F2F5F3]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#3DDBB0] shrink-0 mt-0.5" />
                <span>{learning}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CaseFooterNav prevCase={prevCase} nextCase={nextCase} />
    </article>
  );
}
