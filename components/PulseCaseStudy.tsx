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
import CaseFooterNav from "./CaseFooterNav";
import CaseQuickRead from "./CaseQuickRead";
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
              ESTUDO AUTORAL • MOBILE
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
              className="px-3 py-1.5 rounded-sm text-[#BCC8C2] hover:text-[#3DDBB0] hover:bg-[#0F2A22]/60 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 01. Visão Geral */}
      <section id="visao-geral" className="scroll-mt-28 py-14 border-b border-[#24302B]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0F2A22] border border-[#2BB894]/25 text-xs font-mono text-[#3DDBB0] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>05 • APP MOBILE &amp; COMUNIDADES</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F5F3] leading-[1.12]">
              PULSE: Rede Social Mobile Focada em Assuntos e Comunidades
            </h1>

            <p className="text-base sm:text-lg text-[#BCC8C2] leading-relaxed">
              Estudo autoral de aplicativo social que organiza conversas pelos temas que você gosta, tirando o foco da disputa por curtidas e entregando um feed útil já no primeiro acesso.
            </p>
          </div>

          {/* Compact Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="p-4 bg-[#121A17] border border-[#24302B] rounded-sm">
              <span className="font-mono uppercase text-[10px] text-[#8C9C95] block">Meu Papel</span>
              <strong className="text-[#F2F5F3] text-sm">Product Designer</strong>
              <span className="text-[#8C9C95] block text-[11px]">Arquitetura, UI &amp; Protótipo</span>
            </div>
            <div className="p-4 bg-[#121A17] border border-[#24302B] rounded-sm">
              <span className="font-mono uppercase text-[10px] text-[#8C9C95] block">Plataforma</span>
              <strong className="text-[#F2F5F3] text-sm">Mobile (iOS / Android)</strong>
              <span className="text-[#8C9C95] block text-[11px]">10 telas principais</span>
            </div>
            <div className="p-4 bg-[#121A17] border border-[#24302B] rounded-sm">
              <span className="font-mono uppercase text-[10px] text-[#8C9C95] block">Escopo</span>
              <strong className="text-[#F2F5F3] text-sm">4 semanas</strong>
              <span className="text-[#8C9C95] block text-[11px]">Fluxos, Design System e Código</span>
            </div>
            <div className="p-4 bg-[#121A17] border border-[#24302B] rounded-sm">
              <span className="font-mono uppercase text-[10px] text-[#8C9C95] block">Natureza</span>
              <strong className="text-[#3DDBB0] text-sm">Estudo Autoral</strong>
              <span className="text-[#8C9C95] block text-[11px]">Dados fictícios de demonstração</span>
            </div>
          </div>

          <div className="p-4 rounded-sm bg-[#121A17] border border-[#24302B] border-l-4 border-l-[#2BB894] flex items-center gap-3 text-xs text-[#BCC8C2]">
            <ShieldCheck className="w-4 h-4 text-[#3DDBB0] shrink-0" />
            <p>
              <strong>Transparência:</strong> Projeto autoral independente para demonstrar arquitetura mobile, organização de comunidades e estados de interface.
            </p>
          </div>
        </div>
      </section>

      <CaseQuickRead slug="pulse-social-network" />

      {/* 02. Problema vs. Proposta */}
      <section id="problema" className="scroll-mt-28 py-14 border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider block">
              02. O Problema &amp; A Proposta
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F2F5F3]">
              Menos barulho no feed, mais foco no assunto
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="p-6 bg-[#0B100E] border border-[#24302B] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#24302B] pb-2.5">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#3A2A0A] text-[#FCD34D] rounded-sm">
                  REDES SOCIAIS COMUNS
                </span>
                <Layers className="w-4 h-4 text-[#FCD34D]" />
              </div>
              <ul className="space-y-2.5 text-[#BCC8C2]">
                <li>• <strong>Primeiro acesso vazio:</strong> quem não segue dezenas de contas vê um feed genérico e desconexo.</li>
                <li>• <strong>Tudo misturado:</strong> piadas rápidas, anúncios e discussões técnicas disputam a mesma tela.</li>
                <li>• <strong>Disputa por curtidas:</strong> bons textos somem rápido se o autor ainda não for conhecido.</li>
              </ul>
            </div>

            <div className="p-6 bg-[#121A17] border-2 border-[#2BB894] rounded-sm space-y-3 shadow-2xs">
              <div className="flex items-center justify-between border-b border-[#18211D] pb-2.5">
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#0F2A22] text-[#3DDBB0] rounded-sm">
                  PROPOSTA DO PULSE
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#3DDBB0]" />
              </div>
              <ul className="space-y-2.5 text-[#F2F5F3]">
                <li>• <strong>Escolha de temas na entrada:</strong> marcar 3 assuntos já monta um feed útil no primeiro minuto.</li>
                <li>• <strong>Navegação separada por intenção:</strong> abas claras para alternar entre Comunidades, Debates e Enquetes.</li>
                <li>• <strong>Alcance pelo assunto:</strong> todo post é vinculado a uma comunidade, chegando direto a quem se interessa.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Simulador Interativo (10 Telas) */}
      <section id="workspace" className="scroll-mt-28 py-14 border-b border-[#24302B]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider block">
              03. Protótipo Mobile &amp; Telas
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F2F5F3]">
              Explore as 10 telas do aplicativo
            </h2>
          </div>

          <PulseMobileShowcase />
        </div>
      </section>

      {/* 04. Principais Decisões de Design */}
      <section id="decisoes" className="scroll-mt-28 py-14 border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider block">
              04. Principais Decisões de Design
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F2F5F3]">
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
                className="p-5 bg-[#0B100E] border border-[#24302B] rounded-sm flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-[#F2F5F3] border-b border-[#24302B] pb-2">
                    {dec.title}
                  </h3>
                  <p className="text-[#BCC8C2]">
                    <strong className="text-[#FCD34D] font-mono uppercase text-[10px] block">Problema:</strong>
                    {dec.problem}
                  </p>
                  <p className="text-[#F2F5F3] font-medium">
                    <strong className="text-[#3DDBB0] font-mono uppercase text-[10px] block">Escolha:</strong>
                    {dec.choice}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#24302B] text-[11px] font-mono text-[#3DDBB0]">
                  Objetivo: {dec.goal}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Fluxo Principal & Estados da Tela */}
      <section id="fluxo" className="scroll-mt-28 py-14 border-b border-[#24302B]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider block">
              05. Fluxo Principal &amp; Exceções
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F2F5F3]">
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
                className="bg-[#121A17] border border-[#24302B] rounded-sm p-3 space-y-2"
              >
                <div className="text-xs">
                  <strong className="font-mono text-[#3DDBB0] block">{screen.step}</strong>
                  <span className="text-[#BCC8C2] text-[11px]">{screen.label}</span>
                </div>
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-sm border border-[#24302B] bg-black">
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
      <section id="resultados" className="scroll-mt-28 py-14 border-b border-[#24302B] bg-[#121A17]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono text-[#3DDBB0] font-bold uppercase tracking-wider block">
              06. Validação &amp; Aprendizados
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F2F5F3]">
              Como Eu Mediria o Sucesso
            </h2>
            <p className="text-xs sm:text-sm text-[#8C9C95]">
              Como este é um estudo autoral, não inventei métricas falsas. Em um teste real, eu acompanharia três sinais simples:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
            <div className="p-5 bg-[#0B100E] border border-[#24302B] rounded-sm space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-[#3DDBB0] font-bold">Meta 01 • Primeiro Uso</span>
              <h3 className="text-sm font-semibold text-[#F2F5F3]">Ativação no Dia 1</h3>
              <p className="text-[#BCC8C2]">Quantas pessoas escolhem seus temas iniciais e leem ou salvam ao menos um post na primeira visita.</p>
            </div>
            <div className="p-5 bg-[#0B100E] border border-[#24302B] rounded-sm space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-[#3DDBB0] font-bold">Meta 02 • Hábito</span>
              <h3 className="text-sm font-semibold text-[#F2F5F3]">Retorno Espontâneo</h3>
              <p className="text-[#BCC8C2]">Usuários que voltam na semana seguinte sem depender de notificações apelativas.</p>
            </div>
            <div className="p-5 bg-[#0B100E] border border-[#24302B] rounded-sm space-y-1.5">
              <span className="font-mono text-[10px] uppercase text-[#3DDBB0] font-bold">Meta 03 • Conversa</span>
              <h3 className="text-sm font-semibold text-[#F2F5F3]">Qualidade de Troca</h3>
              <p className="text-[#BCC8C2]">Proporção de posts que recebem respostas úteis dentro das comunidades temáticas.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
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
