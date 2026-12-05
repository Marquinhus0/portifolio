"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CaseStudy } from "@/types";
import FlowCrmShowcase from "./FlowCrmShowcase";

interface FlowInternalCrmCaseStudyProps {
  caseStudy: CaseStudy;
  nextCase: CaseStudy;
  prevCase: CaseStudy;
}

export default function FlowInternalCrmCaseStudy({
  nextCase,
  prevCase,
}: FlowInternalCrmCaseStudyProps) {
  const [activeNav, setActiveNav] = useState("overview");

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -124;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const navItems = [
    { id: "overview", label: "01. Visão Geral" },
    { id: "problema", label: "02. O Problema" },
    { id: "conceito", label: "03. Etapas do Funil" },
    { id: "workspace", label: "04. Protótipo Interativo" },
    { id: "personas", label: "05. Quem Usa" },
    { id: "arquitetura", label: "06. Estrutura de Telas" },
    { id: "designsystem", label: "07. Cores & Visual" },
    { id: "metricas", label: "08. Metas de Sucesso" },
    { id: "aprendizados", label: "09. Aprendizados" },
  ];

  return (
    <div className="bg-[#080808] text-white min-h-screen selection:bg-[#1683E8] selection:text-white font-sans antialiased">
      {/* TOP HEADER BREADCRUMB */}
      <div className="border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-12 flex items-center justify-between text-xs font-mono">
          <Link
            href="/work"
            className="inline-flex items-center space-x-2 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar para todos os projetos</span>
          </Link>
          <div className="flex items-center space-x-3 text-neutral-500">
            <span className="hidden sm:inline">MARCUS RITTA // PORTFÓLIO</span>
            <span>•</span>
            <span className="text-[#1683E8] font-semibold">FLOW CRM // FUNIL B2B</span>
          </div>
        </div>
      </div>

      {/* STICKY SUBNAV BAR */}
      <nav className="sticky top-16 z-30 bg-[#080808]/95 backdrop-blur-md border-b border-neutral-800 py-2.5 px-4 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center space-x-1 sm:space-x-2 text-xs font-mono min-w-max">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-3 py-1.5 rounded-sm transition-all ${
                activeNav === item.id
                  ? "bg-[#1683E8] text-white font-bold shadow-md shadow-[#1683E8]/20"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* 01. VISÃO GERAL */}
      <section id="overview" className="pt-16 pb-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2.5 py-1 text-xs font-mono font-bold tracking-widest uppercase bg-[#1683E8]/20 border border-[#1683E8]/40 text-[#1683E8] rounded-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#1683E8] animate-pulse" />
                ESTUDO AUTORAL DE PRODUTO
              </span>
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                CRM B2B // FUNIL DE VENDAS &amp; ROTINA COMERCIAL
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
                  FLOW CRM
                </h1>
                <span className="px-3 py-1 bg-[#1683E8] text-white font-mono font-black text-xs sm:text-sm rounded shadow-lg shadow-[#1683E8]/20">
                  VENDAS B2B
                </span>
              </div>
              <p className="text-lg sm:text-2xl font-mono text-[#1683E8] font-medium">
                Espaço de trabalho comercial para distribuidoras, indústrias e vendas entre empresas.
              </p>
              <p className="text-sm font-mono text-neutral-400">
                Organizando contatos, propostas e retornos diários para nenhuma venda esfriar por esquecimento.
              </p>
            </div>

            <div className="p-6 border-l-4 border-[#1683E8] bg-neutral-900/70 border-y border-r border-neutral-800 rounded-r-sm space-y-3 shadow-2xl">
              <blockquote className="text-xl sm:text-2xl text-white font-light leading-relaxed">
                &ldquo;Um CRM não deve parecer um formulário chato de cobrança. O vendedor precisa abrir a tela pela manhã e bater o olho em quem atender primeiro, qual é o próximo passo e quanto está em jogo.&rdquo;
              </blockquote>
              <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                Pensado para times que vendem pelo telefone e WhatsApp, o Flow CRM junta rapidez para o vendedor registrar conversas com visão clara para o gestor acompanhar metas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-neutral-800 text-xs font-mono">
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-1">
              <span className="text-neutral-500 block uppercase tracking-wider font-semibold">PAPEL</span>
              <p className="text-white font-semibold text-sm">Product Designer &amp; Front-End</p>
              <span className="text-[11px] text-neutral-400">Marcus Ritta</span>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-1">
              <span className="text-neutral-500 block uppercase tracking-wider font-semibold">TIPO</span>
              <p className="text-[#1683E8] font-semibold text-sm">Estudo Autoral B2B</p>
              <span className="text-[11px] text-neutral-400">Fluxos, UI &amp; Código</span>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-1">
              <span className="text-neutral-500 block uppercase tracking-wider font-semibold">FOCO</span>
              <p className="text-white font-semibold text-sm">Vendas Consultivas</p>
              <span className="text-[11px] text-neutral-400">Distribuição &amp; Serviços</span>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-1">
              <span className="text-neutral-500 block uppercase tracking-wider font-semibold">VISUAL</span>
              <p className="text-[#1683E8] font-semibold text-sm">Neutro + Azul Ação</p>
              <span className="text-[11px] text-neutral-400">Leve para Uso Diário</span>
            </div>
          </div>
        </div>
      </section>

      {/* 02. O PROBLEMA */}
      <section id="problema" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#1683E8] uppercase tracking-widest font-semibold block">
              02. O PROBLEMA NO DIA A DIA COMERCIAL
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Quando WhatsApp, telefone e planilha não conversam
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Em vendas entre empresas, quem responde rápido e acompanha de perto leva o pedido. Mas quando a equipe anota tudo em planilhas soltas ou CRMs complicados demais, três problemas aparecem toda semana:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-neutral-900/60 border border-neutral-800 rounded-sm space-y-3 hover:border-[#1683E8]/50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 font-mono font-bold">
                01
              </div>
              <h3 className="text-lg font-bold text-white">Contatos sem próximo passo</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Clientes chegam pelo site, indicação ou WhatsApp, mas ficam soltos. O vendedor começa o dia sem saber quem precisa de retorno primeiro.
              </p>
            </div>

            <div className="p-6 bg-neutral-900/60 border border-neutral-800 rounded-sm space-y-3 hover:border-[#1683E8]/50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-mono font-bold">
                02
              </div>
              <h3 className="text-lg font-bold text-white">Propostas esquecidas no meio do caminho</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Orçamentos enviados passam dias sem retorno por falta de um aviso simples na tela, dando espaço para o concorrente fechar antes.
              </p>
            </div>

            <div className="p-6 bg-neutral-900/60 border border-neutral-800 rounded-sm space-y-3 hover:border-[#1683E8]/50 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono font-bold">
                03
              </div>
              <h3 className="text-lg font-bold text-white">Ninguém sabe por que perdeu a venda</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Negócios são dados como perdidos sem anotar o motivo. A gerência fica sem saber se perdeu por preço, prazo ou falta de algum recurso.
              </p>
            </div>
          </div>

          <div className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-sm space-y-4">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-neutral-300">
              Comparação rápida: Rotina Comum vs. Flow CRM
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-800 text-neutral-400 font-mono">
                    <th className="py-2.5 px-3">Ponto da rotina</th>
                    <th className="py-2.5 px-3 text-rose-400">Planilhas / CRM Comum</th>
                    <th className="py-2.5 px-3 text-[#1683E8]">Proposta Flow CRM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60 text-neutral-300 font-mono text-[11px]">
                  <tr>
                    <td className="py-3 px-3 font-semibold text-white">O que fazer hoje</td>
                    <td className="py-3 px-3 text-neutral-400">Recados espalhados em blocos de notas</td>
                    <td className="py-3 px-3 text-emerald-400 font-bold">&ldquo;Próxima Ação&rdquo; visível direto em cada card</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-semibold text-white">Mensagem rápida</td>
                    <td className="py-3 px-3 text-neutral-400">Trocar de aba e digitar tudo do zero no WhatsApp</td>
                    <td className="py-3 px-3 text-emerald-400 font-bold">Modelos prontos de mensagem comercial em 1 clique</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-semibold text-white">Negócio esfriando</td>
                    <td className="py-3 px-3 text-neutral-400">Fica semanas parado sem ninguém notar</td>
                    <td className="py-3 px-3 text-emerald-400 font-bold">Aviso automático após 3 dias sem contato</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-semibold text-white">O que o cliente quer</td>
                    <td className="py-3 px-3 text-neutral-400">Texto solto difícil de filtrar depois</td>
                    <td className="py-3 px-3 text-emerald-400 font-bold">Etiquetas claras por área (Vendas, Fiscal, Estoque)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-semibold text-white">Quando fecha a venda</td>
                    <td className="py-3 px-3 text-neutral-400">Redigitar todos os dados para faturar</td>
                    <td className="py-3 px-3 text-emerald-400 font-bold">Envio direto para o cadastro de clientes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 03. ETAPAS DO FUNIL */}
      <section id="conceito" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#1683E8] uppercase tracking-widest font-semibold block">
              03. O CAMINHO DA VENDA
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              7 etapas claras do primeiro contato ao contrato assinado
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Organizei o quadro de vendas seguindo o ritmo natural de uma negociação B2B:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs font-mono">
            {[
              { num: "01", name: "NOVO LEAD", desc: "Chegada do contato", color: "border-blue-500 text-blue-400" },
              { num: "02", name: "TRIAGEM", desc: "Perfil e tamanho", color: "border-indigo-500 text-indigo-400" },
              { num: "03", name: "CONTATO", desc: "Primeira conversa", color: "border-sky-500 text-sky-400" },
              { num: "04", name: "REUNIÃO", desc: "Apresentação", color: "border-amber-500 text-amber-400" },
              { num: "05", name: "PROPOSTA", desc: "Valores enviados", color: "border-purple-500 text-purple-400" },
              { num: "06", name: "AJUSTES", desc: "Prazos e condições", color: "border-orange-500 text-orange-400" },
              { num: "07", name: "GANHO", desc: "Cliente ativo", color: "border-emerald-500 text-emerald-400" },
            ].map((step) => (
              <div
                key={step.num}
                className={`p-4 bg-neutral-900/60 border-t-2 ${step.color} border-x border-b border-neutral-800 rounded-sm space-y-1.5`}
              >
                <span className="text-[10px] text-neutral-500 font-bold block">{step.num}</span>
                <span className="font-extrabold text-white block">{step.name}</span>
                <span className="text-[10px] text-neutral-400 block">{step.desc}</span>
              </div>
            ))}
          </div>

          <div className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-sm space-y-4">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1683E8]">
              Perguntas que a tela responde em poucos segundos:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-3 bg-neutral-900/70 border border-neutral-800 rounded-sm">
                <span className="text-[#1683E8] font-bold block mb-1">1. Quem são os clientes?</span>
                <p className="text-neutral-300">Lista fácil de filtrar por setor (Indústria, Distribuição, Serviços).</p>
              </div>
              <div className="p-3 bg-neutral-900/70 border border-neutral-800 rounded-sm">
                <span className="text-[#1683E8] font-bold block mb-1">2. Por onde chegaram?</span>
                <p className="text-neutral-300">Origem clara: Site, WhatsApp, Evento ou Indicação.</p>
              </div>
              <div className="p-3 bg-neutral-900/70 border border-neutral-800 rounded-sm">
                <span className="text-[#1683E8] font-bold block mb-1">3. Com quem falar hoje?</span>
                <p className="text-neutral-300">Lista de retornos do dia organizada por urgência.</p>
              </div>
              <div className="p-3 bg-neutral-900/70 border border-neutral-800 rounded-sm">
                <span className="text-[#1683E8] font-bold block mb-1">4. Quanto há na mesa?</span>
                <p className="text-neutral-300">Soma automática do valor total em cada coluna do funil.</p>
              </div>
              <div className="p-3 bg-neutral-900/70 border border-neutral-800 rounded-sm">
                <span className="text-[#1683E8] font-bold block mb-1">5. Quem está esquecido?</span>
                <p className="text-neutral-300">Sinal de alerta assim que passa de 3 dias sem contato.</p>
              </div>
              <div className="p-3 bg-neutral-900/70 border border-neutral-800 rounded-sm">
                <span className="text-[#1683E8] font-bold block mb-1">6. Por que perdemos?</span>
                <p className="text-neutral-300">Escolha rápida em 1 clique (Preço, Concorrente ou Prazo).</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. PROTÓTIPO INTERATIVO */}
      <section id="workspace" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-4xl space-y-3 px-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#1683E8] uppercase tracking-widest font-semibold block">
                04. TESTE O CRM FUNCIONANDO
              </span>
              <span className="px-2 py-0.5 bg-[#1683E8] text-white font-mono text-[10px] font-black rounded">
                INTERATIVO
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Simulador Navegável do Flow CRM
            </h2>
            <p className="text-sm text-neutral-300 font-normal leading-relaxed">
              Teste livremente abaixo: troque de aba na lateral, arraste negociações entre as colunas do Kanban, clique em um cliente para abrir o painel lateral com histórico e WhatsApp, ou aperte{" "}
              <kbd className="px-1.5 py-0.5 bg-neutral-800 text-white rounded font-mono text-xs border border-neutral-700">
                /
              </kbd>{" "}
              para buscar rapidamente.
            </p>
          </div>

          <div className="border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl bg-white text-[#172033]">
            <div className="bg-[#123B63] text-white px-5 py-3 border-b border-white/10 flex items-center justify-between text-xs font-mono select-none">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                <span className="ml-2 font-bold tracking-wide">
                  FLOW CRM B2B // CENTRAL DE VENDAS
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#1683E8] text-white font-bold">
                  PROTÓTIPO INTERATIVO • DADOS FICTÍCIOS
                </span>
              </div>
            </div>

            <FlowCrmShowcase />
          </div>
        </div>
      </section>

      {/* 05. QUEM USA */}
      <section id="personas" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#1683E8] uppercase tracking-widest font-semibold block">
              05. PARA QUEM FOI PENSADO (PERFIS DO ESTUDO)
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Rotinas diferentes usando a mesma base
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Estes três perfis resumem as necessidades mais comuns que observei em operações comerciais B2B:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-neutral-900/60 border border-neutral-800 rounded-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 text-[#1683E8] flex items-center justify-center font-bold text-sm">
                  JS
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">João Silva (31)</h3>
                  <p className="text-[11px] text-neutral-400 font-mono">Vendedor Interno</p>
                </div>
              </div>
              <div className="space-y-2 text-xs text-neutral-300">
                <p><strong>O que precisa:</strong> Abrir contatos em 1 clique, ver conversas anteriores e saber o próximo passo sem preencher telas longas.</p>
                <p><strong>Rotina:</strong> Fala com mais de 40 contatos por dia entre telefone e WhatsApp.</p>
              </div>
            </div>

            <div className="p-6 bg-neutral-900/60 border border-neutral-800 rounded-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
                  MH
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Marcus Henrique (35)</h3>
                  <p className="text-[11px] text-neutral-400 font-mono">Gestor Comercial</p>
                </div>
              </div>
              <div className="space-y-2 text-xs text-neutral-300">
                <p><strong>O que precisa:</strong> Enxergar quanto há no funil, destravar negociações paradas e entender os motivos de perda.</p>
                <p><strong>Rotina:</strong> Revisa metas diariamente e apoia os vendedores nas contas maiores.</p>
              </div>
            </div>

            <div className="p-6 bg-neutral-900/60 border border-neutral-800 rounded-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
                  CS
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Carlos Silva (44)</h3>
                  <p className="text-[11px] text-neutral-400 font-mono">Cliente Comprador</p>
                </div>
              </div>
              <div className="space-y-2 text-xs text-neutral-300">
                <p><strong>O que espera:</strong> Proposta clara, retorno no dia combinado e atendimento que lembre do que já foi conversado.</p>
                <p><strong>Comportamento:</strong> Fecha negócio com quem passa mais confiança e organização.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. ESTRUTURA DE TELAS */}
      <section id="arquitetura" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#1683E8] uppercase tracking-widest font-semibold block">
              06. ESTRUTURA DO PRODUTO
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              8 partes pensadas para economizar cliques
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Cada pedaço da tela resolve uma tarefa real da equipe de vendas:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[#1683E8] font-bold block text-sm">01. Menu &amp; Busca Rápida</span>
              <p className="text-neutral-400">Barra lateral simples, botão rápido de novo cadastro (+) e busca pelo teclado (/).</p>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[#1683E8] font-bold block text-sm">02. Painel de Metas</span>
              <p className="text-neutral-400">Resumo direto das vendas do mês, conversão por etapa e origem dos clientes.</p>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[#1683E8] font-bold block text-sm">03. Quadro Kanban</span>
              <p className="text-neutral-400">7 colunas para arrastar e soltar, com valores somados e próximo passo visível.</p>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[#1683E8] font-bold block text-sm">04. Lista de Clientes</span>
              <p className="text-neutral-400">Filtros por setor e abertura imediata do perfil logo após cadastrar um contato.</p>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[#1683E8] font-bold block text-sm">05. Painel Lateral</span>
              <p className="text-neutral-400">Abre o histórico completo, notas, ligação e WhatsApp sem sair do quadro de vendas.</p>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[#1683E8] font-bold block text-sm">06. Itens de Interesse</span>
              <p className="text-neutral-400">Marcações rápidas do que o cliente procura comprar para agilizar a proposta.</p>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[#1683E8] font-bold block text-sm">07. Motivo de Perda</span>
              <p className="text-neutral-400">Escolha rápida do motivo quando um negócio não fecha, gerando aprendizado real.</p>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[#1683E8] font-bold block text-sm">08. Passagem de Bastão</span>
              <p className="text-neutral-400">Quando a venda é ganha, os dados já ficam prontos para implantação e faturamento.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 07. CORES & VISUAL */}
      <section id="designsystem" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#1683E8] uppercase tracking-widest font-semibold block">
              07. VISUAL LIMPO PARA USO DIÁRIO
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Fundo neutro para não cansar a vista, azul só onde é ação
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Quem trabalha com vendas passa horas olhando para a mesma tela. Por isso usei fundo claro e descansado (#F5F7FA), deixando cores fortes apenas para botões principais e avisos importantes.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs font-mono">
            <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-sm space-y-2">
              <div className="h-10 rounded-sm bg-[#1683E8]"></div>
              <span className="font-bold text-white block">AZUL AÇÃO</span>
              <span className="text-[10px] text-neutral-400 block">#1683E8 · Botões principais</span>
            </div>
            <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-sm space-y-2">
              <div className="h-10 rounded-sm bg-[#123B63]"></div>
              <span className="font-bold text-white block">AZUL ESCURO</span>
              <span className="text-[10px] text-neutral-400 block">#123B63 · Topo e menu</span>
            </div>
            <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-sm space-y-2">
              <div className="h-10 rounded-sm bg-[#EAF4FF] border border-neutral-700"></div>
              <span className="font-bold text-white block">AZUL SUAVE</span>
              <span className="text-[10px] text-neutral-400 block">#EAF4FF · Item selecionado</span>
            </div>
            <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-sm space-y-2">
              <div className="h-10 rounded-sm bg-[#F5F7FA] border border-neutral-700"></div>
              <span className="font-bold text-white block">FUNDO CLARO</span>
              <span className="text-[10px] text-neutral-400 block">#F5F7FA · Descanso visual</span>
            </div>
            <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-sm space-y-2">
              <div className="h-10 rounded-sm bg-[#16A34A]"></div>
              <span className="font-bold text-white block">VERDE GANHO</span>
              <span className="text-[10px] text-neutral-400 block">#16A34A · Venda fechada</span>
            </div>
            <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-sm space-y-2">
              <div className="h-10 rounded-sm bg-[#DC2626]"></div>
              <span className="font-bold text-white block">ALERTA</span>
              <span className="text-[10px] text-neutral-400 block">#DC2626 · Atraso ou perda</span>
            </div>
          </div>
        </div>
      </section>

      {/* 08. METAS DE SUCESSO */}
      <section id="metricas" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#1683E8] uppercase tracking-widest font-semibold block">
              08. METAS DO PROJETO (ESTUDO AUTORAL)
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              O que este desenho busca melhorar em um teste real
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Por ser um estudo autoral com dados fictícios, os números abaixo são metas de validação para um teste piloto, não resultados medidos em cliente:
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono">
            <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                [Meta 01]
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#1683E8] block">Menos Espera</span>
              <p className="text-xs text-white font-bold">Negócios Parados</p>
              <p className="text-[11px] text-neutral-400 leading-tight">Reduzir propostas esquecidas com o aviso de 3 dias sem contato.</p>
            </div>
            <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                [Meta 02]
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 block">&lt; 15 min</span>
              <p className="text-xs text-white font-bold">Primeira Resposta</p>
              <p className="text-[11px] text-neutral-400 leading-tight">Atender rápido quem acaba de pedir orçamento pelo site ou WhatsApp.</p>
            </div>
            <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                [Meta 03]
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#1683E8] block">Mais Clareza</span>
              <p className="text-xs text-white font-bold">Motivos de Perda</p>
              <p className="text-[11px] text-neutral-400 leading-tight">Ter 100% das vendas perdidas classificadas sem pesar na rotina.</p>
            </div>
            <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                [Meta 04]
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 block">1 Clique</span>
              <p className="text-xs text-white font-bold">Registro Rápido</p>
              <p className="text-[11px] text-neutral-400 leading-tight">Aumentar os retornos feitos no dia economizando trocas de aba.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 09. APRENDIZADOS */}
      <section id="aprendizados" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#1683E8] uppercase tracking-widest font-semibold block">
              09. APRENDIZADOS DE PRODUTO
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              O que faz diferença ao desenhar para equipes de vendas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
            <div className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-sm space-y-2">
              <h3 className="font-bold text-white text-sm">1. Falar a língua da venda B2B</h3>
              <p className="text-neutral-400">
                Ferramentas genéricas atrapalham quando não entendem prazos de boleto, compras recorrentes e múltiplos contatos dentro da mesma empresa cliente.
              </p>
            </div>
            <div className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-sm space-y-2">
              <h3 className="font-bold text-white text-sm">2. Menos cliques = sistema atualizado</h3>
              <p className="text-neutral-400">
                Se anotar uma ligação dá trabalho, o vendedor para de registrar. Colocar atalhos rápidos no próprio card e no painel lateral mantém os dados vivos.
              </p>
            </div>
            <div className="p-6 bg-neutral-900/40 border border-neutral-800 rounded-sm space-y-2">
              <h3 className="font-bold text-white text-sm">3. Tela calma destaca o que é urgente</h3>
              <p className="text-neutral-400">
                Quando quase toda a tela é clara e neutra, um único alerta de atraso ou botão azul chama atenção na hora certa, sem poluição visual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER NAVIGATION */}
      <footer className="py-16 bg-[#080808] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono">
          <Link
            href={`/work/${prevCase.slug}`}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#1683E8]" />
            <span>Projeto Anterior: [{prevCase.number}] {prevCase.title}</span>
          </Link>

          <Link
            href="/work"
            className="text-neutral-400 hover:text-[#1683E8] font-bold transition-colors"
          >
            VER TODOS OS PROJETOS
          </Link>

          <Link
            href={`/work/${nextCase.slug}`}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <span>Próximo Projeto: [{nextCase.number}] {nextCase.title}</span>
            <ArrowRight className="w-4 h-4 text-[#1683E8]" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
