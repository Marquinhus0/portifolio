"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CaseStudy } from "@/types";
import PulseMobileShowcase from "./PulseMobileShowcase";

interface PulseCaseStudyProps {
  caseStudy: CaseStudy;
  nextCase: CaseStudy;
  prevCase: CaseStudy;
}

export default function PulseCaseStudy({
  caseStudy,
  nextCase,
  prevCase,
}: PulseCaseStudyProps) {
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
              ESTUDO AUTORAL • MOBILE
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
            { href: "#visao-geral", label: "01. Visão Geral" },
            { href: "#problema", label: "02. Problema vs. Proposta" },
            { href: "#workspace", label: "03. Simulador (10 Telas)" },
            { href: "#decisoes", label: "04. Decisões de Design" },
            { href: "#fluxo", label: "05. Fluxo & Estados" },
            { href: "#resultados", label: "06. Como Medir & Aprendizados" },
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

      {/* 01. Visão Geral */}
      <section id="visao-geral" className="scroll-mt-28 py-14 border-b border-[#D8E3DD]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#E3F3EE] border border-[#0A7B64]/25 text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>05 • APP MOBILE &amp; COMUNIDADES</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#111A16] leading-[1.12]">
              PULSE: Rede Social Mobile Focada em Assuntos e Comunidades
            </h1>

            <p className="text-base sm:text-lg text-[#2B3933] leading-relaxed">
              Estudo autoral de aplicativo social que organiza conversas pelos temas que você gosta, tirando o foco da disputa por curtidas e entregando um feed útil já no primeiro acesso.
            </p>
          </div>

          {/* Compact Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="p-4 bg-white border border-[#D8E3DD] rounded-sm">
              <span className="font-mono uppercase text-[10px] text-[#51635B] block">Meu Papel</span>
              <strong className="text-[#111A16] text-sm">Product Designer</strong>
              <span className="text-[#51635B] block text-[11px]">Arquitetura, UI &amp; Protótipo</span>
            </div>
            <div className="p-4 bg-white border border-[#D8E3DD] rounded-sm">
              <span className="font-mono uppercase text-[10px] text-[#51635B] block">Plataforma</span>
              <strong className="text-[#111A16] text-sm">Mobile (iOS / Android)</strong>
              <span className="text-[#51635B] block text-[11px]">10 telas principais</span>
            </div>
            <div className="p-4 bg-white border border-[#D8E3DD] rounded-sm">
              <span className="font-mono uppercase text-[10px] text-[#51635B] block">Escopo</span>
              <strong className="text-[#111A16] text-sm">4 semanas</strong>
              <span className="text-[#51635B] block text-[11px]">Fluxos, Design System e Código</span>
            </div>
            <div className="p-4 bg-white border border-[#D8E3DD] rounded-sm">
              <span className="font-mono uppercase text-[10px] text-[#51635B] block">Natureza</span>
              <strong className="text-[#0A7B64] text-sm">Estudo Autoral</strong>
              <span className="text-[#51635B] block text-[11px]">Dados fictícios de demonstração</span>
            </div>
          </div>

          <div className="p-4 rounded-sm bg-white border border-[#D8E3DD] border-l-4 border-l-[#0A7B64] flex items-center gap-3 text-xs text-[#2B3933]">
            <ShieldCheck className="w-4 h-4 text-[#0A7B64] shrink-0" />
            <p>
              <strong>Transparência:</strong> Projeto autoral independente para demonstrar arquitetura mobile, organização de comunidades e estados de interface.
            </p>
          </div>
        </div>
      </section>

      {/* 02. Problema vs. Proposta */}
      <section id="problema" className="scroll-mt-28 py-14 border-b border-[#D8E3DD] bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#0A7B64] font-bold uppercase tracking-wider block">
              02. O Problema &amp; A Proposta
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111A16]">
              Menos barulho no feed, mais foco no assunto
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="p-6 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#D8E3DD] pb-2.5">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#FEF3C7] text-[#92400E] rounded-sm">
                  REDES SOCIAIS COMUNS
                </span>
                <Layers className="w-4 h-4 text-[#92400E]" />
              </div>
              <ul className="space-y-2.5 text-[#2B3933]">
                <li>• <strong>Primeiro acesso vazio:</strong> quem não segue dezenas de contas vê um feed genérico e desconexo.</li>
                <li>• <strong>Tudo misturado:</strong> piadas rápidas, anúncios e discussões técnicas disputam a mesma tela.</li>
                <li>• <strong>Disputa por curtidas:</strong> bons textos somem rápido se o autor ainda não for conhecido.</li>
              </ul>
            </div>

            <div className="p-6 bg-white border-2 border-[#0A7B64] rounded-sm space-y-3 shadow-2xs">
              <div className="flex items-center justify-between border-b border-[#ECF3EF] pb-2.5">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#E3F3EE] text-[#0A7B64] rounded-sm">
                  PROPOSTA DO PULSE
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#0A7B64]" />
              </div>
              <ul className="space-y-2.5 text-[#111A16]">
                <li>• <strong>Escolha de temas na entrada:</strong> marcar 3 assuntos já monta um feed útil no primeiro minuto.</li>
                <li>• <strong>Navegação separada por intenção:</strong> abas claras para alternar entre Comunidades, Debates e Enquetes.</li>
                <li>• <strong>Alcance pelo assunto:</strong> todo post é vinculado a uma comunidade, chegando direto a quem se interessa.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Simulador Interativo (10 Telas) */}
      <section id="workspace" className="scroll-mt-28 py-14 border-b border-[#D8E3DD]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#0A7B64] font-bold uppercase tracking-wider block">
              03. Protótipo Mobile &amp; Telas
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111A16]">
              Explore as 10 telas do aplicativo
            </h2>
          </div>

          <PulseMobileShowcase />
        </div>
      </section>

      {/* 04. Principais Decisões de Design */}
      <section id="decisoes" className="scroll-mt-28 py-14 border-b border-[#D8E3DD] bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#0A7B64] font-bold uppercase tracking-wider block">
              04. Principais Decisões de Design
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111A16]">
              Escolhas práticas que guiaram as telas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            {[
              {
                title: "Decisão 01: Navegação Separada por Assuntos e Comunidades",
                problem: "Um feed único mistura entretenimento rápido com conversas técnicas.",
                choice: "Criei filtros diretos no topo para o usuário escolher o que quer ler na hora.",
                goal: "Facilitar a descoberta de temas logo no primeiro acesso.",
              },
              {
                title: "Decisão 02: Escolher a Comunidade Antes de Publicar",
                problem: "Posts soltos sem tema se perdem e não encontram leitores interessados.",
                choice: "Na tela de Novo Post, o autor seleciona a comunidade e o assunto antes de enviar.",
                goal: "Entregar boas ideias para o grupo certo, mesmo sem muitos seguidores.",
              },
              {
                title: "Decisão 03: Destaque para Respostas em vez de Likes",
                problem: "Contadores grandes de curtidas incentivam frases de efeito e discussões rasas.",
                choice: "Priorizei tipografia confortável, respostas encadeadas e botão de salvar na biblioteca.",
                goal: "Incentivar leitura tranquila e trocas mais úteis.",
              },
            ].map((dec) => (
              <div
                key={dec.title}
                className="p-5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-[#111A16] border-b border-[#D8E3DD] pb-2">
                    {dec.title}
                  </h3>
                  <p className="text-[#2B3933]">
                    <strong className="text-[#92400E] font-mono uppercase text-[10px] block">Problema:</strong>
                    {dec.problem}
                  </p>
                  <p className="text-[#111A16] font-medium">
                    <strong className="text-[#0A7B64] font-mono uppercase text-[10px] block">Escolha:</strong>
                    {dec.choice}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#D8E3DD] text-[11px] font-mono text-[#0A7B64]">
                  Objetivo: {dec.goal}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Fluxo Principal & Estados da Tela */}
      <section id="fluxo" className="scroll-mt-28 py-14 border-b border-[#D8E3DD]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#0A7B64] font-bold uppercase tracking-wider block">
              05. Fluxo Principal &amp; Exceções
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111A16]">
              Do primeiro acesso ao cuidado com estados vazios
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                step: "01. Entrada",
                label: "Escolha rápida de 3 temas",
                src: "/projects/pulse/pulse_onboarding_experience.png",
              },
              {
                step: "02. Leitura",
                label: "Feed filtrado por assunto",
                src: "/projects/pulse/pulse_home_feed.png",
              },
              {
                step: "03. Grupo",
                label: "Comunidade com regras claras",
                src: "/projects/pulse/pulse_community_page.png",
              },
              {
                step: "04. Exceções",
                label: "Estados vazios e sem conexão",
                src: "/projects/pulse/pulse_empty_error_states.png",
              },
            ].map((screen) => (
              <div
                key={screen.step}
                className="bg-white border border-[#D8E3DD] rounded-sm p-3 space-y-2"
              >
                <div className="text-xs">
                  <strong className="font-mono text-[#0A7B64] block">{screen.step}</strong>
                  <span className="text-[#2B3933] text-[11px]">{screen.label}</span>
                </div>
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-sm border border-[#D8E3DD] bg-black">
                  <Image
                    src={screen.src}
                    alt={screen.label}
                    fill
                    sizes="(max-width: 768px) 50vw, 260px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. Como Eu Mediria o Sucesso & Aprendizados */}
      <section id="resultados" className="scroll-mt-28 py-14 border-b border-[#D8E3DD] bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#0A7B64] font-bold uppercase tracking-wider block">
              06. Validação &amp; Aprendizados
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111A16]">
              Como Eu Mediria o Sucesso
            </h2>
            <p className="text-xs sm:text-sm text-[#51635B]">
              Como este é um estudo autoral, não inventei métricas falsas. Em um teste real, eu acompanharia três sinais simples:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            <div className="p-5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-[#0A7B64] font-bold">Meta 01 • Primeiro Uso</span>
              <h3 className="text-sm font-semibold text-[#111A16]">Ativação no Dia 1</h3>
              <p className="text-[#2B3933]">Quantas pessoas escolhem seus temas iniciais e leem ou salvam ao menos um post na primeira visita.</p>
            </div>
            <div className="p-5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-[#0A7B64] font-bold">Meta 02 • Hábito</span>
              <h3 className="text-sm font-semibold text-[#111A16]">Retorno Espontâneo</h3>
              <p className="text-[#2B3933]">Usuários que voltam na semana seguinte sem depender de notificações apelativas.</p>
            </div>
            <div className="p-5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-[#0A7B64] font-bold">Meta 03 • Conversa</span>
              <h3 className="text-sm font-semibold text-[#111A16]">Qualidade de Troca</h3>
              <p className="text-[#2B3933]">Proporção de posts que recebem respostas úteis dentro das comunidades temáticas.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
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
            <span>Anterior: [{prevCase.number}] {prevCase.title.split(":")[0]}</span>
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
            <span>Próximo: [{nextCase.number}] {nextCase.title.split(":")[0]}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
