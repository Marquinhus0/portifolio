"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  LayoutTemplate,
  Package,
  ShieldCheck,
  Sliders,
  Users,
} from "lucide-react";
import { CaseStudy } from "@/types";
import ErpBeforeAfterShowcase from "./ErpBeforeAfterShowcase";
import { useLanguage } from "@/context/LanguageContext";

interface ErpEnterpriseCaseStudyProps {
  caseStudy: CaseStudy;
  nextCase: CaseStudy;
  prevCase: CaseStudy;
}

type FrontKey = "balcao" | "fechamento" | "compras";

interface NinePointDecision {
  id: FrontKey;
  code: string;
  title: string;
  subtitle: string;
  problem: string;
  evidence: string;
  userNeed: string;
  hypothesis: string;
  alternatives: {
    option: string;
    pros: string;
    cons: string;
    chosen: boolean;
  }[];
  decision: string;
  solution: string;
  validationCriteria: string[];
  outcomes: {
    proven: string;
    qualitative: string;
    projectGoal: string;
  };
  asIsFlow: string[];
  toBeFlow: string[];
  wireframeBlocks: { zone: string; spec: string }[];
}

const THREE_FRONTS_PT: Record<FrontKey, NinePointDecision> = {
  balcao: {
    id: "balcao",
    code: "FRENTE A",
    title: "A. Balcão e Pesquisa de Vendas",
    subtitle:
      "Busca rápida de autopeças, estoque livre vs. reservado, peças similares e carrinho sempre visível.",
    problem:
      "A tela antiga tinha 9 campos de busca espalhados e 11 ícones pequenos sem nome abaixo do preço. Quem era novo na loja demorava para decorar onde clicar, atrasando o atendimento no balcão.",
    evidence:
      "Acompanhando mais de 15 implantações de perto, vi vendedores novos confundindo estoque total com estoque já reservado e perdendo tempo para achar peças equivalentes.",
    userNeed:
      "Achar a peça certa em segundos (pelo código, referência ou modelo do carro), bater o olho no estoque realmente livre e adicionar ao pedido sem sair da tela.",
    hypothesis:
      "Juntar a pesquisa em uma barra única, mostrar primeiro o principal e deixar o carrinho fixo ao lado deixa o atendimento mais rápido e fácil de aprender.",
    alternatives: [
      {
        option: "Opção 01: Manter os 9 campos e só mudar de lugar",
        pros: "Rápido de ajustar no código antigo.",
        cons: "O vendedor continua tendo que adivinhar em qual campo digitar cada informação.",
        chosen: false,
      },
      {
        option: "Opção 02: Abrir uma janela extra para ver estoque e similares",
        pros: "Deixa a lista inicial mais curta.",
        cons: "Obriga a abrir e fechar janelas a cada peça cotada por telefone.",
        chosen: false,
      },
      {
        option: "Opção 03: Busca única + detalhes sob clique + carrinho fixo",
        pros: "Resolve a maioria das buscas em 1 campo só, destaca o estoque livre, abre similares na mesma linha quando preciso e mantém o pedido à vista.",
        cons: "Exigiu alinhar a busca integrada junto com o time de desenvolvimento.",
        chosen: true,
      },
    ],
    decision:
      "Seguir com a Opção 03: unificar a busca, esconder filtros pouco usados até o clique, destacar o estoque livre e fixar o carrinho na lateral.",
    solution:
      "Tela de balcão com busca inteligente (atalho F2), aviso colorido de estoque, botão simples para ver peças equivalentes/filiais e carrinho lateral conectado ao fechamento.",
    validationCriteria: [
      "Pesquisar código, referência original ou veículo no mesmo campo.",
      "Diferenciar claramente o estoque livre do que já está reservado.",
      "Ver desconto máximo permitido e peças similares sem sair da cotação.",
      "Atualizar o total do carrinho na hora ao adicionar itens.",
    ],
    outcomes: {
      proven:
        "Componentes de busca, avisos de estoque e cards padronizados no Figma da equipe.",
      qualitative:
        "Novos vendedores passaram a aprender a tela de vendas com muito menos dúvidas durante os treinamentos.",
      projectGoal:
        "Meta do projeto: agilizar a montagem de orçamentos com vários itens no balcão (dados internos protegidos por NDA).",
    },
    asIsFlow: [
      "1. Vendedor procura em qual dos 9 campos deve digitar",
      "2. Tenta lembrar o que significam 11 ícones sem texto",
      "3. Abre outras janelas para ver reservas ou peças similares",
      "4. Adiciona o item sem ver o resumo do pedido na tela",
    ],
    toBeFlow: [
      "1. Digita código ou veículo em uma única barra de busca",
      "2. Vê na hora o estoque livre, aplicação e preço",
      "3. Clica para expandir peças equivalentes ou outras filiais só se precisar",
      "4. Adiciona em 1 clique no carrinho fixo e já segue para fechar",
    ],
    wireframeBlocks: [
      {
        zone: "Topo de Busca (8 col)",
        spec: "Barra única de pesquisa + botão para abrir filtros de depósito quando necessário.",
      },
      {
        zone: "Lista de Peças (8 col)",
        spec: "Visão limpa com código, aplicação, estoque livre, preço e botão [+ Adicionar]. Detalhes extras abrem na própria linha.",
      },
      {
        zone: "Lateral Direita Fixa (4 col)",
        spec: "Carrinho sempre visível com quantidades, subtotal e botão direto para o Fechamento.",
      },
    ],
  },
  fechamento: {
    id: "fechamento",
    code: "FRENTE B",
    title: "B. Fechamento de Pedido",
    subtitle:
      "Passo a passo claro, resumo de valores fixo e avisos que evitam erros na nota fiscal.",
    problem:
      "A tela antiga misturava 8 blocos de uma vez (desconto, pagamento, frete, placa do veículo e observações da nota). Se faltasse um dado fiscal ou o desconto passasse do limite, o erro só aparecia no clique final e travava a fila.",
    evidence:
      "Chamados no suporte e observação nos clientes mostravam retrabalho constante no caixa por notas recusadas ou descontos travados na última hora.",
    userNeed:
      "Seguir uma ordem simples de conferência, ver o valor final o tempo todo e saber antes de emitir caso algum dado precise de ajuste.",
    hypothesis:
      "Dividir o fechamento em 3 passos curtos, com resumo fixo ao lado e validação antecipada, evita erros e dá segurança para quem está no caixa.",
    alternatives: [
      {
        option: "Opção 01: Manter tudo em uma tela só e apenas alinhar os campos",
        pros: "Mudança visual mínima.",
        cons: "Campos raros (como placa e peso) continuam poluindo a tela de vendas rápidas.",
        chosen: false,
      },
      {
        option: "Opção 02: Dividir em 6 telas separadas (uma por assunto)",
        pros: "Pouca informação por tela.",
        cons: "Fica lento demais para fechar uma venda simples de balcão.",
        chosen: false,
      },
      {
        option: "Opção 03: 3 Passos Diretos + Resumo Fixo + Aviso Antecipado de Erros",
        pros: "Rápido de usar (1. Cliente → 2. Pagamento/Frete → 3. Nota Fiscal), esconde campos opcionais e avisa erros antes de enviar à SEFAZ.",
        cons: "Exigiu mapear cada mensagem de erro e regra de desconto com os desenvolvedores.",
        chosen: true,
      },
    ],
    decision:
      "Adotar a Opção 03: organizar em 3 passos claros, manter os valores fixos na direita e avisar na hora qualquer pendência fiscal ou de limite.",
    solution:
      "Fechamento guiado em 3 etapas, opção de abrir observações da nota só quando preciso, resumo de valores em tempo real e alertas claros indicando como corrigir pendências.",
    validationCriteria: [
      "Mostrar Subtotal, Desconto, Frete e Total Final durante todos os passos.",
      "Deixar dados opcionais de transporte recolhidos por padrão.",
      "Travar o envio com explicação simples se faltar código fiscal ou se o desconto pedir gerente.",
      "Confirmar claramente quando o pedido e a nota forem concluídos.",
    ],
    outcomes: {
      proven:
        "Regras de erro, limites de desconto e telas de confirmação documentadas e validadas com engenharia e QA.",
      qualitative:
        "Operadores de caixa relataram mais segurança no treinamento e pararam de travar sem saber o motivo do bloqueio.",
      projectGoal:
        "Meta do projeto: diminuir notas recusadas por erro de preenchimento e reduzir dúvidas no suporte pós-implantação.",
    },
    asIsFlow: [
      "1. Caixa abre uma janela única cheia de campos misturados",
      "2. Preenche pagamento disputando espaço com dados de placa e frete",
      "3. Clica para emitir a nota sem aviso prévio de erro",
      "4. Recebe mensagem técnica de bloqueio e precisa refazer o processo",
    ],
    toBeFlow: [
      "1. Passo 1 (Cliente): confere cadastro e limite de crédito disponível",
      "2. Passo 2 (Pagamento e Frete): escolhe forma de pagamento e entrega",
      "3. Passo 3 (Fiscal): valida impostos automaticamente; observações ficam opcionais",
      "4. Se houver pendência, o sistema explica na tela como resolver antes de emitir",
    ],
    wireframeBlocks: [
      {
        zone: "Topo de Status (12 col)",
        spec: "Aviso claro mostrando se o pedido está pronto ou se há ajuste fiscal/desconto pendente.",
      },
      {
        zone: "Área Principal: 3 Passos (8 col)",
        spec: "Barra de 3 etapas + campos apenas do passo atual + botões simples de Voltar / Avançar / Confirmar.",
      },
      {
        zone: "Lateral Fixa: Resumo (4 col)",
        spec: "Valores sempre visíveis: Subtotal, Desconto, Frete, Total Líquido e checklist fiscal.",
      },
    ],
  },
  compras: {
    id: "compras",
    code: "FRENTE C",
    title: "C. Sugestão de Compras",
    subtitle:
      "O que está acabando, quanto comprar, de qual fornecedor e aprovação de pedido.",
    problem:
      "A tela antiga mostrava mais de 22 filtros no topo e uma tabela com 14 colunas cheias de siglas difíceis (VDA, MED, MC, MA, MV). Não ficava claro o que ia faltar no estoque, quem era o fornecedor nem se o pedido precisava de aprovação.",
    evidence:
      "Nas implantações de Compras, vi compradores exportando tudo para o Excel porque não conseguiam filtrar urgências e somar pedidos direto no sistema.",
    userNeed:
      "Bater o olho no que está acabando, comparar estoque atual com a venda mensal, ver fornecedor/prazo de entrega e enviar o pedido para aprovação sem sair da tela.",
    hypothesis:
      "Trocar os 22 filtros e siglas por botões diretos de urgência, nomes claros nas colunas e aprovação integrada deixa a reposição de estoque muito mais rápida e confiável.",
    alternatives: [
      {
        option: "Opção 01: Manter a tabela antiga e só colocar balões explicando as siglas",
        pros: "Fácil de implementar.",
        cons: "Continua lento passar o mouse sigla por sigla e não destaca o que está prestes a acabar.",
        chosen: false,
      },
      {
        option: "Opção 02: Gerar compras 100% no automático sem tela de revisão",
        pros: "Menos cliques.",
        cons: "Não funciona em autopeças: o comprador precisa negociar lote e ajustar quantidades antes de fechar.",
        chosen: false,
      },
      {
        option: "Opção 03: Filtros de Urgência + Tabela Clara com Fornecedor + Aprovação na Tela",
        pros: "Mostra em 1 clique o que dura menos de 7 dias, traz fornecedor e prazo na linha, permite editar quantidades e já controla a aprovação por valor.",
        cons: "Exigiu reunir dados de estoque, vendas e fornecedor na mesma listagem.",
        chosen: true,
      },
    ],
    decision:
      "Seguir com a Opção 03: destacar primeiro o risco de falta de peça, mostrar dados completos do fornecedor na linha e integrar o pedido de aprovação no topo.",
    solution:
      "Painel de compras com filtro rápido de itens críticos (< 7 dias), avisos claros de duração do estoque, fornecedor com prazo de entrega, quantidade editável e botão de aprovação automática ou gerencial.",
    validationCriteria: [
      "Filtrar em 1 clique itens para menos de 7 dias ou abaixo do estoque mínimo.",
      "Mostrar na mesma linha: estoque livre, mínimo, venda mensal, fornecedor, prazo e custo.",
      "Recalcular o total da compra na hora ao mudar qualquer quantidade.",
      "Indicar automaticamente quando o valor total exige aprovação da gerência (> R$ 25 mil).",
    ],
    outcomes: {
      proven:
        "Fluxo de reposição documentado e padrões de tabela e avisos de urgência entregues no Figma.",
      qualitative:
        "Compradores pararam de depender tanto de planilhas paralelas nos treinamentos e entenderam o cálculo com facilidade.",
      projectGoal:
        "Meta do projeto: evitar falta das peças mais vendidas e acelerar a aprovação de compras.",
    },
    asIsFlow: [
      "1. Comprador preenche dezenas de filtros técnicos no topo",
      "2. Tenta ler colunas com siglas sem destaque para o que é urgente",
      "3. Abre outra tela para descobrir fornecedor e prazo de entrega",
      "4. Soma valores fora do sistema para pedir aprovação ao gestor",
    ],
    toBeFlow: [
      "1. Clica em 'Críticos (< 7 dias)' para ver o que precisa comprar hoje",
      "2. Confere na mesma linha estoque, giro mensal, fornecedor e prazo",
      "3. Ajusta a quantidade sugerida vendo o valor total atualizar na hora",
      "4. Envia a Ordem de Compra direto para aprovação conforme o valor",
    ],
    wireframeBlocks: [
      {
        zone: "Barra Superior: Urgência e Aprovação (12 col)",
        spec: "Esquerda: botões rápidos (Todos / Acabando < 7d / Abaixo do Mínimo). Direita: valor total e botão de Aprovação.",
      },
      {
        zone: "Tabela Principal Clara (12 col)",
        spec: "Colunas diretas: Peça | Estoque vs. Mínimo | Duração | Fornecedor e Prazo | Qtd. Sugerida | Subtotal.",
      },
      {
        zone: "Resumo de Regras (12 col)",
        spec: "Explicação simples do status da aprovação da Ordem de Compra.",
      },
    ],
  },
};

export default function ErpEnterpriseCaseStudy({
  caseStudy,
  nextCase,
  prevCase,
}: ErpEnterpriseCaseStudyProps) {
  const [activeNav, setActiveNav] = useState("s01-overview");
  const [selectedFront, setSelectedFront] = useState<FrontKey>("balcao");
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -124;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const navItems = [
    { id: "s01-overview", label: "01. Overview" },
    { id: "s02-business", label: "02. Business Context" },
    { id: "s03-role", label: "03. My Role" },
    { id: "s04-challenge", label: "04. The Challenge" },
    { id: "s05-discovery", label: "05. Discovery & Research" },
    { id: "s06-problem", label: "06. Problem Definition" },
    { id: "s07-ia", label: "07. Info Architecture" },
    { id: "s08-decisions", label: "08. Design Decisions" },
    { id: "s09-ui", label: "09. UI & Prototyping" },
    { id: "s10-ds", label: "10. Design System" },
    { id: "s11-qa", label: "11. Validation & QA" },
    { id: "s12-results", label: "12. Results & Learnings" },
  ];

  const activeFront = THREE_FRONTS_PT[selectedFront];

  const processSteps = [
    {
      num: "01",
      stage: "Discovery",
      realAction:
        "Vivência em mais de 15 implantações reais de ERP, ouvindo clientes e suporte no setor de autopeças.",
    },
    {
      num: "02",
      stage: "Problem Framing",
      realAction:
        "Organização dos feedbacks recebidos para focar onde doía mais: Balcão, Fechamento e Compras.",
    },
    {
      num: "03",
      stage: "Information Architecture",
      realAction:
        "Reorganização dos fluxos para mostrar primeiro os campos principais, sem perder nenhuma regra fiscal obrigatória.",
    },
    {
      num: "04",
      stage: "Wireframes",
      realAction:
        "Rascunhos rápidos de tela para alinhar a ordem das informações com produto e desenvolvimento.",
    },
    {
      num: "05",
      stage: "UI Design",
      realAction:
        "Desenho das interfaces finais no Figma com leitura limpa e componentes reaproveitáveis.",
    },
    {
      num: "06",
      stage: "Prototyping",
      realAction:
        "Protótipos clicáveis no Figma e simulações em código (React/TypeScript) para testar o uso real.",
    },
    {
      num: "07",
      stage: "Validation",
      realAction:
        "Validação das soluções com clientes e acompanhamento direto durante treinamentos.",
    },
    {
      num: "08",
      stage: "Delivery & QA",
      realAction:
        "Definição de critérios de aceite e testes práticos de qualidade (QA) antes de liberar a atualização.",
    },
  ];

  return (
    <article className="bg-[#F6F9F7] text-[#111A16] min-h-screen font-sans antialiased">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-[#D8E3DD] bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-12 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#51635B]">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-[#2B3933] hover:text-[#0A7B64] font-medium transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEn ? "Back to projects" : "Voltar para projetos"}</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-[#E3F3EE] text-[#0A7B64] border border-[#0A7B64]/30 font-semibold rounded-sm">
              CASE REAL • ALFA SOFTWARE
            </span>
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-[#F6F9F7] text-[#2B3933] border border-[#D8E3DD] font-semibold rounded-sm">
              RECONSTRUÇÃO CONCEITUAL (NDA-SAFE)
            </span>
            <span className="text-[#111A16] font-bold">[{caseStudy.number}]</span>
          </div>
        </div>
      </div>

      {/* Sticky 12-Section Navigation */}
      <nav
        aria-label="Navegação das seções do case ALFA ERP"
        className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-[#D8E3DD] py-2.5 px-6 sm:px-8 overflow-x-auto scrollbar-none shadow-2xs"
      >
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-[11px] font-mono min-w-max">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`px-2.5 py-1.5 rounded-sm transition-colors ${
                activeNav === item.id
                  ? "bg-[#0A7B64] text-white font-semibold"
                  : "text-[#2B3933] hover:text-[#0A7B64] hover:bg-[#ECF3EF]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* =================================================================== */}
      {/* 01. PROJECT OVERVIEW                                                */}
      {/* =================================================================== */}
      <section
        id="s01-overview"
        className="scroll-mt-28 pt-14 pb-16 border-b border-[#D8E3DD] bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#E3F3EE] border border-[#0A7B64]/25 text-[#0A7B64] font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>01. Overview // ALFA Software • ERP Autopeças</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-semibold tracking-tight text-[#111A16] leading-[1.08]">
              ALFA ERP
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-medium text-[#2B3933] pt-2 leading-snug">
                Evolução da experiência de um sistema de gestão para o setor de autopeças
              </span>
            </h1>

            <div className="space-y-3 text-base sm:text-lg text-[#2B3933] leading-relaxed pt-1">
              <p>
                O ALFA ERP é um sistema de gestão empresarial especializado no segmento de autopeças, feito para apoiar as rotinas comerciais e administrativas de distribuidoras, lojas e oficinas.
              </p>
              <p>
                Na ALFA Software, participei da evolução prática desse produto: estruturando funcionalidades, organizando fluxos, desenhando telas no Figma e validando cada entrega com clientes e desenvolvedores.
              </p>
            </div>
          </div>

          {/* Summary Grid: Role, Approach, Scope & Results */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Meu Papel */}
            <div className="lg:col-span-5 p-6 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#0A7B64] font-bold block">
                Meu Papel: Product Designer
              </span>
              <p className="text-xs sm:text-sm text-[#111A16] leading-relaxed">
                Participei de toda a evolução das funcionalidades, do levantamento aos testes:
              </p>
              <ul className="space-y-2 text-xs text-[#2B3933]">
                {[
                  "Análise de requisitos e regras do negócio.",
                  "Organização das informações na tela.",
                  "Mapeamento de fluxos de usuário.",
                  "Criação de rascunhos (wireframes).",
                  "Protótipos e interfaces finais no Figma.",
                  "Validação das telas com clientes.",
                  "Testes de qualidade (QA).",
                  "Acompanhamento junto aos desenvolvedores.",
                ].map((resp) => (
                  <li key={resp} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A7B64] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Abordagem, Escopo & Resultados */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              <div className="p-6 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#0A7B64] font-bold block">
                  Como atuei
                </span>
                <p className="text-xs sm:text-sm text-[#2B3933] leading-relaxed">
                  Meu papel era ligar três pontas: o que o usuário precisa para trabalhar rápido, o que a regra fiscal exige e o que é viável construir com a equipe técnica.
                </p>
              </div>

              <div className="p-6 rounded-sm bg-[#E3F3EE]/55 border border-[#0A7B64]/30 space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#0A7B64] font-bold block">
                  Escopo: 3 Frentes do Sistema
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-semibold text-[#111A16]">
                  <div className="p-3 bg-white border border-[#D8E3DD] rounded-sm">
                    1. Balcão e pesquisa de vendas
                  </div>
                  <div className="p-3 bg-white border border-[#D8E3DD] rounded-sm">
                    2. Fechamento de pedidos
                  </div>
                  <div className="p-3 bg-white border border-[#D8E3DD] rounded-sm">
                    3. Sugestão de compras
                  </div>
                </div>
                <p className="text-xs text-[#2B3933] leading-relaxed">
                  Cada área atende uma etapa importante da empresa: vender rápido, faturar sem erros e repor o estoque na hora certa.
                </p>
              </div>

              <div className="p-5 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-1.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[#0A7B64] font-bold block">
                  Sobre os Resultados
                </span>
                <p className="text-xs sm:text-sm text-[#2B3933] leading-relaxed">
                  Apresento abaixo as entregas reais feitas, as melhorias observadas no uso com clientes e os critérios validados com o time.
                </p>
              </div>
            </div>
          </div>

          {/* Clear & Friendly NDA Banner */}
          <div className="p-5 rounded-sm bg-[#E3F3EE]/65 border border-[#0A7B64]/30 flex items-start gap-3 text-xs text-[#111A16]">
            <ShieldCheck className="w-5 h-5 text-[#0A7B64] shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <strong className="font-mono uppercase tracking-wider text-[#0A7B64] block">
                Sigilo Profissional (NDA) e Telas Ilustrativas:
              </strong>
              <p>
                Por respeito ao sigilo da ALFA Software e de seus clientes, não exponho prints reais nem dados financeiros. As telas e comparadores desta página são <strong>reconstruções conceituais com dados fictícios de autopeças</strong>, criadas para mostrar com clareza os problemas reais e as soluções aplicadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02. BUSINESS CONTEXT                                                */}
      {/* =================================================================== */}
      <section
        id="s02-business"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-[#F6F9F7]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              02 // Contexto do Negócio
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Como funciona a rotina de uma empresa de autopeças
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              Vender autopeças é bem diferente de um comércio comum: existem milhares de itens parecidos, códigos diferentes para a mesma peça e muitas regras de impostos. Se a tela for confusa, o balcão trava.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                tag: "PEÇAS E APLICAÇÕES",
                title: "Muitos códigos para o mesmo item",
                desc: "O cliente pode pedir pelo código da loja, pelo número original da montadora (OEM), por uma marca similar ou pelo modelo/ano do veículo.",
                impact: "A busca precisa aceitar qualquer um desses termos.",
              },
              {
                tag: "RITMO DE BALCÃO",
                title: "Atendimento rápido",
                desc: "O vendedor atende balcão, telefone e WhatsApp ao mesmo tempo. Ele precisa bater o olho e saber se tem a peça livre e qual é o preço.",
                impact: "Telas cheias demais atrasam a venda.",
              },
              {
                tag: "IMPOSTOS E REGRAS",
                title: "Nota fiscal sem erro",
                desc: "Cada venda exige conferir limite de crédito, desconto permitido e códigos fiscais (NCM, CFOP, Substituição Tributária).",
                impact: "Avisar erros antes de emitir evita retrabalho.",
              },
              {
                tag: "CONTROLE DE ESTOQUE",
                title: "Comprar na hora certa",
                desc: "O comprador precisa repor rápido as peças que mais saem sem deixar dinheiro parado em itens de pouca venda.",
                impact: "A tabela precisa destacar o que está acabando.",
              },
            ].map((card) => (
              <div
                key={card.tag}
                className="p-6 bg-white border border-[#D8E3DD] rounded-sm flex flex-col justify-between space-y-4 shadow-2xs"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0A7B64] px-2 py-0.5 bg-[#E3F3EE] rounded-sm inline-block">
                    {card.tag}
                  </span>
                  <h3 className="text-base font-semibold text-[#111A16]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#2B3933] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <p className="pt-3 border-t border-[#ECF3EF] text-[11px] font-mono text-[#111A16]">
                  {card.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03. MY ROLE & RESPONSIBILITIES                                      */}
      {/* =================================================================== */}
      <section
        id="s03-role"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              03 // Minha Evolução no Projeto
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              De quem implantava o sistema no cliente para quem projeta a experiência
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              Ter vivido dois papéis dentro da ALFA Software fez toda a diferença: primeiro aprendi cada regra de negócio implantando o ERP nas empresas e, desde 2023, uso essa bagagem como Product Designer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 p-6 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-4">
              <div className="flex items-center justify-between border-b border-[#D8E3DD] pb-3">
                <span className="text-xs font-mono font-bold text-[#51635B]">
                  FASE 01 • 2020 - 2023
                </span>
                <Briefcase className="w-4 h-4 text-[#0A7B64]" />
              </div>
              <h3 className="text-lg font-semibold text-[#111A16]">
                Analista de Negócios ERP
              </h3>
              <ul className="space-y-2 text-xs text-[#2B3933] leading-relaxed">
                <li>• Participei de <strong>mais de 15 implantações completas</strong> em lojas e distribuidoras de autopeças.</li>
                <li>• Criei um <strong>modelo prático de coleta de feedbacks</strong> que virou padrão oficial na empresa.</li>
                <li>• Produzi manuais visuais e apoiei clientes em Compras, Vendas, Estoque e Financeiro.</li>
              </ul>
            </div>

            <div className="lg:col-span-4 p-6 rounded-sm bg-[#E3F3EE]/50 border-2 border-[#0A7B64] space-y-4">
              <div className="flex items-center justify-between border-b border-[#0A7B64]/25 pb-3">
                <span className="text-xs font-mono font-bold text-[#0A7B64]">
                  FASE 02 • 2023 - ATUAL
                </span>
                <LayoutTemplate className="w-4 h-4 text-[#0A7B64]" />
              </div>
              <h3 className="text-lg font-semibold text-[#111A16]">
                Product Designer
              </h3>
              <ul className="space-y-2 text-xs text-[#111A16] leading-relaxed">
                <li>• Conversas com usuários, observação de uso real e testes de usabilidade.</li>
                <li>• Organização de fluxos, rascunhos e telas finais no Figma.</li>
                <li>• Criação da <strong>biblioteca de componentes (Design System)</strong> do produto.</li>
                <li>• Escrita de critérios de aceite e <strong>testes funcionais (QA)</strong> antes de publicar.</li>
              </ul>
            </div>

            <div className="lg:col-span-4 p-6 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-4">
              <div className="flex items-center justify-between border-b border-[#D8E3DD] pb-3">
                <span className="text-xs font-mono font-bold text-[#0A7B64]">
                  TRABALHO EM EQUIPE
                </span>
                <Users className="w-4 h-4 text-[#0A7B64]" />
              </div>
              <h3 className="text-lg font-semibold text-[#111A16]">
                Parceria no Dia a Dia
              </h3>
              <ul className="space-y-2 text-xs text-[#2B3933] leading-relaxed">
                <li>• <strong>Com Produto e Negócio:</strong> definição de prioridades e regras fiscais/comerciais.</li>
                <li>• <strong>Com Desenvolvedores:</strong> alinhamento técnico, APIs e revisão de estados de erro.</li>
                <li>• <strong>Com QA e Suporte:</strong> bateria de testes e acompanhamento pós-lançamento.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 04. THE CHALLENGE                                                   */}
      {/* =================================================================== */}
      <section
        id="s04-challenge"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-[#F6F9F7]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              04 // O Desafio Principal
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Deixar as telas simples sem tirar nenhum recurso fiscal importante
            </h2>
          </div>

          <div className="p-6 sm:p-8 bg-white border-l-4 border-l-[#0A7B64] border border-[#D8E3DD] rounded-sm space-y-6 shadow-2xs">
            <p className="text-base sm:text-lg text-[#111A16] font-medium leading-relaxed">
              &ldquo;Como simplificar três telas pesadas do ERP (Balcão de Vendas, Fechamento de Pedido e Sugestão de Compras) para que funcionários novos aprendam rápido, sem atrapalhar quem já usa o sistema há anos e sem quebrar nenhuma regra de impostos?&rdquo;
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#ECF3EF] text-xs">
              <div className="p-4 bg-[#F6F9F7] rounded-sm border border-[#D8E3DD] space-y-1">
                <span className="font-mono font-bold text-[#0A7B64] block">
                  CUIDADO 01 • REGRAS FISCAIS INTACTAS
                </span>
                <p className="text-[#2B3933]">
                  Todos os dados exigidos para emitir nota fiscal (NCM, CEST, CFOP, impostos) precisavam continuar acessíveis.
                </p>
              </div>
              <div className="p-4 bg-[#F6F9F7] rounded-sm border border-[#D8E3DD] space-y-1">
                <span className="font-mono font-bold text-[#0A7B64] block">
                  CUIDADO 02 • RESPEITO A QUEM JÁ USA
                </span>
                <p className="text-[#2B3933]">
                  Manter atalhos rápidos para veteranos, mas limpar a poluição visual que assustava novatos.
                </p>
              </div>
              <div className="p-4 bg-[#F6F9F7] rounded-sm border border-[#D8E3DD] space-y-1">
                <span className="font-mono font-bold text-[#0A7B64] block">
                  CUIDADO 03 • EVOLUÇÃO POR ETAPAS
                </span>
                <p className="text-[#2B3933]">
                  Criar componentes reutilizáveis para entregar as melhorias junto com a engenharia de forma gradual e segura.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 05. DISCOVERY & RESEARCH                                            */}
      {/* =================================================================== */}
      <section
        id="s05-discovery"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              05 // Pesquisa e Descoberta
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Como descobrimos o que precisava mudar
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              As melhorias vieram da observação real de clientes trabalhando no sistema durante implantações, treinamentos e atendimentos de suporte.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "FONTE 01",
                title: "Observação em 15+ Implantações",
                desc: "Sentar ao lado de vendedores, caixas e compradores no dia da virada do sistema mostrou exatamente onde eles hesitavam.",
              },
              {
                step: "FONTE 02",
                title: "Modelo Oficial de Feedbacks",
                desc: "Organizei um método simples para registrar e separar pedidos e dores de clientes por módulo, adotado oficialmente pelo time.",
              },
              {
                step: "FONTE 03",
                title: "O que é rotina vs. exceção",
                desc: "Conversando com os usuários, separamos os campos usados em 90% das vendas daqueles usados só em casos fiscais específicos.",
              },
              {
                step: "FONTE 04",
                title: "Troca com o Suporte",
                desc: "Mapeamos as dúvidas campeãs de chamados: estoque reservado, notas rejeitadas e siglas difíceis na tela de compras.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-3"
              >
                <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#E3F3EE] text-[#0A7B64] rounded-sm inline-block">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#111A16]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#2B3933] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 06. PROBLEM DEFINITION (AS 3 FRENTES)                               */}
      {/* =================================================================== */}
      <section
        id="s06-problem"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-[#F6F9F7]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              06 // Problemas Priorizados: As 3 Frentes
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Três rotinas principais organizadas de forma independente
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              Dividimos a evolução nas três áreas que movem o dia a dia da loja: <strong>Vender no Balcão (A)</strong>, <strong>Fechar o Pedido (B)</strong> e <strong>Repor o Estoque (C)</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {Object.values(THREE_FRONTS_PT).map((front) => (
              <div
                key={front.id}
                className="p-6 sm:p-7 bg-white border border-[#D8E3DD] rounded-sm flex flex-col justify-between space-y-5 shadow-2xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#ECF3EF] pb-3">
                    <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#E3F3EE] text-[#0A7B64] rounded-sm">
                      {front.code}
                    </span>
                    <AlertTriangle className="w-4 h-4 text-[#B45309]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#111A16]">
                    {front.title}
                  </h3>
                  <p className="text-xs text-[#51635B] leading-relaxed">
                    {front.subtitle}
                  </p>
                  <div className="p-3.5 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#92400E] font-bold block">
                      O que atrapalhava:
                    </span>
                    <p className="text-xs text-[#2B3933] leading-relaxed">
                      {front.problem}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECF3EF] space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#0A7B64] font-bold block">
                    O que o usuário precisava:
                  </span>
                  <p className="text-xs text-[#111A16] leading-relaxed">
                    {front.userNeed}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 07. INFORMATION ARCHITECTURE & REAL PROCESS                         */}
      {/* =================================================================== */}
      <section
        id="s07-ia"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              07 // Organização dos Fluxos e Processo
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Nosso processo prático e o Antes vs. Depois de cada caminho
            </h2>
          </div>

          {/* 8 Real Stages */}
          <div className="p-6 sm:p-8 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8E3DD] pb-3 text-xs font-mono">
              <span className="text-[#0A7B64] font-bold uppercase tracking-wider">
                Etapas reais que segui na ALFA Software
              </span>
              <span className="text-[#51635B]">
                Discovery → Priorização → Fluxos → Wireframes → UI → Protótipo → Validação → Entrega
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {processSteps.map((p) => (
                <div
                  key={p.num}
                  className="p-4 bg-white border border-[#D8E3DD] rounded-sm space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="px-2 py-0.5 bg-[#0A7B64] text-white font-bold rounded-sm">
                      {p.num}
                    </span>
                    <span className="font-semibold text-[#111A16]">{p.stage}</span>
                  </div>
                  <p className="text-xs text-[#2B3933] leading-relaxed">
                    {p.realAction}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* As-Is vs To-Be Flows */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg sm:text-xl font-semibold text-[#111A16]">
                Como era o caminho vs. Como ficou (escolha a frente):
              </h3>
              <div className="flex flex-wrap gap-2">
                {(["balcao", "fechamento", "compras"] as FrontKey[]).map((fk) => (
                  <button
                    key={fk}
                    type="button"
                    onClick={() => setSelectedFront(fk)}
                    className={`px-3.5 py-2 text-xs font-mono rounded-sm border transition-colors ${
                      selectedFront === fk
                        ? "bg-[#0A7B64] text-white border-[#0A7B64] font-semibold"
                        : "bg-[#F6F9F7] text-[#2B3933] border-[#D8E3DD] hover:border-[#0A7B64]"
                    }`}
                  >
                    {THREE_FRONTS_PT[fk].title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-4">
                <div className="flex items-center justify-between border-b border-[#D8E3DD] pb-3">
                  <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#FEF3C7] text-[#92400E] rounded-sm">
                    COMO ERA ANTES • {activeFront.code}
                  </span>
                  <span className="text-xs font-mono text-[#51635B]">
                    Caminho cansativo
                  </span>
                </div>
                <div className="space-y-2.5 text-xs">
                  {activeFront.asIsFlow.map((step) => (
                    <div
                      key={step}
                      className="p-3 bg-white border border-[#D8E3DD] rounded-sm text-[#2B3933]"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-sm bg-white border-2 border-[#0A7B64] space-y-4 shadow-2xs">
                <div className="flex items-center justify-between border-b border-[#ECF3EF] pb-3">
                  <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-[#E3F3EE] text-[#0A7B64] rounded-sm">
                    COMO FICOU DEPOIS • {activeFront.code}
                  </span>
                  <span className="text-xs font-mono text-[#0A7B64] font-semibold">
                    Mais direto e seguro
                  </span>
                </div>
                <div className="space-y-2.5 text-xs">
                  {activeFront.toBeFlow.map((step) => (
                    <div
                      key={step}
                      className="p-3 bg-[#E3F3EE]/50 border border-[#0A7B64]/30 rounded-sm text-[#111A16] font-medium"
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 08. DESIGN DECISIONS (9 POINTS)                                     */}
      {/* =================================================================== */}
      <section
        id="s08-decisions"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-[#F6F9F7]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              08 // Decisões de Design
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Por que escolhemos cada solução (passo a passo)
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              Para cada frente (<strong>Balcão</strong>, <strong>Fechamento</strong> e <strong>Compras</strong>), avaliamos opções diferentes antes de bater o martelo na melhor escolha.
            </p>
          </div>

          <div className="space-y-10">
            {Object.values(THREE_FRONTS_PT).map((front) => (
              <div
                key={front.id}
                className="bg-white border border-[#D8E3DD] rounded-sm overflow-hidden shadow-sm"
              >
                <div className="bg-[#111A16] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono text-[#13E1BC] uppercase tracking-wider block">
                      {front.code} • RACIONAL DA DECISÃO
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold">
                      {front.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-neutral-300">
                    {front.subtitle}
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  {/* Points 1 to 4 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
                      <span className="font-mono font-bold text-[#92400E] uppercase block">
                        1. Problema Identificado
                      </span>
                      <p className="text-[#2B3933] leading-relaxed">{front.problem}</p>
                    </div>
                    <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
                      <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                        2. Evidência Disponível
                      </span>
                      <p className="text-[#2B3933] leading-relaxed">{front.evidence}</p>
                    </div>
                    <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
                      <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                        3. Necessidade do Usuário
                      </span>
                      <p className="text-[#2B3933] leading-relaxed">{front.userNeed}</p>
                    </div>
                    <div className="p-4 bg-[#E3F3EE]/55 border border-[#0A7B64]/30 rounded-sm space-y-1.5">
                      <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                        4. Hipótese de Melhoria
                      </span>
                      <p className="text-[#111A16] leading-relaxed">{front.hypothesis}</p>
                    </div>
                  </div>

                  {/* Point 5: Alternatives */}
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#111A16] block">
                      5. Alternativas Consideradas
                    </span>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                      {front.alternatives.map((alt) => (
                        <div
                          key={alt.option}
                          className={`p-4 rounded-sm border space-y-2 ${
                            alt.chosen
                              ? "bg-[#E3F3EE]/60 border-2 border-[#0A7B64]"
                              : "bg-[#F6F9F7] border-[#D8E3DD]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-[#111A16]">
                              {alt.option}
                            </span>
                            <span
                              className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-sm shrink-0 ${
                                alt.chosen
                                  ? "bg-[#0A7B64] text-white"
                                  : "bg-white text-[#51635B] border border-[#CBD8D1]"
                              }`}
                            >
                              {alt.chosen ? "ESCOLHIDA ✓" : "DESCARTADA"}
                            </span>
                          </div>
                          <p className="text-[#2B3933]">
                            <strong className="text-[#0A7B64]">Ponto bom:</strong> {alt.pros}
                          </p>
                          <p className="text-[#2B3933]">
                            <strong className="text-[#92400E]">Ponto fraco:</strong> {alt.cons}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Points 6, 7, 8 */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
                      <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                        6. Decisão Tomada
                      </span>
                      <p className="text-[#111A16] leading-relaxed">{front.decision}</p>
                    </div>
                    <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
                      <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                        7. Solução Projetada
                      </span>
                      <p className="text-[#2B3933] leading-relaxed">{front.solution}</p>
                    </div>
                    <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1.5">
                      <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                        8. Critérios de Validação
                      </span>
                      <ul className="space-y-1 text-[#2B3933]">
                        {front.validationCriteria.map((vc) => (
                          <li key={vc}>• {vc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Point 9: Outcomes */}
                  <div className="p-4 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#111A16] block">
                      9. Resultado Observado ou Esperado
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 bg-white border border-[#D8E3DD] rounded-sm space-y-1">
                        <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#E3F3EE] text-[#0A7B64] rounded-sm inline-block">
                          O QUE FOI ENTREGUE
                        </span>
                        <p className="text-[#2B3933] pt-1">{front.outcomes.proven}</p>
                      </div>
                      <div className="p-3 bg-white border border-[#D8E3DD] rounded-sm space-y-1">
                        <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#FEF3C7] text-[#92400E] rounded-sm inline-block">
                          MELHORIA VISTA NA PRÁTICA
                        </span>
                        <p className="text-[#2B3933] pt-1">{front.outcomes.qualitative}</p>
                      </div>
                      <div className="p-3 bg-white border border-[#D8E3DD] rounded-sm space-y-1">
                        <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#F6F9F7] text-[#51635B] border border-[#CBD8D1] rounded-sm inline-block">
                          META DO PROJETO / NDA
                        </span>
                        <p className="text-[#2B3933] pt-1">{front.outcomes.projectGoal}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 09. UI DESIGN & PROTOTYPING                                         */}
      {/* =================================================================== */}
      <section
        id="s09-ui"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              09 // Rascunhos e Protótipo Interativo
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Dos rascunhos de estrutura ao comparador Antes / Depois
            </h2>
            <p className="text-sm sm:text-base text-[#2B3933] leading-relaxed">
              Teste abaixo como cada tela funcionava antes e como ficou depois da reorganização (usando dados fictícios de autopeças).
            </p>
          </div>

          {/* Wireframes */}
          <div className="p-6 sm:p-8 rounded-sm bg-[#F6F9F7] border border-[#D8E3DD] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8E3DD] pb-3 text-xs font-mono">
              <span className="text-[#0A7B64] font-bold uppercase tracking-wider">
                Passo 01 • Estrutura das Telas (Wireframes)
              </span>
              <span className="text-[#51635B]">
                Como dividimos os espaços antes de aplicar as cores finais
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {Object.values(THREE_FRONTS_PT).map((front) => (
                <div
                  key={front.id}
                  className="p-5 bg-white border border-dashed border-[#51635B] rounded-sm space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-[#111A16]">
                      ESTRUTURA // {front.code}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 bg-[#ECF3EF] text-[#0A7B64] rounded-sm">
                      12 Colunas
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    {front.wireframeBlocks.map((wb) => (
                      <div
                        key={wb.zone}
                        className="p-3 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-1"
                      >
                        <span className="font-mono text-[10px] font-bold text-[#0A7B64] block">
                          [{wb.zone}]
                        </span>
                        <p className="text-[11px] text-[#2B3933] leading-snug">
                          {wb.spec}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Comparator */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[#0A7B64] font-bold uppercase tracking-wider">
                Passo 02 • Protótipo Navegável (Compare o Antes e o Depois)
              </span>
              <span className="text-[#51635B]">
                Clique nas 3 abas, simule avisos fiscais no Fechamento e aprove pedidos em Compras
              </span>
            </div>

            <ErpBeforeAfterShowcase />
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 10. DESIGN SYSTEM & INTERFACE STATES                                */}
      {/* =================================================================== */}
      <section
        id="s10-ds"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-[#F6F9F7]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              10 // Design System na Prática
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Padrões visuais, cores com significado claro e atalhos de teclado
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-[#D8E3DD] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#ECF3EF] pb-3">
                <span className="text-xs font-mono font-bold text-[#0A7B64] uppercase">
                  01. Leitura Fácil de Números
                </span>
                <Sliders className="w-4 h-4 text-[#0A7B64]" />
              </div>
              <p className="text-xs text-[#2B3933] leading-relaxed">
                Usamos <strong>Inter</strong> para textos gerais e <strong>JetBrains Mono</strong> para alinhar códigos de peças, impostos, quantidades e preços nas tabelas.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#D8E3DD] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#ECF3EF] pb-3">
                <span className="text-xs font-mono font-bold text-[#0A7B64] uppercase">
                  02. Cores que Ajudam a Decidir
                </span>
                <LayoutTemplate className="w-4 h-4 text-[#0A7B64]" />
              </div>
              <p className="text-xs text-[#2B3933] leading-relaxed">
                Cada cor tem um motivo claro: <strong>Verde</strong> para estoque livre e nota validada; <strong>Amarelo</strong> para itens com reserva ou pedido de alçada; <strong>Vermelho</strong> para falta de peça ou erro fiscal.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#D8E3DD] rounded-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#ECF3EF] pb-3">
                <span className="text-xs font-mono font-bold text-[#0A7B64] uppercase">
                  03. Todos os Estados Previstos
                </span>
                <Package className="w-4 h-4 text-[#0A7B64]" />
              </div>
              <p className="text-xs text-[#2B3933] leading-relaxed">
                Entregamos no Figma a tela preenchida e também todos os estados de <strong>carregamento</strong>, <strong>sem resultados</strong>, <strong>erro fiscal</strong> e <strong>aguardando gerente</strong>.
              </p>
            </div>
          </div>

          {/* Live Component Board */}
          <div className="p-6 sm:p-8 bg-white border border-[#D8E3DD] rounded-sm space-y-6 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECF3EF] pb-3 text-xs font-mono">
              <span className="text-[#0A7B64] font-bold uppercase tracking-wider">
                Exemplos dos Componentes, Avisos e Atalhos
              </span>
              <span className="text-[#51635B]">
                Etiquetas de Estoque • Campos Validados • Teclas Rápidas
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
              <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-3">
                <span className="font-mono text-[11px] font-bold text-[#111A16] uppercase block">
                  A. Etiquetas de Estoque
                </span>
                <div className="space-y-2 font-mono text-[11px]">
                  <div className="flex items-center justify-between p-2 bg-white border border-[#D8E3DD] rounded-sm">
                    <span className="px-2 py-0.5 bg-[#E3F3EE] text-[#0A7B64] border border-[#0A7B64]/30 font-bold rounded-sm">
                      15 LIVRES • CD-01
                    </span>
                    <span className="text-[#51635B]">Pronto p/ venda</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white border border-[#D8E3DD] rounded-sm">
                    <span className="px-2 py-0.5 bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40 font-bold rounded-sm">
                      3 LIVRES (2 RES.)
                    </span>
                    <span className="text-[#51635B]">Parte reservada</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white border border-[#D8E3DD] rounded-sm">
                    <span className="px-2 py-0.5 bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5] font-bold rounded-sm">
                      3 DIAS • URGENTE
                    </span>
                    <span className="text-[#51635B]">Comprar logo</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-3">
                <span className="font-mono text-[11px] font-bold text-[#111A16] uppercase block">
                  B. Avisos de Validação
                </span>
                <div className="space-y-2">
                  <div className="p-2 bg-white border-2 border-[#0A7B64] rounded-sm flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#111A16]">
                      NCM: 8708.93.00 • CFOP 5.405
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#0A7B64]">
                      TUDO CERTO ✓
                    </span>
                  </div>
                  <div className="p-2 bg-[#FEE2E2]/60 border border-[#DC2626] rounded-sm space-y-0.5">
                    <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#991B1B]">
                      <span>CEST: [ Em branco ]</span>
                      <span>PENDENTE</span>
                    </div>
                    <p className="text-[10px] text-[#991B1B]">
                      Preencha este código antes de enviar a nota.
                    </p>
                  </div>
                  <div className="p-2 bg-[#FEF3C7]/60 border border-[#D97706] rounded-sm space-y-0.5">
                    <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#92400E]">
                      <span>Desconto: 15% (Limite: 8%)</span>
                      <span>GERENTE</span>
                    </div>
                    <p className="text-[10px] text-[#92400E]">
                      Pede liberação rápida da gerência comercial.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-3">
                <span className="font-mono text-[11px] font-bold text-[#111A16] uppercase block">
                  C. Atalhos Rápidos no Balcão
                </span>
                <div className="space-y-2 text-[11px]">
                  {[
                    { key: "F2", action: "Ir direto para a barra de busca" },
                    { key: "F4", action: "Ver peças similares e outras filiais" },
                    { key: "Enter", action: "Colocar peça no carrinho" },
                    { key: "F9", action: "Avançar para fechar o pedido" },
                  ].map((kb) => (
                    <div
                      key={kb.key}
                      className="flex items-center justify-between gap-2 p-2 bg-white border border-[#D8E3DD] rounded-sm"
                    >
                      <kbd className="px-2 py-0.5 bg-[#111A16] text-white font-mono text-[10px] font-bold rounded-sm">
                        {kb.key}
                      </kbd>
                      <span className="text-[#2B3933] text-right">{kb.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 11. VALIDATION & QA                                                 */}
      {/* =================================================================== */}
      <section
        id="s11-qa"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              11 // Testes e Qualidade (QA)
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              Como testamos tudo com os desenvolvedores antes de lançar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="p-6 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-3">
              <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                Testes: Frente A (Balcão)
              </span>
              <ul className="space-y-2 text-[#2B3933] leading-relaxed">
                <li>• Buscar por código original ou modelo do carro traz a peça certa sem duplicar itens.</li>
                <li>• Se há 5 peças na loja e 5 reservadas, o sistema mostra 0 livre para evitar venda errada.</li>
                <li>• Adicionar pelo teclado mantém a pesquisa aberta para o próximo item.</li>
              </ul>
            </div>

            <div className="p-6 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-3">
              <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                Testes: Frente B (Fechamento)
              </span>
              <ul className="space-y-2 text-[#2B3933] leading-relaxed">
                <li>• Desconto acima do limite do vendedor trava o avanço e pede liberação do gerente.</li>
                <li>• Peça sem código fiscal obrigatório avisa na tela antes de tentar emitir a nota.</li>
                <li>• Trocar o tipo de frete atualiza o valor total na mesma hora.</li>
              </ul>
            </div>

            <div className="p-6 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-3">
              <span className="font-mono font-bold text-[#0A7B64] uppercase block">
                Testes: Frente C (Compras)
              </span>
              <ul className="space-y-2 text-[#2B3933] leading-relaxed">
                <li>• O filtro de urgência (&lt; 7 dias) mostra apenas peças que realmente vão acabar logo.</li>
                <li>• Mudar a quantidade recalcula o valor da linha e o total do pedido na hora.</li>
                <li>• Compras acima de R$ 25 mil mudam o botão para pedir aprovação da gerência.</li>
              </ul>
            </div>
          </div>

          {/* Given / When / Then Acceptance Criteria */}
          <div className="p-6 sm:p-8 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8E3DD] pb-3 text-xs font-mono">
              <span className="text-[#0A7B64] font-bold uppercase tracking-wider">
                Exemplos de Critérios de Aceite Entregues para Engenharia (Dado / Quando / Então)
              </span>
              <span className="text-[#51635B]">
                Documentação clara para evitar dúvidas no código
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
              {[
                {
                  code: "AC-01 • BALCÃO (RESERVA DE ESTOQUE)",
                  given: "DADO que a peça AP-2190-F tem 5 unidades na prateleira e 2 já reservadas",
                  when: "QUANDO o vendedor busca esse item no balcão",
                  then: "ENTÃO a tela deve mostrar '3 disp. (2 res.)' e não deixar vender mais de 3 sem consultar outra filial.",
                },
                {
                  code: "AC-02 • FECHAMENTO (AVISO FISCAL)",
                  given: "DADO que um pedido tem peça com Substituição Tributária mas está sem o código CEST",
                  when: "QUANDO o caixa chega no Passo 3 (Fiscal e Confirmação)",
                  then: "ENTÃO o botão de emitir nota fica travado e mostra o aviso NF-402 indicando onde corrigir.",
                },
                {
                  code: "AC-03 • COMPRAS (APROVAÇÃO POR VALOR)",
                  given: "DADO que o comprador ajusta as quantidades na tabela de compras",
                  when: "QUANDO o valor total do pedido passa de R$ 25.000,00",
                  then: "ENTÃO o botão muda automaticamente para 'Solicitar Aprovação Gerencial'.",
                },
              ].map((ac) => (
                <div
                  key={ac.code}
                  className="p-4 bg-white border border-[#D8E3DD] rounded-sm space-y-2"
                >
                  <span className="font-mono text-[11px] font-bold text-[#0A7B64] block border-b border-[#ECF3EF] pb-1.5">
                    {ac.code}
                  </span>
                  <p className="text-[#2B3933] leading-relaxed">{ac.given}</p>
                  <p className="text-[#2B3933] leading-relaxed">{ac.when}</p>
                  <p className="text-[#111A16] font-medium leading-relaxed">{ac.then}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 12. RESULTS & LEARNINGS                                             */}
      {/* =================================================================== */}
      <section
        id="s12-results"
        className="scroll-mt-28 py-20 border-b border-[#D8E3DD] bg-[#F6F9F7]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-widest block">
              12 // Resultados e Aprendizados
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#111A16]">
              O que entregamos na prática e o que aprendi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border-2 border-[#0A7B64] rounded-sm space-y-3 shadow-2xs">
              <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold bg-[#E3F3EE] text-[#0A7B64] rounded-sm inline-block uppercase">
                1. Entregas Reais Feitas
              </span>
              <ul className="space-y-2 text-xs text-[#111A16] leading-relaxed">
                <li>• <strong>Mais de 15 implantações de ERP</strong> acompanhadas de perto nos clientes.</li>
                <li>• <strong>Modelo oficial de organização de feedbacks</strong> criado por mim e usado pela equipe.</li>
                <li>• <strong>Biblioteca de componentes no Figma</strong> e guias visuais adotados no dia a dia.</li>
                <li>• Rotina de <strong>critérios de aceite e testes (QA)</strong> integrada com os desenvolvedores.</li>
              </ul>
            </div>

            <div className="p-6 bg-white border border-[#D8E3DD] rounded-sm space-y-3 shadow-2xs">
              <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold bg-[#FEF3C7] text-[#92400E] rounded-sm inline-block uppercase">
                2. Melhorias Vistas nos Clientes
              </span>
              <ul className="space-y-2 text-xs text-[#2B3933] leading-relaxed">
                <li>• Funcionários novos aprenderam a usar o balcão e o caixa mais rápido nos treinamentos.</li>
                <li>• Diminuíram as dúvidas sobre estoque reservado e sobre por que um pedido ficava bloqueado.</li>
                <li>• As entregas com os desenvolvedores ficaram mais alinhadas e com menos retrabalho.</li>
              </ul>
            </div>

            <div className="p-6 bg-white border border-[#D8E3DD] rounded-sm space-y-3 shadow-2xs">
              <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold bg-[#F6F9F7] text-[#51635B] border border-[#CBD8D1] rounded-sm inline-block uppercase">
                3. Transparência sobre Dados (NDA)
              </span>
              <p className="text-xs text-[#2B3933] leading-relaxed">
                Nosso foco foi agilizar orçamentos no balcão, evitar notas recusadas no fechamento e impedir falta de peças importantes no estoque.
              </p>
              <p className="text-[11px] font-mono text-[#0A7B64] pt-2 border-t border-[#ECF3EF]">
                [Por sigilo comercial (NDA), números internos e financeiros de clientes não são divulgados publicamente.]
              </p>
            </div>
          </div>

          {/* Key Learnings */}
          <div className="p-6 sm:p-8 bg-white border border-[#D8E3DD] rounded-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#0A7B64] font-semibold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Maiores Aprendizados</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#2B3933] leading-relaxed">
              <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm">
                <strong className="text-[#111A16] block mb-1">
                  1. Simplificar é mostrar cada campo no momento certo:
                </strong>
                Em um ERP, tirar um campo fiscal trava a empresa. O segredo é deixar 90% do uso diário limpo e abrir detalhes extras só quando necessário.
              </div>
              <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm">
                <strong className="text-[#111A16] block mb-1">
                  2. Ver o cliente usando na vida real muda tudo:
                </strong>
                Acompanhar implantações me mostrou problemas práticos de balcão e faturamento que nunca apareceriam apenas olhando uma tela parada.
              </div>
              <div className="p-4 bg-[#F6F9F7] border border-[#D8E3DD] rounded-sm">
                <strong className="text-[#111A16] block mb-1">
                  3. O trabalho só termina quando funciona em produção:
                </strong>
                Desenhar no Figma é metade do caminho; combinar regras claras e testar os erros junto com os devs é o que garante um bom produto.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#D8E3DD] bg-[#F6F9F7] p-6 sm:p-8 rounded-sm">
            <Link
              href={`/work/${prevCase.slug}`}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#2B3933] hover:text-[#0A7B64] font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                Anterior: [{prevCase.number}] {prevCase.title.split(":")[0]}
              </span>
            </Link>

            <Link
              href="/#projetos"
              className="text-xs font-mono uppercase tracking-widest text-[#0A7B64] font-semibold hover:underline"
            >
              [Voltar aos Projetos]
            </Link>

            <Link
              href={`/work/${nextCase.slug}`}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111A16] hover:text-[#0A7B64] font-semibold transition-colors"
            >
              <span>
                Próximo: [{nextCase.number}] {nextCase.title.split(":")[0]}
              </span>
              <ArrowRight className="w-4 h-4 text-[#0A7B64]" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
