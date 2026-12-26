import type { Locale } from "@/context/LanguageContext";
import type { FlowContent } from "./flow";

/**
 * SupplyHub: estudo autoral de compras B2B (cotação, comparação e aprovação).
 * Fornecedores, itens e valores do protótipo são fictícios.
 * Os números em "Como medir" são METAS de teste, não resultados.
 */

export type SupplyContent = FlowContent & {
  permissions: {
    title: string;
    intro: string;
    actions: string[];
    roles: { role: string; limit: string; can: boolean[] }[];
  };
};

const pt: SupplyContent = {
  kicker: "Web · Compras B2B",
  title: "SupplyHub",
  subtitle:
    "Uma plataforma de compras que coloca as propostas dos fornecedores lado a lado, mostra o custo final com frete e impostos e leva a escolha até a aprovação certa, sem planilha no meio.",
  meta: [
    { label: "Papel", value: "Product Designer (end-to-end)" },
    { label: "Plataforma", value: "Web · desktop" },
    { label: "Tipo", value: "Estudo autoral · 2024" },
    { label: "Entregas", value: "Benchmark, fluxo de compra, tabela comparativa, alçadas, protótipo em React" },
  ],
  badge: "Estudo autoral · Dados fictícios",
  transparency:
    "Estudo autoral. Fornecedores, itens e valores do protótipo são fictícios. Os números em “Como medir” são metas para um teste com compradores, não resultados.",
  nav: [
    { id: "resumo", label: "Resumo" },
    { id: "problema", label: "Problema" },
    { id: "benchmark", label: "Benchmark" },
    { id: "pessoas", label: "Pessoas" },
    { id: "enquadramento", label: "Enquadramento" },
    { id: "arquitetura", label: "Arquitetura" },
    { id: "decisoes", label: "Decisões" },
    { id: "prototipo", label: "Protótipo" },
    { id: "estados", label: "Estados" },
    { id: "medir", label: "Como medir" },
    { id: "aprendizados", label: "Aprendizados" },
  ],
  tldr: [
    {
      label: "Problema",
      text: "Cotações chegam por e-mail e PDF, cada uma num formato. O comprador copia tudo para uma planilha, soma frete e imposto na mão e pede aprovação por mensagem. O mais barato no preço muitas vezes é o mais caro no fim.",
    },
    {
      label: "Solução",
      text: "Um mapa de cotação que já calcula o custo total de cada proposta, destaca o melhor por item e pede justificativa quando a escolha não é a mais barata. A aprovação segue a alçada pelo valor e termina na ordem de compra.",
    },
    {
      label: "Meu papel",
      text: "Benchmark, fluxo de compra, regras de alçada e permissões, tabela comparativa, interface e protótipo funcional em React.",
    },
    {
      label: "Meta",
      text: "Comparar propostas sem exportar para planilha, aprovar no mesmo dia e ter toda escolha com o motivo registrado.",
    },
  ],
  problem: {
    eyebrow: "Problema",
    title: "O preço mais baixo nem sempre é a compra mais barata.",
    intro:
      "Parti de como uma compra recorrente costuma ser fechada em indústrias e distribuidoras. O trabalho de verdade não é negociar: é juntar, converter e explicar números que chegam espalhados.",
    journeyTitle: "Uma cotação, do pedido à ordem de compra",
    journey: [
      { step: "Setor pede reposição por e-mail" },
      { step: "Comprador pede cotação a 4 fornecedores", cost: "4 e-mails" },
      { step: "Propostas chegam em PDF, cada uma num formato", cost: "1 a 3 dias" },
      { step: "Valores copiados para planilha; frete e IPI somados à mão", cost: "Risco de erro" },
      { step: "Aprovação pedida por mensagem, sem o comparativo", cost: "Pedido parado" },
      { step: "Ordem de compra emitida sem registro do motivo", cost: "Auditoria difícil" },
    ],
    journeyNote: "Jornada composta a partir de rotinas de compras em empresas de médio porte.",
    insights: [
      {
        title: "Comparar preço unitário engana",
        body: "Frete, IPI e condição de pagamento mudam a ordem das propostas. Quem compara só o preço do item escolhe errado sem perceber.",
      },
      {
        title: "Quem aprova não tem o contexto",
        body: "Quem aprova recebe um valor e um nome de fornecedor. Sem ver as outras propostas e o motivo da escolha, pede mais informação ou segura o pedido.",
      },
      {
        title: "O motivo some depois da compra",
        body: "Três meses depois, ninguém lembra por que o fornecedor mais caro foi escolhido. O prazo menor fazia sentido, mas não ficou escrito.",
      },
    ],
  },
  benchmark: {
    eyebrow: "Benchmark",
    title: "O que já existe e onde pesa para uma empresa média.",
    intro:
      "Olhei as ferramentas de compras mais citadas e o que as empresas usam de fato no dia a dia. O foco foi o momento da comparação e da aprovação.",
    cols: { product: "Ferramenta", strong: "Faz bem", breaks: "Onde pesa" },
    rows: [
      {
        product: "E-mail + planilha",
        strong: "Flexível e sem custo de implantação.",
        breaks: "Cada proposta num formato, conta feita à mão e nenhum histórico da decisão.",
      },
      {
        product: "Módulo de compras do ERP",
        strong: "Já conectado a estoque e financeiro.",
        breaks: "Costuma registrar a compra depois da decisão; a comparação acontece fora dele.",
      },
      {
        product: "SAP Ariba",
        strong: "Processo completo de sourcing para grandes empresas.",
        breaks: "Implantação longa e pesada para uma compra recorrente de empresa média.",
      },
      {
        product: "Coupa",
        strong: "Controle de gastos e aprovações bem estruturados.",
        breaks: "Muitas configurações antes de o comprador ganhar tempo na primeira cotação.",
      },
      {
        product: "Mercado Eletrônico",
        strong: "Rede de fornecedores e cotação online no Brasil.",
        breaks: "Foco na rede e no portal; a explicação da escolha para quem aprova fica em segundo plano.",
      },
    ],
    takeaway:
      "Oportunidade: uma ferramenta leve que faça bem o meio do processo. Comparar pelo custo total, registrar o porquê e levar à aprovação certa.",
  },
  users: {
    eyebrow: "Pessoas",
    title: "Quem compra, quem aprova e quem paga.",
    intro: "Três perfis com interesses diferentes sobre a mesma compra.",
    labels: { moment: "Momento", need: "Precisa", pain: "Trava em" },
    personas: [
      {
        name: "Lucas, 35",
        role: "Comprador",
        moment: "Fechando a reposição mensal de embalagens com 4 fornecedores.",
        need: "Comparar propostas no mesmo formato e mostrar por que escolheu uma.",
        pain: "Copiar valores de PDFs diferentes e refazer a conta quando um fornecedor muda o frete.",
      },
      {
        name: "Bruno, 41",
        role: "Gerente de compras",
        moment: "Entre duas reuniões, com cinco aprovações pendentes no celular.",
        need: "Ver o comparativo e o motivo da escolha antes de aprovar.",
        pain: "Aprovar sem contexto ou devolver pedindo mais informação e atrasar a compra.",
      },
      {
        name: "Cláudia, 48",
        role: "Diretora financeira",
        moment: "Fechamento do mês, conferindo compras acima da alçada da gerência.",
        need: "Saber quanto foi economizado e se a regra de compra foi seguida.",
        pain: "Descobrir depois que a compra mais cara foi escolhida sem justificativa.",
      },
    ],
  },
  framing: {
    eyebrow: "Enquadramento",
    title: "A pergunta que guiou o projeto.",
    hmw: "Como ajudar o comprador a escolher pela compra mais vantajosa, não pelo menor preço, e fazer essa escolha chegar a quem aprova já explicada?",
    principlesTitle: "Princípios",
    principles: [
      {
        title: "Custo total em primeiro lugar",
        body: "A tabela soma itens, frete e impostos de cada proposta. O preço unitário continua visível, mas não decide sozinho.",
      },
      {
        title: "Toda escolha tem um porquê",
        body: "Escolheu quem não tem o menor custo? Diga o motivo em um clique. Ele viaja com o pedido até a ordem de compra.",
      },
      {
        title: "A regra decide quem aprova",
        body: "O valor define a alçada. Ninguém precisa lembrar para quem mandar, e ninguém aprova o que não pode.",
      },
    ],
    hypothesesTitle: "Hipóteses",
    hypotheses: [
      {
        hypothesis: "Mostrar o custo total muda a escolha em parte das cotações.",
        test: "Comparar a escolha feita pelo preço unitário com a escolha feita no mapa, em cotações reais.",
      },
      {
        hypothesis: "Aprovação com comparativo e motivo é mais rápida.",
        test: "Medir o tempo entre envio e aprovação, e quantas vezes o pedido é devolvido.",
      },
      {
        hypothesis: "Justificativa em um clique é preenchida de verdade.",
        test: "Contar escolhas fora do menor custo que têm motivo registrado.",
      },
    ],
  },
  architecture: {
    eyebrow: "Arquitetura",
    title: "Três áreas, um fluxo.",
    intro:
      "O SupplyHub cobre o meio do processo de compra: da cotação aberta à ordem emitida. Cada área responde a uma pergunta de quem está naquele momento.",
    mapTitle: "Áreas do app",
    map: [
      { area: "Cotações", question: "Qual proposta vale mais a pena?", items: ["Mapa comparativo", "Fornecedores pendentes", "Escolha e justificativa"] },
      { area: "Aprovações", question: "Posso liberar esta compra?", items: ["Resumo para quem aprova", "Alçada por valor", "Aprovar ou devolver"] },
      { area: "Ordens", question: "O que foi comprado e por quê?", items: ["Ordem de compra", "Histórico completo", "Motivo da escolha"] },
    ],
    stagesTitle: "Etapas da compra e o que libera a próxima",
    stages: [
      { name: "Requisição", exit: "Itens, quantidades e data de necessidade" },
      { name: "Cotação", exit: "Pelo menos 3 propostas ou prazo encerrado" },
      { name: "Escolha", exit: "Fornecedor escolhido e motivo, se não for o menor custo" },
      { name: "Aprovação", exit: "Todas as alçadas do valor aprovaram" },
      { name: "Ordem de compra", exit: "Ordem emitida e enviada ao fornecedor" },
    ],
    cardTitle: "Anatomia da coluna do fornecedor",
    pins: [
      { title: "Selos de comparação", body: "Menor custo total e menor preço de itens aparecem como selos. Muitas vezes estão em fornecedores diferentes." },
      { title: "Melhor preço por item", body: "A célula mais barata de cada linha fica em verde, para negociar item a item." },
      { title: "Custo total", body: "Itens + IPI + frete, na mesma unidade para todas as propostas." },
      { title: "Prazo e pagamento", body: "Entrega e condição de pagamento ficam logo abaixo do total, porque também pesam na decisão." },
    ],
  },
  decisions: {
    eyebrow: "Decisões",
    title: "O que escolhi e o que deixei de fora.",
    intro: "Cada decisão tira um passo do comprador ou de quem aprova, e tem um custo.",
    labels: { problem: "Problema", choice: "Escolha", discarded: "Descartado", tradeoff: "Custo" },
    items: [
      {
        title: "Ordenar pelo custo total, não pelo preço",
        problem: "O fornecedor com o menor preço de itens tinha o frete mais caro e virava a pior proposta.",
        choice: "O mapa soma itens, IPI e frete e destaca o menor custo total. O preço dos itens vira uma segunda leitura.",
        discarded: "Mostrar só o preço unitário com o frete em outra aba: mais limpo, mas esconde justamente o que muda a decisão.",
        tradeoff: "A tabela ficou mais longa. Agrupei as linhas de custo no rodapé, separadas dos itens.",
      },
      {
        title: "Justificativa obrigatória fora do menor custo",
        problem: "Escolhas mais caras eram feitas por bons motivos, mas ninguém registrava.",
        choice: "Se o fornecedor escolhido não tem o menor custo total, a tela pede o motivo com opções prontas e um campo livre.",
        discarded: "Justificativa em toda escolha: burocracia no caso mais comum, quando o comprador escolhe a melhor proposta.",
        tradeoff: "Um passo a mais em parte das compras. As opções prontas resolvem em um clique.",
      },
      {
        title: "Alçada definida pelo valor",
        problem: "O comprador decidia para quem mandar a aprovação, e às vezes mandava para a pessoa errada.",
        choice: "Até R$ 10 mil o comprador libera; até R$ 50 mil, a gerência; acima disso, gerência e diretoria, em sequência.",
        discarded: "Fluxo configurável por categoria: mais flexível, mas difícil de entender e de manter no começo.",
        tradeoff: "Regras fixas podem não servir para toda empresa. Os valores ficariam editáveis pelo administrador.",
      },
      {
        title: "Resumo pensado para quem aprova",
        problem: "Quem aprova não quer a tabela inteira; quer saber se a escolha faz sentido.",
        choice: "Um cartão com valor, fornecedor, economia contra a média das propostas, motivo e as outras opções em uma linha cada.",
        discarded: "Encaminhar o mapa completo: tem tudo, mas exige tempo que a gerência não tem entre reuniões.",
        tradeoff: "Detalhes de item ficam a um clique. A tabela completa continua disponível.",
      },
      {
        title: "Fornecedor atrasado não trava a cotação",
        problem: "Um fornecedor que não respondia segurava a decisão por dias.",
        choice: "A coluna dele mostra o prazo e um botão de lembrete. Com 3 propostas, o comprador já pode escolher.",
        discarded: "Esperar todas as respostas: mais justo com o fornecedor, mas atrasa a compra.",
        tradeoff: "Uma proposta pode ficar de fora. O histórico registra que ela não chegou no prazo.",
      },
    ],
  },
  prototype: {
    eyebrow: "Protótipo",
    title: "Faça uma compra do começo ao fim.",
    intro:
      "Protótipo funcional em React, com fornecedores e valores fictícios. Troque o papel no topo para ver a mesma compra como comprador, gerente ou diretoria.",
    tryTitle: "O que testar",
    tries: [
      "Compare por preço dos itens e depois por custo total: o vencedor muda.",
      "Escolha a Palletec Sul e veja a tela pedir o motivo.",
      "Escolha o menor custo total e envie para aprovação.",
      "Tente aprovar como comprador: o botão explica por que não pode.",
      "Troque para Gerente e aprove; depois para Diretoria.",
      "Devolva como gerente e veja o comentário voltar para o comprador.",
    ],
  },
  states: {
    eyebrow: "Estados",
    title: "O que acontece fora do caminho feliz.",
    intro: "Compras param nos detalhes. Cada um ganhou uma resposta na tela.",
    cols: { state: "Estado", when: "Quando", response: "Resposta da tela" },
    items: [
      {
        state: "Fornecedor sem resposta",
        when: "O prazo da cotação está acabando e a proposta não chegou.",
        response: "Coluna marcada como pendente, com o prazo e o botão Lembrar fornecedor.",
      },
      {
        state: "Escolha fora do menor custo",
        when: "O comprador escolhe uma proposta que não tem o menor custo total.",
        response: "A diferença em reais aparece e o envio pede um motivo.",
      },
      {
        state: "Sem permissão",
        when: "Alguém tenta aprovar acima da própria alçada ou fora da sua vez.",
        response: "Botão desabilitado com a frase de quem precisa aprovar e por quê.",
      },
      {
        state: "Pedido devolvido",
        when: "A gerência devolve com um comentário.",
        response: "A cotação volta para o comprador com o comentário em destaque no topo.",
      },
      {
        state: "Aprovação em duas alçadas",
        when: "O valor passa do limite da gerência.",
        response: "A linha de aprovação mostra as duas etapas e quem já aprovou.",
      },
    ],
  },
  metrics: {
    eyebrow: "Como medir",
    title: "Metas para o teste com compradores.",
    intro: "Indicadores para um piloto de 2 meses com o time de compras de uma empresa média.",
    targetLabel: "Meta",
    items: [
      { metric: "Cotações sem planilha", target: "≥ 80%", how: "Cotações comparadas e decididas só no SupplyHub." },
      { metric: "Tempo de aprovação", target: "< 1 dia", how: "Do envio para aprovação até a última alçada aprovar." },
      { metric: "Pedidos devolvidos", target: "−50%", how: "Devoluções por falta de informação, contra o processo atual." },
      { metric: "Escolhas com motivo", target: "100%", how: "Escolhas fora do menor custo com justificativa." },
    ],
    note: "Metas de teste, não resultados. O protótipo ainda não foi testado com equipes reais.",
  },
  learnings: {
    eyebrow: "Aprendizados",
    title: "O que levo deste projeto.",
    items: [
      "Em compras, a interface mais útil é a que faz a conta certa antes de alguém pedir.",
      "Quem aprova também é usuário. Desenhar o resumo de aprovação mudou mais o fluxo do que a tabela do comprador.",
      "Pedir justificativa só quando a escolha foge do padrão evita burocracia e ainda gera registro.",
      "Permissão não é só bloquear: o botão desabilitado precisa dizer quem pode e por quê.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Testar com o time de compras de uma distribuidora por 2 meses.",
      "Permitir dividir a compra entre fornecedores, item a item.",
      "Receber propostas direto do fornecedor, sem digitar o PDF.",
    ],
  },
  permissions: {
    title: "Quem pode fazer o quê",
    intro: "Alçadas pelo valor total da compra.",
    actions: ["Cotar e escolher", "Aprovar até R$ 10 mil", "Aprovar até R$ 50 mil", "Aprovar acima de R$ 50 mil"],
    roles: [
      { role: "Comprador", limit: "até R$ 10 mil", can: [true, true, false, false] },
      { role: "Gerente de compras", limit: "até R$ 50 mil", can: [true, true, true, false] },
      { role: "Diretoria", limit: "sem limite", can: [false, true, true, true] },
    ],
  },
  back: "Todos os projetos",
};

const en: SupplyContent = {
  kicker: "Web · B2B procurement",
  title: "SupplyHub",
  subtitle:
    "A procurement platform that puts supplier proposals side by side, shows the final cost with freight and taxes, and takes the choice to the right approver, with no spreadsheet in between.",
  meta: [
    { label: "Role", value: "Product Designer (end-to-end)" },
    { label: "Platform", value: "Web · desktop" },
    { label: "Type", value: "Independent study · 2024" },
    { label: "Deliverables", value: "Benchmark, purchasing flow, comparison table, approval limits, React prototype" },
  ],
  badge: "Independent study · Fictional data",
  transparency:
    "Independent study. Suppliers, items and amounts in the prototype are fictional. The numbers in “How to measure” are targets for a test with buyers, not results.",
  nav: [
    { id: "resumo", label: "Summary" },
    { id: "problema", label: "Problem" },
    { id: "benchmark", label: "Benchmark" },
    { id: "pessoas", label: "People" },
    { id: "enquadramento", label: "Framing" },
    { id: "arquitetura", label: "Architecture" },
    { id: "decisoes", label: "Decisions" },
    { id: "prototipo", label: "Prototype" },
    { id: "estados", label: "States" },
    { id: "medir", label: "How to measure" },
    { id: "aprendizados", label: "Learnings" },
  ],
  tldr: [
    {
      label: "Problem",
      text: "Quotes arrive by email and PDF, each in its own format. Buyers copy everything into a spreadsheet, add freight and tax by hand and ask for approval in chat. The cheapest price is often the most expensive purchase.",
    },
    {
      label: "Solution",
      text: "A quote map that calculates each proposal's total cost, highlights the best per item and asks for a reason when the choice isn't the cheapest. Approval follows the limit for the amount and ends in a purchase order.",
    },
    {
      label: "My role",
      text: "Benchmark, purchasing flow, approval rules and permissions, comparison table, interface and a working React prototype.",
    },
    {
      label: "Target",
      text: "Compare proposals without exporting to a spreadsheet, approve the same day and record the reason behind every choice.",
    },
  ],
  problem: {
    eyebrow: "Problem",
    title: "The lowest price isn't always the cheapest purchase.",
    intro:
      "I started from how a recurring purchase is usually closed at manufacturers and distributors. The real work isn't negotiating: it's gathering, converting and explaining numbers that arrive scattered.",
    journeyTitle: "One quote, from request to purchase order",
    journey: [
      { step: "A department asks for restock by email" },
      { step: "Buyer requests quotes from 4 suppliers", cost: "4 emails" },
      { step: "Proposals arrive as PDFs, each in its own format", cost: "1 to 3 days" },
      { step: "Values copied to a sheet; freight and IPI added by hand", cost: "Error-prone" },
      { step: "Approval requested in chat, without the comparison", cost: "Order stalled" },
      { step: "Purchase order issued with no recorded reason", cost: "Hard to audit" },
    ],
    journeyNote: "A composite journey based on purchasing routines at mid-sized companies.",
    insights: [
      {
        title: "Comparing unit price is misleading",
        body: "Freight, IPI tax and payment terms change the ranking. Comparing item price alone leads to the wrong choice without anyone noticing.",
      },
      {
        title: "Approvers lack context",
        body: "The approver gets an amount and a supplier name. Without the other proposals and the reason, they ask for more information or hold the order.",
      },
      {
        title: "The reason disappears after the purchase",
        body: "Three months later, nobody remembers why the pricier supplier was chosen. The shorter lead time made sense, but it wasn't written down.",
      },
    ],
  },
  benchmark: {
    eyebrow: "Benchmark",
    title: "What exists, and where it gets heavy for a mid-sized company.",
    intro:
      "I looked at the most cited procurement tools and what companies actually use day to day. The focus was the comparison and approval moment.",
    cols: { product: "Tool", strong: "Does well", breaks: "Where it gets heavy" },
    rows: [
      {
        product: "Email + spreadsheet",
        strong: "Flexible, with no rollout cost.",
        breaks: "Every proposal in a different format, math done by hand and no record of the decision.",
      },
      {
        product: "ERP purchasing module",
        strong: "Already connected to stock and finance.",
        breaks: "Usually records the purchase after the decision; the comparison happens elsewhere.",
      },
      {
        product: "SAP Ariba",
        strong: "End-to-end sourcing for large companies.",
        breaks: "Long, heavy rollout for a mid-sized company's recurring purchase.",
      },
      {
        product: "Coupa",
        strong: "Well-structured spend control and approvals.",
        breaks: "Lots of setup before buyers save time on their first quote.",
      },
      {
        product: "Mercado Eletrônico",
        strong: "Supplier network and online quotes in Brazil.",
        breaks: "Focused on the network and portal; explaining the choice to the approver comes second.",
      },
    ],
    takeaway:
      "Opportunity: a light tool that nails the middle of the process. Compare by total cost, record the why and route to the right approver.",
  },
  users: {
    eyebrow: "People",
    title: "Who buys, who approves and who pays.",
    intro: "Three profiles with different stakes in the same purchase.",
    labels: { moment: "Moment", need: "Needs", pain: "Gets stuck on" },
    personas: [
      {
        name: "Lucas, 35",
        role: "Buyer",
        moment: "Closing the monthly packaging restock with 4 suppliers.",
        need: "Compare proposals in the same format and show why he chose one.",
        pain: "Copying values from different PDFs and redoing the math when a supplier changes freight.",
      },
      {
        name: "Bruno, 41",
        role: "Purchasing manager",
        moment: "Between two meetings, with five approvals pending on his phone.",
        need: "See the comparison and the reason before approving.",
        pain: "Approving without context, or sending it back for more info and delaying the purchase.",
      },
      {
        name: "Cláudia, 48",
        role: "CFO",
        moment: "Month-end close, reviewing purchases above the manager's limit.",
        need: "Know how much was saved and whether the purchasing rule was followed.",
        pain: "Finding out later that the pricier option was chosen with no justification.",
      },
    ],
  },
  framing: {
    eyebrow: "Framing",
    title: "The question that guided the project.",
    hmw: "How might we help buyers choose the best-value purchase, not the lowest price, and get that choice to the approver already explained?",
    principlesTitle: "Principles",
    principles: [
      {
        title: "Total cost first",
        body: "The table adds items, freight and taxes for each proposal. Unit price stays visible, but doesn't decide alone.",
      },
      {
        title: "Every choice has a why",
        body: "Picked someone without the lowest cost? Say why in one click. The reason travels with the order to the purchase order.",
      },
      {
        title: "The rule decides who approves",
        body: "The amount sets the approval limit. Nobody has to remember who to send it to, and nobody approves what they can't.",
      },
    ],
    hypothesesTitle: "Hypotheses",
    hypotheses: [
      {
        hypothesis: "Showing total cost changes the choice in some quotes.",
        test: "Compare the choice made by unit price with the choice made on the map, on real quotes.",
      },
      {
        hypothesis: "Approvals with the comparison and reason are faster.",
        test: "Measure time from submission to approval, and how often orders are sent back.",
      },
      {
        hypothesis: "A one-click justification actually gets filled in.",
        test: "Count choices outside the lowest cost that have a recorded reason.",
      },
    ],
  },
  architecture: {
    eyebrow: "Architecture",
    title: "Three areas, one flow.",
    intro:
      "SupplyHub covers the middle of the purchasing process: from open quote to issued order. Each area answers a question for whoever is at that point.",
    mapTitle: "App areas",
    map: [
      { area: "Quotes", question: "Which proposal is the best value?", items: ["Comparison map", "Pending suppliers", "Choice and reason"] },
      { area: "Approvals", question: "Can I release this purchase?", items: ["Approver summary", "Limit by amount", "Approve or send back"] },
      { area: "Orders", question: "What was bought and why?", items: ["Purchase order", "Full history", "Reason for the choice"] },
    ],
    stagesTitle: "Purchase stages and what unlocks the next",
    stages: [
      { name: "Request", exit: "Items, quantities and need-by date" },
      { name: "Quote", exit: "At least 3 proposals or deadline reached" },
      { name: "Choice", exit: "Supplier chosen, with a reason if not the lowest cost" },
      { name: "Approval", exit: "Every limit for the amount has approved" },
      { name: "Purchase order", exit: "Order issued and sent to the supplier" },
    ],
    cardTitle: "Anatomy of a supplier column",
    pins: [
      { title: "Comparison badges", body: "Lowest total cost and lowest item price show as badges. They're often on different suppliers." },
      { title: "Best price per item", body: "The cheapest cell in each row turns green, to negotiate item by item." },
      { title: "Total cost", body: "Items + IPI + freight, in the same unit for every proposal." },
      { title: "Lead time and terms", body: "Delivery and payment terms sit right below the total, because they also weigh in." },
    ],
  },
  decisions: {
    eyebrow: "Decisions",
    title: "What I chose and what I left out.",
    intro: "Each decision removes a step for the buyer or the approver, and has a cost.",
    labels: { problem: "Problem", choice: "Choice", discarded: "Discarded", tradeoff: "Cost" },
    items: [
      {
        title: "Rank by total cost, not price",
        problem: "The supplier with the lowest item price had the highest freight and ended up the worst proposal.",
        choice: "The map adds items, IPI and freight and highlights the lowest total. Item price becomes a second reading.",
        discarded: "Unit price only, with freight on another tab: cleaner, but it hides exactly what changes the decision.",
        tradeoff: "A longer table. Cost rows are grouped in the footer, apart from the items.",
      },
      {
        title: "Required reason outside the lowest cost",
        problem: "Pricier choices were made for good reasons, but nobody recorded them.",
        choice: "If the chosen supplier isn't the lowest total, the screen asks why, with ready options and a free field.",
        discarded: "A reason for every choice: red tape in the most common case, when the buyer picks the best proposal.",
        tradeoff: "One extra step on some purchases. The ready options solve it in one click.",
      },
      {
        title: "Approval limit set by amount",
        problem: "Buyers decided who to send approvals to, and sometimes picked the wrong person.",
        choice: "Up to R$ 10k the buyer releases it; up to R$ 50k, the manager; above that, manager then CFO, in sequence.",
        discarded: "A configurable flow per category: more flexible, but hard to understand and maintain at first.",
        tradeoff: "Fixed rules may not fit every company. The amounts would be editable by an admin.",
      },
      {
        title: "A summary designed for approvers",
        problem: "Approvers don't want the whole table; they want to know if the choice makes sense.",
        choice: "A card with amount, supplier, savings against the average, reason and the other options in one line each.",
        discarded: "Forward the full map: it has everything, but needs time the manager doesn't have between meetings.",
        tradeoff: "Item details are one click away. The full table stays available.",
      },
      {
        title: "A late supplier doesn't block the quote",
        problem: "One supplier who didn't reply held up the decision for days.",
        choice: "Their column shows the deadline and a reminder button. With 3 proposals, the buyer can already choose.",
        discarded: "Wait for every reply: fairer to suppliers, but slows the purchase.",
        tradeoff: "A proposal may be left out. The history records that it didn't arrive in time.",
      },
    ],
  },
  prototype: {
    eyebrow: "Prototype",
    title: "Run a purchase from start to finish.",
    intro:
      "A working React prototype with fictional suppliers and amounts. Switch the role at the top to see the same purchase as buyer, manager or CFO.",
    tryTitle: "What to try",
    tries: [
      "Compare by item price, then by total cost: the winner changes.",
      "Choose Palletec Sul and see the screen ask for a reason.",
      "Choose the lowest total and send it for approval.",
      "Try to approve as the buyer: the button explains why you can't.",
      "Switch to Manager and approve; then to CFO.",
      "Send it back as the manager and see the comment reach the buyer.",
    ],
  },
  states: {
    eyebrow: "States",
    title: "What happens off the happy path.",
    intro: "Purchases stall on details. Each one got an answer on screen.",
    cols: { state: "State", when: "When", response: "Screen response" },
    items: [
      {
        state: "Supplier hasn't replied",
        when: "The quote deadline is close and the proposal hasn't arrived.",
        response: "Column marked pending, with the deadline and a Remind supplier button.",
      },
      {
        state: "Choice outside the lowest cost",
        when: "The buyer picks a proposal that isn't the lowest total.",
        response: "The difference in reais shows up and submitting asks for a reason.",
      },
      {
        state: "No permission",
        when: "Someone tries to approve above their limit or out of turn.",
        response: "Disabled button with a sentence on who needs to approve and why.",
      },
      {
        state: "Sent back",
        when: "The manager sends it back with a comment.",
        response: "The quote returns to the buyer with the comment highlighted at the top.",
      },
      {
        state: "Two-level approval",
        when: "The amount exceeds the manager's limit.",
        response: "The approval line shows both steps and who has already approved.",
      },
    ],
  },
  metrics: {
    eyebrow: "How to measure",
    title: "Targets for the buyer test.",
    intro: "Indicators for a 2-month pilot with a mid-sized company's purchasing team.",
    targetLabel: "Target",
    items: [
      { metric: "Quotes without a spreadsheet", target: "≥ 80%", how: "Quotes compared and decided only in SupplyHub." },
      { metric: "Approval time", target: "< 1 day", how: "From submission to the last approval." },
      { metric: "Orders sent back", target: "−50%", how: "Returns for missing information, against the current process." },
      { metric: "Choices with a reason", target: "100%", how: "Choices outside the lowest cost with a justification." },
    ],
    note: "Test targets, not results. The prototype hasn't been tested with real teams yet.",
  },
  learnings: {
    eyebrow: "Learnings",
    title: "What I take from this project.",
    items: [
      "In procurement, the most useful interface does the right math before anyone asks.",
      "Approvers are users too. Designing their summary changed the flow more than the buyer's table.",
      "Asking for a reason only when the choice breaks the pattern avoids red tape and still leaves a record.",
      "Permissions aren't just blocking: a disabled button has to say who can and why.",
    ],
    nextTitle: "Next steps",
    next: [
      "Test with a distributor's purchasing team for 2 months.",
      "Allow splitting a purchase between suppliers, item by item.",
      "Receive proposals straight from suppliers, without retyping the PDF.",
    ],
  },
  permissions: {
    title: "Who can do what",
    intro: "Approval limits by total purchase amount.",
    actions: ["Quote and choose", "Approve up to R$ 10k", "Approve up to R$ 50k", "Approve above R$ 50k"],
    roles: [
      { role: "Buyer", limit: "up to R$ 10k", can: [true, true, false, false] },
      { role: "Purchasing manager", limit: "up to R$ 50k", can: [true, true, true, false] },
      { role: "CFO", limit: "no limit", can: [false, true, true, true] },
    ],
  },
  back: "All projects",
};

export const SUPPLY_CONTENT: Record<Locale, SupplyContent> = { pt, en };
