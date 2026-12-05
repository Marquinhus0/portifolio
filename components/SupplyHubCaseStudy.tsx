"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ShieldCheck,
  FileText,
  FolderGit2,
} from "lucide-react";
import { CaseStudy } from "@/types";
import SupplyHubWorkspace from "./SupplyHubWorkspace";

interface SupplyHubCaseStudyProps {
  caseStudy: CaseStudy;
  nextCase: CaseStudy;
  prevCase: CaseStudy;
}

export default function SupplyHubCaseStudy({
  prevCase,
  nextCase,
}: SupplyHubCaseStudyProps) {
  const [activeNav, setActiveNav] = useState("overview");
  const [selectedTreeNode, setSelectedTreeNode] = useState<string>("dashboard");
  const [selectedRole, setSelectedRole] = useState<
    "comprador" | "gerente" | "diretor" | "fornecedor"
  >("comprador");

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
    { id: "problema", label: "02. Problema & Fluxo" },
    { id: "regras", label: "03. Regras de Compra" },
    { id: "workspace", label: "04. Protótipo Interativo" },
    { id: "arquitetura", label: "05. Mapa de Telas" },
    { id: "rbac", label: "06. Permissões" },
    { id: "metricas", label: "07. Como Medir" },
    { id: "aprendizados", label: "08. Aprendizados" },
  ];

  return (
    <div className="bg-[#080808] text-white min-h-screen selection:bg-[#16845a] selection:text-white font-sans antialiased">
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
            <span className="text-[#3cd68e] font-semibold">SUPPLYHUB B2B</span>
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
                  ? "bg-[#16845a] text-white font-bold shadow-md shadow-[#16845a]/20"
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
              <span className="px-2.5 py-1 text-xs font-mono font-bold tracking-widest uppercase bg-[#16845a]/20 border border-[#16845a]/40 text-[#3cd68e] rounded-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#16845a] animate-pulse" />
                ESTUDO AUTORAL DE PRODUTO
              </span>
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                COMPRAS B2B // COTAÇÕES &amp; FORNECEDORES
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
                  SUPPLYHUB
                </h1>
                <span className="px-3 py-1 bg-[#16845a] text-white font-mono font-black text-xs sm:text-sm rounded shadow-lg shadow-[#16845a]/20">
                  COMPRAS B2B
                </span>
              </div>
              <p className="text-lg sm:text-2xl font-mono text-[#3cd68e] font-medium">
                Plataforma de compras para empresas: busca de itens, cotações, negociação e aprovação.
              </p>
              <p className="text-sm font-mono text-neutral-400">
                Tudo o que o comprador precisa em um só lugar, sem depender de e-mails soltos e planilhas manuais.
              </p>
            </div>

            <div className="p-6 border-l-4 border-[#16845a] bg-neutral-900/70 border-y border-r border-neutral-800 rounded-r-sm space-y-3 shadow-2xl">
              <blockquote className="text-xl sm:text-2xl text-white font-light leading-relaxed">
                &ldquo;Quando as cotações saem de e-mails perdidos e entram em uma tabela clara, a empresa compra melhor, erra menos e aprova mais rápido.&rdquo;
              </blockquote>
              <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                Este projeto autoral resolve as dores mais comuns do setor de compras: comparar fornecedores somando impostos e frete, negociar descontos por volume e encaminhar cada pedido para o aprovador certo.
              </p>
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-neutral-800 text-xs font-mono">
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-1">
              <span className="text-neutral-500 block uppercase tracking-wider font-semibold">PAPEL</span>
              <p className="text-white font-semibold text-sm">Product Designer</p>
              <span className="text-[11px] text-neutral-400">Marcus Ritta</span>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-1">
              <span className="text-neutral-500 block uppercase tracking-wider font-semibold">TIPO</span>
              <p className="text-[#3cd68e] font-semibold text-sm">Estudo Autoral</p>
              <span className="text-[11px] text-neutral-400">Fluxos, UI &amp; Código</span>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-1">
              <span className="text-neutral-500 block uppercase tracking-wider font-semibold">ÁREA</span>
              <p className="text-white font-semibold text-sm">Compras Corporativas</p>
              <span className="text-[11px] text-neutral-400">Cotações &amp; Fornecedores</span>
            </div>
            <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-1">
              <span className="text-neutral-500 block uppercase tracking-wider font-semibold">VISUAL</span>
              <p className="text-[#3cd68e] font-semibold text-sm">Emerald Clean</p>
              <span className="text-[11px] text-neutral-400">Leitura Fácil para Tabelas</span>
            </div>
          </div>

          {/* Hero Interface Banner */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16845a] animate-pulse"></span>
                <span className="text-[#3cd68e] font-bold uppercase tracking-wider">
                  Visão da Tela: Comparação de Propostas // Cotação #8492
                </span>
              </div>
              <span className="text-[11px] text-neutral-400 bg-neutral-900 px-2.5 py-1 border border-neutral-800 rounded-sm">
                Painel de Compras B2B
              </span>
            </div>

            <div className="border border-neutral-800 bg-[#070b0e] rounded-sm shadow-2xl overflow-hidden relative group font-mono text-xs select-none">
              <div className="absolute top-0 right-1/4 w-80 h-32 bg-[#16845a]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900 border-b border-neutral-800">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="text-neutral-300 text-[11px] ml-2 font-medium">
                    SUPPLYHUB // Comparativo Direto • 3 Fornecedores
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="px-2 py-0.5 bg-[#16845a]/20 text-[#3cd68e] border border-[#16845a]/40 rounded font-bold">
                    ✓ LIBERADO PELA DIRETORIA
                  </span>
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#f8faf9] overflow-hidden group/hero">
                <Image
                  src="/cases/supplyhub-cover.jpg"
                  alt="Painel de Compras B2B SUPPLYHUB"
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover/hero:scale-[1.01]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. O PROBLEMA E O FLUXO */}
      <section id="problema" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#3cd68e] uppercase tracking-widest font-semibold block">
              02. O DIA A DIA DE QUEM COMPRA
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Por que comprar por e-mail e planilha gera tanto erro
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Em empresas médias e grandes, o comprador fala com vários fornecedores ao mesmo tempo. Sem uma tela única, a rotina vira um vai e volta de mensagens no WhatsApp, PDFs diferentes e planilhas difíceis de manter em dia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
            <div className="p-6 bg-neutral-900/50 border border-rose-950/60 rounded-sm space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center space-x-2 text-rose-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="font-bold text-sm uppercase">Como costuma acontecer</span>
                </div>
                <span className="text-[10px] text-neutral-500">Várias ferramentas soltas</span>
              </div>
              <ul className="space-y-3 text-neutral-300 text-xs">
                <li className="flex items-start space-x-2">
                  <span className="text-rose-500 font-bold shrink-0">✕</span>
                  <span><strong>Trabalho manual: </strong>O comprador digita preço por preço dos PDFs para dentro de uma planilha.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-500 font-bold shrink-0">✕</span>
                  <span><strong>Custo escondido: </strong>Fica ruim comparar quem cobra frete à parte ou prazos muito diferentes.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-500 font-bold shrink-0">✕</span>
                  <span><strong>Aprovação no escuro: </strong>O diretor recebe pedido por mensagem sem ver as outras cotações nem o orçamento do mês.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-500 font-bold shrink-0">✕</span>
                  <span><strong>Entrega sem aviso: </strong>Depois de fechar a compra, ninguém sabe onde o pedido está até o caminhão encostar.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-[#0c1813] border border-[#16845a]/60 rounded-sm space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center space-x-2 text-[#3cd68e]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16845a] animate-pulse" />
                  <span className="font-bold text-sm uppercase">Com o SupplyHub</span>
                </div>
                <span className="text-[10px] bg-[#16845a]/20 text-[#3cd68e] px-2 py-0.5 rounded font-bold">Tudo conectado</span>
              </div>
              <ul className="space-y-3 text-neutral-300 text-xs">
                <li className="flex items-start space-x-2">
                  <span className="text-[#3cd68e] font-bold shrink-0">✓</span>
                  <span><strong>Busca rápida: </strong>Catálogo único filtrando itens com estoque pronto e fornecedores confiáveis.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#3cd68e] font-bold shrink-0">✓</span>
                  <span><strong>Custo final somado: </strong>A tabela junta preço da peça, impostos e frete para mostrar a melhor oferta real.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#3cd68e] font-bold shrink-0">✓</span>
                  <span><strong>Negociação registrada: </strong>Pedidos de desconto e prazo ficam salvos na própria tela, sem perder histórico.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-[#3cd68e] font-bold shrink-0">✓</span>
                  <span><strong>Aprovação certa: </strong>Compras pequenas passam direto; valores maiores vão sozinhos para o gestor responsável.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
              Os 7 passos da compra dentro do sistema
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs font-mono">
              {[
                { step: "01", name: "Busca", desc: "Achar o item" },
                { step: "02", name: "Comparação", desc: "Custo somado" },
                { step: "03", name: "Cotação", desc: "Pedir preços" },
                { step: "04", name: "Negociação", desc: "Pedir desconto" },
                { step: "05", name: "Aprovação", desc: "Por limite de R$" },
                { step: "06", name: "Pedido", desc: "Ordem emitida" },
                { step: "07", name: "Entrega", desc: "Rastreio simples" },
              ].map((item, idx) => (
                <div
                  key={item.step}
                  className="p-3 bg-neutral-900/60 border border-neutral-800 rounded-sm space-y-1 relative group hover:border-[#16845a] transition-colors"
                >
                  <span className="text-[10px] text-[#3cd68e] font-bold block">{item.step}</span>
                  <strong className="text-white text-xs block">{item.name}</strong>
                  <span className="text-[10px] text-neutral-400 block">{item.desc}</span>
                  {idx < 6 && (
                    <span className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 text-neutral-600 z-10">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03. REGRAS DE COMPRA */}
      <section id="regras" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#3cd68e] uppercase tracking-widest font-semibold block">
              03. REGRAS DE NEGÓCIO NA PRÁTICA
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Controle de valores sem travar a operação
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Comprar para uma empresa é diferente de comprar em loja online comum. Cada pedido precisa respeitar o orçamento do setor, prazos de resposta e limites de aprovação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="p-5 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-3">
              <div className="flex items-center gap-2 text-[#3cd68e]">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-bold uppercase tracking-wider">Limites por Valor</span>
              </div>
              <p className="text-neutral-300 text-xs leading-relaxed">
                Compras até <strong>R$ 5.000</strong> são liberadas pelo próprio comprador. De <strong>R$ 5 mil a R$ 25 mil</strong> passam pelo Gerente. Acima disso, vão para a Diretoria.
              </p>
              <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-400">
                Agiliza compras do dia a dia e protege valores altos.
              </div>
            </div>

            <div className="p-5 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-3">
              <div className="flex items-center gap-2 text-[#3cd68e]">
                <Clock className="w-4 h-4" />
                <span className="font-bold uppercase tracking-wider">Prazo de Resposta</span>
              </div>
              <p className="text-neutral-300 text-xs leading-relaxed">
                Cada cotação tem um relógio claro (24h a 72h). Se um fornecedor atrasar, o pedido não trava: o comprador já pode fechar com a melhor resposta recebida.
              </p>
              <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-400">
                Evita filas paradas esperando retorno de orçamento.
              </div>
            </div>

            <div className="p-5 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-3">
              <div className="flex items-center gap-2 text-[#3cd68e]">
                <FileText className="w-4 h-4" />
                <span className="font-bold uppercase tracking-wider">Histórico Claro</span>
              </div>
              <p className="text-neutral-300 text-xs leading-relaxed">
                Todo desconto negociado, mudança de prazo ou frete grátis fica gravado com data e responsável, evitando combinados soltos fora do sistema.
              </p>
              <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-400">
                Dá tranquilidade para o financeiro conferir qualquer compra depois.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. PROTÓTIPO INTERATIVO */}
      <section id="workspace" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16845a] animate-pulse" />
                <span className="text-xs font-mono text-[#3cd68e] uppercase tracking-widest font-semibold block">
                  04. TESTE O SISTEMA NA PRÁTICA
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Simulador Interativo do SupplyHub
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed font-normal">
                Clique livremente pelo sistema abaixo: mude de módulo no menu lateral, compare fornecedores lado a lado, simule um pedido de desconto e aprove compras pendentes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="px-2.5 py-1 bg-[#16845a]/20 text-[#3cd68e] border border-[#16845a]/40 rounded font-bold">
                Protótipo Navegável • Dados Fictícios
              </span>
            </div>
          </div>

          <div className="relative">
            <SupplyHubWorkspace />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs pt-4 border-t border-neutral-800 text-neutral-400">
            <div className="p-3 bg-neutral-900/40 rounded border border-neutral-800">
              <strong className="text-white block mb-1">1. Menu Lateral</strong>
              Alterne entre <em>Dashboard</em>, <em>Pesquisa</em>, <em>Cotações</em>, <em>Pedidos</em> e <em>Aprovações</em>.
            </div>
            <div className="p-3 bg-neutral-900/40 rounded border border-neutral-800">
              <strong className="text-white block mb-1">2. Abas Internas</strong>
              Use as abas do topo para ver cada etapa dentro do módulo escolhido.
            </div>
            <div className="p-3 bg-neutral-900/40 rounded border border-neutral-800">
              <strong className="text-white block mb-1">3. Negociação e Aprovação</strong>
              Ajuste o controle de desconto na <em>Mesa de Negociação</em> e aprove pedidos na <em>Central de Aprovações</em>.
            </div>
          </div>
        </div>
      </section>

      {/* 05. MAPA DE TELAS */}
      <section id="arquitetura" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#3cd68e] uppercase tracking-widest font-semibold block">
              05. ORGANIZAÇÃO DAS TELAS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Mapa simples para achar tudo em até 2 cliques
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Separei as telas de operação diária das telas de gestão para que o comprador não se perca em menus longos. Clique nos itens abaixo para ver o papel de cada área:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
            <div className="lg:col-span-6 p-6 bg-neutral-900/60 border border-neutral-800 rounded-sm space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3 text-neutral-400">
                <span className="font-bold text-white uppercase flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-[#3cd68e]" />
                  Árvore de Módulos
                </span>
                <span className="text-[10px]">Clique para ver detalhes</span>
              </div>

              <div className="space-y-2 text-xs leading-relaxed">
                <div className="font-bold text-[#3cd68e] text-sm">SUPPLYHUB</div>
                <div className="pl-4 space-y-3 border-l-2 border-neutral-800">
                  <div>
                    <button
                      onClick={() => setSelectedTreeNode("dashboard")}
                      className={`text-left px-2 py-1 rounded transition-colors ${
                        selectedTreeNode === "dashboard"
                          ? "bg-[#16845a] text-white font-bold"
                          : "text-white hover:text-[#3cd68e]"
                      }`}
                    >
                      ├── Dashboard
                    </button>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => setSelectedTreeNode("pesquisa")}
                      className={`text-left px-2 py-1 rounded transition-colors ${
                        selectedTreeNode === "pesquisa"
                          ? "bg-[#16845a] text-white font-bold"
                          : "text-white hover:text-[#3cd68e]"
                      }`}
                    >
                      ├── Pesquisa
                    </button>
                    <div className="pl-4 space-y-0.5 text-neutral-400">
                      <div>│   ├── Busca de produtos</div>
                      <div>│   ├── Filtros</div>
                      <div>│   ├── Resultados</div>
                      <div>│   └── Ficha do item</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => setSelectedTreeNode("cotacoes")}
                      className={`text-left px-2 py-1 rounded transition-colors ${
                        selectedTreeNode === "cotacoes"
                          ? "bg-[#16845a] text-white font-bold"
                          : "text-white hover:text-[#3cd68e]"
                      }`}
                    >
                      ├── Cotações
                    </button>
                    <div className="pl-4 space-y-0.5 text-neutral-400">
                      <div>│   ├── Lista de cotações</div>
                      <div>│   ├── Nova cotação</div>
                      <div>│   ├── Comparar fornecedores</div>
                      <div>│   └── Mesa de negociação</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => setSelectedTreeNode("pedidos")}
                      className={`text-left px-2 py-1 rounded transition-colors ${
                        selectedTreeNode === "pedidos"
                          ? "bg-[#16845a] text-white font-bold"
                          : "text-white hover:text-[#3cd68e]"
                      }`}
                    >
                      ├── Pedidos
                    </button>
                    <div className="pl-4 space-y-0.5 text-neutral-400">
                      <div>│   ├── Todos</div>
                      <div>│   ├── Em aprovação</div>
                      <div>│   ├── Confirmados</div>
                      <div>│   ├── Enviados</div>
                      <div>│   └── Entregues</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => setSelectedTreeNode("fornecedores")}
                      className={`text-left px-2 py-1 rounded transition-colors ${
                        selectedTreeNode === "fornecedores"
                          ? "bg-[#16845a] text-white font-bold"
                          : "text-white hover:text-[#3cd68e]"
                      }`}
                    >
                      ├── Fornecedores
                    </button>
                    <div className="pl-4 space-y-0.5 text-neutral-400">
                      <div>│   ├── Lista</div>
                      <div>│   ├── Perfil e nota</div>
                      <div>│   └── Histórico</div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => setSelectedTreeNode("aprovacoes")}
                      className={`text-left px-2 py-1 rounded transition-colors ${
                        selectedTreeNode === "aprovacoes"
                          ? "bg-[#16845a] text-white font-bold"
                          : "text-white hover:text-[#3cd68e]"
                      }`}
                    >
                      ├── Aprovações
                    </button>
                    <div className="pl-4 space-y-0.5 text-neutral-400">
                      <div>│   ├── Pendentes</div>
                      <div>│   ├── Aprovadas</div>
                      <div>│   └── Recusadas</div>
                    </div>
                  </div>

                  <div>
                    <button
                      onClick={() => setSelectedTreeNode("relatorios")}
                      className={`text-left px-2 py-1 rounded transition-colors ${
                        selectedTreeNode === "relatorios"
                          ? "bg-[#16845a] text-white font-bold"
                          : "text-white hover:text-[#3cd68e]"
                      }`}
                    >
                      ├── Relatórios
                    </button>
                  </div>

                  <div>
                    <button
                      onClick={() => setSelectedTreeNode("configuracoes")}
                      className={`text-left px-2 py-1 rounded transition-colors ${
                        selectedTreeNode === "configuracoes"
                          ? "bg-[#16845a] text-white font-bold"
                          : "text-white hover:text-[#3cd68e]"
                      }`}
                    >
                      └── Configurações
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <span className="text-xs text-[#3cd68e] font-bold uppercase">
                  O que faz este módulo
                </span>
                <span className="px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 text-[10px]">
                  {selectedTreeNode.toUpperCase()}
                </span>
              </div>

              {selectedTreeNode === "dashboard" && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Painel Inicial do Comprador</h3>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Mostra logo na entrada os números do dia: cotações abertas, entregas a caminho, pedidos esperando aprovação e evolução dos gastos no semestre.
                  </p>
                  <div className="p-3 bg-black/40 rounded border border-neutral-800 space-y-1 text-[11px] text-neutral-400">
                    <strong className="text-white block">Por que foi feito assim:</strong>
                    A lista das últimas cotações aparece logo abaixo dos números para o comprador retomar o trabalho em 1 clique.
                  </div>
                </div>
              )}

              {selectedTreeNode === "pesquisa" && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Busca de Itens e Catálogo</h3>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Busca rápida por código da peça, marca ou nome técnico, com filtros simples de pronta entrega e tipo de frete.
                  </p>
                  <div className="p-3 bg-black/40 rounded border border-neutral-800 space-y-1 text-[11px] text-neutral-400">
                    <strong className="text-white block">Fluxo interno:</strong>
                    Busca → Filtros rápidos → Lista com estoque → Ficha do produto mostrando quem fornece.
                  </div>
                </div>
              )}

              {selectedTreeNode === "cotacoes" && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Cotações e Comparação</h3>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Área principal do sistema. Dispara pedidos de preço para vários fornecedores de uma vez e monta a tabela comparativa somando impostos e frete.
                  </p>
                  <div className="p-3 bg-black/40 rounded border border-neutral-800 space-y-1 text-[11px] text-neutral-400">
                    <strong className="text-white block">Mesa de Negociação:</strong>
                    Permite testar descontos e prazos de pagamento (30, 60 ou 90 dias) vendo a economia na hora.
                  </div>
                </div>
              )}

              {selectedTreeNode === "pedidos" && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Acompanhamento de Pedidos</h3>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Organiza as compras por etapa: <em>Em aprovação</em>, <em>Confirmados</em>, <em>Enviados</em> e <em>Entregues</em>, mostrando transportadora e previsão de chegada.
                  </p>
                  <div className="p-3 bg-black/40 rounded border border-neutral-800 space-y-1 text-[11px] text-neutral-400">
                    <strong className="text-white block">Benefício:</strong>
                    Ajuda o estoque a se preparar para receber a mercadoria e avisa cedo se houver atraso.
                  </div>
                </div>
              )}

              {selectedTreeNode === "fornecedores" && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Cadastro e Nota dos Fornecedores</h3>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Mostra o histórico real de cada parceiro: pontualidade nas entregas, taxa de devolução e itens que ele costuma fornecer.
                  </p>
                  <div className="p-3 bg-black/40 rounded border border-neutral-800 space-y-1 text-[11px] text-neutral-400">
                    <strong className="text-white block">Cuidado prático:</strong>
                    Fornecedores que atrasam com frequência recebem um alerta visível na hora da cotação.
                  </div>
                </div>
              )}

              {selectedTreeNode === "aprovacoes" && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Central de Aprovações</h3>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Fila limpa para gerentes e diretores. Mostra o valor do pedido, quanto ainda resta de orçamento no setor, a justificativa do comprador e os botões de aprovar ou recusar.
                  </p>
                </div>
              )}

              {selectedTreeNode === "relatorios" && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Relatórios de Economia</h3>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Resumo claro de quanto a empresa economizou negociando, tempo médio para fechar compras e gastos por departamento.
                  </p>
                </div>
              )}

              {selectedTreeNode === "configuracoes" && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white">Ajustes da Empresa</h3>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Onde a empresa define os limites de valor de cada cargo, cadastra usuários e ajusta avisos de estoque mínimo.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 06. PERMISSÕES POR PERFIL */}
      <section id="rbac" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#3cd68e] uppercase tracking-widest font-semibold block">
              06. QUEM PODE VER E FAZER O QUÊ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Permissões separadas para cada perfil
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Compradores, gerentes, diretores e fornecedores externos usam o mesmo sistema, mas cada um vê apenas o que faz sentido para o seu papel:
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {[
              { id: "comprador", label: "Comprador" },
              { id: "gerente", label: "Gerente de Compras" },
              { id: "diretor", label: "Diretoria / Financeiro" },
              { id: "fornecedor", label: "Fornecedor Externo" },
            ].map((role) => (
              <button
                key={role.id}
                onClick={() =>
                  setSelectedRole(
                    role.id as "comprador" | "gerente" | "diretor" | "fornecedor"
                  )
                }
                className={`px-4 py-2 rounded-sm border transition-colors ${
                  selectedRole === role.id
                    ? "bg-[#16845a] text-white font-bold border-[#16845a]"
                    : "bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:text-white"
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>

          <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-sm font-mono text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <span className="font-bold text-white uppercase">
                Visão selecionada:{" "}
                <span className="text-[#3cd68e]">
                  {selectedRole === "comprador" && "Comprador"}
                  {selectedRole === "gerente" && "Gerente de Compras"}
                  {selectedRole === "diretor" && "Diretoria / Financeiro"}
                  {selectedRole === "fornecedor" && "Fornecedor Externo"}
                </span>
              </span>
              <span className="text-[10px] text-neutral-400">Segurança de dados</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-black/40 rounded border border-neutral-800 space-y-2">
                <span className="text-neutral-500 uppercase text-[10px] font-bold block">
                  Catálogo de Produtos
                </span>
                <p className="text-white font-bold">
                  {selectedRole === "fornecedor" ? "Só os próprios itens" : "Acesso completo"}
                </p>
                <span className="text-neutral-400 text-[11px] block">
                  {selectedRole === "fornecedor"
                    ? "Nunca vê preços ou itens de concorrentes."
                    : "Consulta todos os fornecedores cadastrados."}
                </span>
              </div>

              <div className="p-4 bg-black/40 rounded border border-neutral-800 space-y-2">
                <span className="text-neutral-500 uppercase text-[10px] font-bold block">
                  Abrir Cotações
                </span>
                <p className="text-white font-bold">
                  {selectedRole === "fornecedor" ? "Apenas responde" : "Liberado"}
                </p>
                <span className="text-neutral-400 text-[11px] block">
                  {selectedRole === "fornecedor"
                    ? "Envia preços e prazos quando convidado."
                    : "Cria cotações e negocia descontos."}
                </span>
              </div>

              <div className="p-4 bg-black/40 rounded border border-neutral-800 space-y-2">
                <span className="text-neutral-500 uppercase text-[10px] font-bold block">
                  Limite de Aprovação
                </span>
                <p className="text-[#3cd68e] font-bold">
                  {selectedRole === "comprador" && "Até R$ 5.000"}
                  {selectedRole === "gerente" && "Até R$ 25.000"}
                  {selectedRole === "diretor" && "Sem limite"}
                  {selectedRole === "fornecedor" && "Não aprova"}
                </p>
                <span className="text-neutral-400 text-[11px] block">
                  {selectedRole === "comprador" && "Acima disso vai para a gerência."}
                  {selectedRole === "gerente" && "Aprova compras médias da equipe."}
                  {selectedRole === "diretor" && "Aprova grandes compras e contratos."}
                  {selectedRole === "fornecedor" && "Sem acesso à área financeira."}
                </span>
              </div>

              <div className="p-4 bg-black/40 rounded border border-neutral-800 space-y-2">
                <span className="text-neutral-500 uppercase text-[10px] font-bold block">
                  Regras da Empresa
                </span>
                <p className="text-white font-bold">
                  {selectedRole === "gerente" || selectedRole === "diretor"
                    ? "Pode editar"
                    : "Somente leitura"}
                </p>
                <span className="text-neutral-400 text-[11px] block">
                  Ajuste de tetos de gasto e permissões da equipe.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. COMO MEDIR */}
      <section id="metricas" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#3cd68e] uppercase tracking-widest font-semibold block">
              07. COMO MEDIR O SUCESSO (METAS DO ESTUDO)
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Indicadores que eu acompanharia em produção
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed font-normal">
              Por ser um estudo autoral, não inventei resultados falsos. Em vez disso, defini as 3 métricas práticas que mostrariam se a plataforma está funcionando bem:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="p-5 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-3">
              <span className="text-xs text-[#3cd68e] font-bold block uppercase">
                Indicador 01: Velocidade
              </span>
              <strong className="text-white text-sm block">Tempo até fechar a cotação</strong>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Quantas horas leva desde o envio do pedido de orçamento até a escolha do fornecedor vencedor.
              </p>
              <span className="text-[11px] text-neutral-500 block pt-2 border-t border-neutral-800">
                Meta do desenho: cair de dias em planilhas para poucas horas na mesma tela.
              </span>
            </div>

            <div className="p-5 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-3">
              <span className="text-xs text-[#3cd68e] font-bold block uppercase">
                Indicador 02: Economia Real
              </span>
              <strong className="text-white text-sm block">Desconto obtido no custo final</strong>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Diferença entre as primeiras ofertas recebidas e o valor fechado após comparar e negociar.
              </p>
              <span className="text-[11px] text-neutral-500 block pt-2 border-t border-neutral-800">
                Meta do desenho: evitar escolhas enganosas onde o frete anula o desconto.
              </span>
            </div>

            <div className="p-5 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-3">
              <span className="text-xs text-[#3cd68e] font-bold block uppercase">
                Indicador 03: Controle
              </span>
              <strong className="text-white text-sm block">Compras dentro da regra</strong>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Total de pedidos aprovados seguindo o limite certo de cada cargo e com histórico registrado.
              </p>
              <span className="text-[11px] text-neutral-500 block pt-2 border-t border-neutral-800">
                Meta do desenho: acabar com aprovações informais perdidas no celular.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 08. APRENDIZADOS */}
      <section id="aprendizados" className="py-20 border-b border-neutral-800 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono text-[#3cd68e] uppercase tracking-widest font-semibold block">
              08. O QUE ESTE PROJETO REFORÇOU
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Aprendizados desenhando para compras B2B
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
            <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-3">
              <strong className="text-white text-sm block">
                1. Tabelas densas continuam fáceis de ler com alinhamento claro
              </strong>
              <p className="text-neutral-300 text-xs leading-relaxed">
                Quem compra dezenas de itens por dia precisa ver vários números ao mesmo tempo. Com alinhamento certo e destaque só onde precisa, a tabela fica densa sem cansar a leitura.
              </p>
            </div>

            <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-sm space-y-3">
              <strong className="text-white text-sm block">
                2. Olhar só o preço unitário leva a compras ruins
              </strong>
              <p className="text-neutral-300 text-xs leading-relaxed">
                Em compras entre empresas, frete e impostos mudam a conta. Somar o custo real direto na tela ajuda o comprador e o financeiro a comparar propostas sem erro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER NAVIGATION */}
      <footer className="py-16 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-neutral-800 pt-12 text-xs font-mono">
          {prevCase ? (
            <Link
              href={`/work/${prevCase.slug}`}
              className="flex items-center space-x-2 text-neutral-400 hover:text-white transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <div>
                <span className="text-[10px] text-neutral-500 uppercase block">Projeto Anterior</span>
                <span className="font-bold text-white">{prevCase.title}</span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          <Link
            href="/work"
            className="px-4 py-2 border border-neutral-800 hover:border-neutral-600 rounded text-neutral-300 hover:text-white transition-colors"
          >
            Ver Todos os Projetos
          </Link>

          {nextCase ? (
            <Link
              href={`/work/${nextCase.slug}`}
              className="flex items-center space-x-2 text-neutral-400 hover:text-white transition-colors group text-right"
            >
              <div>
                <span className="text-[10px] text-neutral-500 uppercase block">Próximo Projeto</span>
                <span className="font-bold text-white">{nextCase.title}</span>
              </div>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </footer>
    </div>
  );
}
