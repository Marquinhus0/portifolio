import type { Locale } from "@/context/LanguageContext";

/**
 * ALFA ERP: case real (ALFA Software), apresentado sob NDA.
 *
 * Regras de conteúdo deste arquivo:
 * - Só entra como "comprovado" o que foi confirmado: as três rotinas
 *   redesenhadas estão em produção.
 * - Achados de teste confirmados: estoque livre × reservado e erro só no fim.
 *   O resto é análise de tela ou hipótese, e aparece marcado assim.
 * - Indicadores: chamados de dúvida e tempo de orçamento foram acompanhados
 *   (valores sob NDA). Notas recusadas e itens críticos são propostas.
 * - Contagens das telas antigas são aproximadas.
 * - Sem número de participantes, citações ou ganhos percentuais.
 * - Telas e protótipo são reconstruções conceituais com dados fictícios.
 */

export type Evidence = "proven" | "observed" | "analysis" | "hypothesis" | "goal" | "rebuild" | "pending";

export interface ErpMaterial {
  title: string;
  caption: string;
  /** Caminho em /public. Sem src, o item não é exibido. */
  src?: string;
  kind: "original" | "rebuild";
}

export interface ErpContent {
  kicker: string;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  badge: string;
  notice: string;
  nda: string;
  coverCaption: string;
  evidence: Record<Evidence, string>;
  nav: { id: string; label: string }[];
  overview: {
    eyebrow: string;
    title: string;
    tldr: { label: string; text: string }[];
    legendTitle: string;
    legend: { tag: Evidence; text: string }[];
  };
  context: {
    eyebrow: string;
    title: string;
    intro: string;
    facts: { label: string; text: string }[];
    roleTitle: string;
    roles: { period: string; title: string; body: string; items: string[]; inCase: string }[];
    timelineNote: string;
    mapTitle: string;
    mapIntro: string;
    map: { module: string; items: string[]; focus?: boolean }[];
    peopleTitle: string;
    labels: { moment: string; need: string; pain: string };
    personas: { name: string; role: string; moment: string; need: string; pain: string }[];
    personaNote: string;
  };
  research: {
    eyebrow: string;
    title: string;
    intro: string;
    objectiveTitle: string;
    objective: string;
    contextTitle: string;
    tasksTitle: string;
    tasks: { routine: string; task: string }[];
    behaviorsTitle: string;
    behaviors: string[];
    iterationsTitle: string;
    iterationsIntro: string;
    iterations: { area: string; body: string }[];
    iterationsNote: string;
    methodsTitle: string;
    methods: { title: string; body: string }[];
    scopeTitle: string;
    scope: string[];
    findingsTitle: string;
    findings: { title: string; saw: string; changed: string }[];
    findingLabels: { saw: string; changed: string };
    hypothesesTitle: string;
    hypothesesIntro: string;
    hypotheses: { title: string; body: string }[];
    limits: string;
  };
  framing: {
    eyebrow: string;
    title: string;
    intro: string;
    hmw: string;
    labels: { problem: string; context: string; need: string; constraint: string; hypothesis: string };
    modules: {
      code: string;
      name: string;
      problem: string;
      context: string;
      need: string;
      constraint: string;
      hypothesis: string;
    }[];
    principlesTitle: string;
    principles: { title: string; body: string }[];
  };
  decisions: {
    eyebrow: string;
    title: string;
    intro: string;
    labels: { why: string; alternatives: string; tradeoff: string; basis: string };
    items: { title: string; why: string; alternatives: string; tradeoff: string; basis: Evidence }[];
    compareTitle: string;
    compareCols: { task: string; before: string; after: string };
    compare: { task: string; before: string; after: string }[];
    takeaway: string;
  };
  exploration: {
    eyebrow: string;
    title: string;
    intro: string;
    flowTitle: string;
    flow: { step: string; screen: string; body: string }[];
    anatomyTitle: string;
    anatomyIntro: string;
    pins: { title: string; body: string }[];
    componentsTitle: string;
    components: { name: string; body: string }[];
    statesTitle: string;
    statesCols: { state: string; when: string; response: string };
    states: { state: string; when: string; response: string }[];
    prototypeTitle: string;
    prototypeIntro: string;
    tryTitle: string;
    tries: string[];
    materialTitle: string;
    materialIntro: string;
    materialCols: { item: string; status: string; where: string };
    materialIndex: { item: string; status: Evidence; where: string }[];
    materialNote: string;
    material: ErpMaterial[];
  };
  validation: {
    eyebrow: string;
    title: string;
    intro: string;
    chain: { step: string; body: string }[];
    caveat: string;
    criteriaTitle: string;
    criteria: string[];
    qaTitle: string;
    qa: string[];
  };
  results: {
    eyebrow: string;
    title: string;
    intro: string;
    deliveriesTitle: string;
    deliveries: string[];
    provenTitle: string;
    proven: { title: string; body: string }[];
    measuredTitle: string;
    measured: string;
    indicatorsTitle: string;
    trackedLabel: string;
    tracked: { metric: string; how: string }[];
    proposedLabel: string;
    proposed: { metric: string; how: string }[];
    indicatorsNote: string;
    qualitativeTitle: string;
    qualitative: { title: string; body: string }[];
    qualitativeNote: string;
    hypothesesTitle: string;
    hypotheses: { hypothesis: string; status: string }[];
    goalsTitle: string;
    goals: string[];
    learningsTitle: string;
    learnings: string[];
    nextTitle: string;
    next: string[];
  };
  back: string;
}

const NOTICE_PT =
  "Representação conceitual baseada em padrões observados na experiência profissional. Interfaces, empresa fictícia e dados apresentados foram reconstruídos e não representam capturas literais do ambiente de produção.";
const NOTICE_EN =
  "Conceptual representation based on patterns observed in professional experience. Interfaces, the fictional company and the data shown were rebuilt and are not literal captures of the production environment.";

const pt: ErpContent = {
  kicker: "Web · ERP B2B · Case profissional",
  title: "ALFA ERP",
  subtitle:
    "Um ERP de autopeças usado o dia todo no balcão, no caixa e em compras. Redesenhei as três rotinas que mais travavam a operação. As três estão em produção.",
  meta: [
    { label: "Papel", value: "Product Designer" },
    { label: "Empresa", value: "ALFA Software (NDA)" },
    { label: "Período", value: "2023 – atual" },
    { label: "Base de campo", value: "2020 – 2023, como Analista de Negócios" },
    { label: "Status", value: "Em produção" },
    { label: "Escopo", value: "Balcão, fechamento e sugestão de compras" },
  ],
  badge: "Case profissional · NDA",
  notice: NOTICE_PT,
  nda: "Não mostro prints, nomes de clientes nem números internos da ALFA Software. Onde aparece um indicador, digo se foi medido ou se é proposta.",
  coverCaption: "Reconstrução conceitual · dados fictícios",
  evidence: {
    proven: "Comprovado",
    observed: "Observado",
    analysis: "Análise de tela",
    hypothesis: "Hipótese",
    goal: "Objetivo",
    rebuild: "Reconstrução",
    pending: "Pendente",
  },
  nav: [
    { id: "visao-geral", label: "01 Visão geral" },
    { id: "contexto", label: "02 Contexto" },
    { id: "testes", label: "03 Testes de usabilidade" },
    { id: "problemas", label: "04 Problemas" },
    { id: "decisoes", label: "05 Decisões" },
    { id: "exploracao", label: "06 Exploração" },
    { id: "validacao", label: "07 Validação e QA" },
    { id: "resultados", label: "08 Resultados" },
  ],
  overview: {
    eyebrow: "01 · Visão geral",
    title: "Três rotinas centrais, redesenhadas e em produção.",
    tldr: [
      {
        label: "Problema",
        text: "Balcão de vendas, fechamento de pedido e sugestão de compras tinham telas cheias de campos, ícones sem nome e siglas. Quem era novo demorava a aprender, e erros fiscais só apareciam no último clique.",
      },
      {
        label: "Solução",
        text: "Busca única com estoque livre em destaque e carrinho fixo; fechamento em 3 passos com resumo sempre visível e aviso antes do erro; compras ordenadas por urgência, com aprovação na própria tela.",
      },
      {
        label: "Meu papel",
        text: "Como Product Designer, conduzi observação e sessões com protótipo, desenhei fluxos e telas no Figma, mantive a biblioteca de componentes e escrevi critérios de aceite e roteiros de QA com os devs. Antes disso, como Analista de Negócios, conduzi mais de 15 implantações do ERP.",
      },
      {
        label: "Status",
        text: "As três rotinas redesenhadas estão em produção. Depois do lançamento, observei menos dúvidas no treinamento e menos bloqueio no caixa, sem medição formal. Os dois indicadores medidos ficam sob NDA.",
      },
    ],
    legendTitle: "Como ler este case",
    legend: [
      { tag: "proven", text: "Fato confirmado: está em produção ou foi entregue." },
      { tag: "observed", text: "Visto por mim em teste, treinamento ou implantação, sem medição." },
      { tag: "analysis", text: "Vem da leitura da tela antiga, sem confirmação em teste." },
      { tag: "hypothesis", text: "Aposta de design ainda sem medição." },
      { tag: "goal", text: "O que o redesenho busca. Não é resultado medido." },
      { tag: "rebuild", text: "Tela ou dado recriado para este portfólio." },
      { tag: "pending", text: "Material que existe, mas ainda não foi liberado sob NDA." },
    ],
  },
  context: {
    eyebrow: "02 · Contexto do negócio",
    title: "Um sistema legado que não pode parar.",
    intro:
      "O ALFA ERP atende distribuidoras e lojas de autopeças. Cada mudança chega a clientes que estão vendendo naquele dia, então o redesenho precisava conviver com regras fiscais, alçadas comerciais e usuários que já sabiam a tela antiga de cor.",
    facts: [
      {
        label: "Mercado",
        text: "Distribuidoras e lojas de autopeças, com catálogo grande, muitas peças equivalentes e venda de balcão, telefone e WhatsApp.",
      },
      {
        label: "Operação",
        text: "Vendedor cota com o cliente na frente, o caixa fatura com fila, o comprador repõe estoque de várias lojas.",
      },
      {
        label: "Restrições",
        text: "Emissão de nota fiscal com validações obrigatórias, limites de desconto por perfil, base de clientes ativa e treinamento feito na implantação.",
      },
      {
        label: "Time",
        text: "Produto, engenharia, suporte e implantação. Eu fazia a ponte entre o que via em campo e o que ia para desenvolvimento.",
      },
    ],
    roleTitle: "Minha trajetória no produto",
    roles: [
      {
        period: "2020 – 2023",
        title: "Analista de Negócios",
        body: "Conduzi mais de 15 implantações do ERP em clientes. Foi onde vi as rotinas travarem na prática.",
        items: [
          "Levantamento de processos e configuração do ERP nos clientes",
          "Treinamento das equipes de Compras, Vendas, Estoque e Financeiro",
          "Manuais e vídeos curtos de treinamento",
          "Roteiro próprio para registrar feedbacks dos clientes",
        ],
        inCase: "Base de campo: de onde vieram o contexto e os primeiros sinais do problema.",
      },
      {
        period: "2023 – atual",
        title: "Product Designer",
        body: "Passei a desenhar as telas. Continuei fazendo entrevistas e observação em campo, agora para decidir e testar o redesenho.",
        items: [
          "Entrevistas e observação em treinamentos e implantações",
          "Sessões de teste com protótipo no Figma",
          "Fluxos, telas e biblioteca de componentes",
          "Critérios de aceite e QA com engenharia",
        ],
        inCase: "Todo o redesenho deste case: testes, decisões, telas e entrega.",
      },
    ],
    timelineNote: "O case começa em 2023. As implantações de 2020 a 2023 aparecem como contexto, não como trabalho de design.",
    mapTitle: "Onde as três rotinas vivem",
    mapIntro:
      "O ERP tem dezenas de telas. As três escolhidas ligam a venda ao estoque: o balcão alimenta o fechamento, e o que sai pelo fechamento alimenta a sugestão de compras.",
    map: [
      { module: "Vendas", items: ["Balcão", "Orçamentos", "Televendas"], focus: true },
      { module: "Faturamento", items: ["Fechamento", "Nota fiscal", "Devoluções"], focus: true },
      { module: "Compras", items: ["Sugestão", "Ordens", "Fornecedores"], focus: true },
      { module: "Estoque", items: ["Saldos", "Transferências", "Inventário"] },
      { module: "Financeiro", items: ["Contas a receber", "Crédito", "Caixa"] },
    ],
    peopleTitle: "Quem usa cada rotina",
    labels: { moment: "Momento", need: "Precisa", pain: "Trava em" },
    personas: [
      {
        name: "Vendedor de balcão",
        role: "Balcão, telefone e WhatsApp ao mesmo tempo",
        moment: "Cliente no balcão, outro no telefone pedindo a mesma peça para outro carro.",
        need: "Achar a peça certa rápido e saber se tem livre para vender.",
        pain: "Saber em qual campo digitar e o que cada ícone faz.",
      },
      {
        name: "Operador de caixa",
        role: "Faturamento e emissão de nota",
        moment: "Fila no caixa, pedido com desconto negociado e entrega para amanhã.",
        need: "Uma ordem simples de conferência e o total sempre à vista.",
        pain: "Mensagem técnica de bloqueio no último clique.",
      },
      {
        name: "Comprador",
        role: "Reposição de estoque e fornecedores",
        moment: "Segunda de manhã, montando a reposição da semana para várias lojas.",
        need: "Ver o que vai faltar primeiro, ajustar quantidades e pedir aprovação.",
        pain: "Siglas, filtros demais e conta feita fora do sistema.",
      },
    ],
    personaNote: "Perfis compostos a partir das implantações e da observação em campo, sem dados de clientes reais.",
  },
  research: {
    eyebrow: "03 · Testes de usabilidade e insights",
    title: "O que testamos, o que vimos e o que mudou.",
    intro:
      "Testei o redesenho das três rotinas antes de ir para desenvolvimento. Separo abaixo o que foi confirmado com usuários do que veio da minha análise das telas, porque cada um pesou diferente nas decisões.",
    objectiveTitle: "Objetivo",
    objective:
      "Verificar se a nova ordem das informações deixava vendedores, operadores e compradores concluírem as tarefas do dia a dia sem ajuda e sem erro, antes de a mudança chegar a clientes que vendem todos os dias.",
    contextTitle: "Contexto e métodos",
    tasksTitle: "Tarefas avaliadas",
    tasks: [
      { routine: "Balcão", task: "Buscar uma peça e conferir se há estoque livre para vender." },
      { routine: "Balcão → Fechamento", task: "Montar o orçamento e fechar o pedido." },
      { routine: "Fechamento", task: "Aplicar um desconto acima do limite e resolver uma pendência fiscal antes de emitir." },
      { routine: "Compras", task: "Priorizar os itens urgentes e montar o pedido de compra." },
    ],
    behaviorsTitle: "Comportamentos observados",
    behaviors: [
      "Vendedores liam o número de estoque como disponível e ofereciam peças que já estavam reservadas.",
      "Operadores só descobriam o bloqueio de desconto ou fiscal ao clicar em emitir, com o cliente esperando, e não sabiam o que corrigir.",
    ],
    iterationsTitle: "Iterações",
    iterationsIntro: "Houve ajuste no protótipo entre rodadas de teste, nos dois pontos em que as pessoas mais travaram:",
    iterations: [
      { area: "Linha de estoque do balcão", body: "Ajustada até o estoque livre ser lido primeiro, com o reservado ao lado." },
      { area: "Avisos do fechamento", body: "Ajustados até cada aviso aparecer no passo da regra, com a ação para resolver." },
    ],
    iterationsNote: "Não publico as versões intermediárias. O estado final é o que aparece no comparador.",
    methodsTitle: "Método",
    methods: [
      {
        title: "Observação em treinamentos e implantações",
        body: "Acompanhar vendedores, operadores e compradores usando o sistema de verdade, com cliente esperando. Mostra onde a pessoa hesita, pergunta ou abre outra janela.",
      },
      {
        title: "Sessões com protótipo no Figma",
        body: "Tarefas curtas no protótipo do redesenho, como achar uma peça e fechar um pedido com desconto. Serviram para ver se a nova ordem das informações fazia sentido antes de ir para desenvolvimento.",
      },
    ],
    scopeTitle: "Escopo",
    scope: ["Balcão de vendas", "Fechamento de pedido", "Sugestão de compras"],
    findingsTitle: "Dificuldades identificadas e decisões resultantes",
    findingLabels: { saw: "Dificuldade", changed: "Decisão resultante" },
    findings: [
      {
        title: "Estoque livre × reservado",
        saw: "A tela antiga mostrava um número de estoque que somava o livre e o reservado. Vendedores ofereciam peças que já tinham dono e só descobriam depois.",
        changed: "O estoque livre virou o número principal da linha. Reservado fica ao lado, menor, e outras filiais aparecem ao expandir.",
      },
      {
        title: "Erro só no fim",
        saw: "Desconto acima do limite e cadastro fiscal incompleto só apareciam ao emitir a nota, em linguagem técnica, com o cliente esperando no caixa.",
        changed: "Cada regra passou a ser checada no passo em que aparece, com uma frase dizendo como resolver: pedir liberação ou corrigir o cadastro.",
      },
    ],
    hypothesesTitle: "Hipóteses da análise de tela",
    hypothesesIntro:
      "Estes pontos vieram da leitura das telas antigas e da experiência em implantação. Orientaram o redesenho, mas não os registro como achados de teste.",
    hypotheses: [
      {
        title: "Escolher o campo de busca",
        body: "Com vários campos separados para código, referência e veículo, a hipótese era que o vendedor perdia tempo decidindo onde digitar.",
      },
      {
        title: "Siglas e planilha em compras",
        body: "Colunas com siglas e dezenas de filtros sugeriam que o comprador montava a reposição fora do sistema para conseguir priorizar e somar.",
      },
    ],
    limits:
      "Não publico número de participantes, citações nem tempos de tarefa: não foram registrados de forma que eu possa compartilhar.",
  },
  framing: {
    eyebrow: "04 · Enquadramento do problema",
    title: "Um problema por rotina, com a mesma pergunta por trás.",
    intro:
      "Para cada rotina, separei o problema, o contexto em que ele acontece, o que a pessoa precisa, o que o negócio não abre mão e a hipótese de melhoria.",
    hmw: "Como deixar o caminho mais comum óbvio e rápido, sem esconder as regras fiscais e comerciais que o sistema precisa cumprir?",
    labels: {
      problem: "Problema",
      context: "Contexto operacional",
      need: "Necessidade do usuário",
      constraint: "Restrição do negócio",
      hypothesis: "Hipótese de melhoria",
    },
    modules: [
      {
        code: "A",
        name: "Balcão de vendas",
        problem: "Vários campos de busca, uma fileira de ícones sem nome e estoque total e reservado no mesmo número.",
        context: "Atendimento simultâneo no balcão, telefone e WhatsApp, com catálogo grande e muitas peças equivalentes.",
        need: "Achar a peça certa, saber se pode vender agora e montar o orçamento sem perder o total de vista.",
        constraint: "A busca precisa continuar aceitando código interno, referência original e aplicação por veículo.",
        hypothesis: "Uma busca única com estoque livre em destaque e carrinho fixo reduz hesitação e promessas de peça reservada.",
      },
      {
        code: "B",
        name: "Fechamento de pedido",
        problem: "Muitos blocos numa janela só, campos raros com o mesmo peso do total e erro fiscal ou de desconto só no clique final.",
        context: "Caixa com fila, pedidos com desconto negociado, entrega e dados de transporte variáveis.",
        need: "Uma ordem simples de conferência, o total sempre à vista e saber o que corrigir antes de emitir.",
        constraint: "Nenhuma validação fiscal pode ser removida; limites de desconto dependem do perfil e da liberação do gerente.",
        hypothesis: "Três passos com resumo fixo e validação antecipada evitam o bloqueio surpresa no fim.",
      },
      {
        code: "C",
        name: "Sugestão de compras",
        problem: "Dezenas de filtros, colunas com siglas e fornecedor, prazo e aprovação fora da tela.",
        context: "Reposição semanal de várias lojas, negociação de lote com fornecedor e aprovação da gerência por valor.",
        need: "Ver primeiro o que vai faltar, ajustar quantidades e pedir aprovação sem sair do sistema.",
        constraint: "O comprador decide a quantidade final; a compra não pode ser automática. Alçada de aprovação por valor.",
        hypothesis: "Atalhos por urgência, colunas com nome claro e aprovação na tela tiram a montagem do pedido da planilha.",
      },
    ],
    principlesTitle: "Princípios que guiaram as três telas",
    principles: [
      {
        title: "Rotina primeiro, exceção depois",
        body: "O que aparece em quase toda venda fica à vista. Placa, peso e observações da nota abrem só quando alguém precisa.",
      },
      {
        title: "Avisar antes, não depois",
        body: "Toda regra que pode bloquear a emissão é checada durante o preenchimento, com uma frase dizendo como resolver.",
      },
      {
        title: "Nome no lugar de sigla",
        body: "Coluna, botão e aviso dizem o que são. Quem começa na loja amanhã não deveria precisar de um glossário.",
      },
    ],
  },
  decisions: {
    eyebrow: "05 · Decisões de design",
    title: "Sete decisões, com o que deixamos de lado.",
    intro:
      "Cada decisão foi discutida com produto e engenharia. Marco a base de cada uma: observação com usuários ou análise de tela.",
    labels: { why: "Por quê", alternatives: "Alternativas consideradas", tradeoff: "Trade-off", basis: "Base" },
    items: [
      {
        title: "Busca unificada",
        why: "Código, referência original e veículo passam a caber num campo só, com atalho F2. A tela mostra como o termo foi interpretado, para o vendedor confiar no resultado.",
        alternatives: "Reorganizar os campos existentes: mais rápido de implementar, mas o vendedor continuaria escolhendo onde digitar.",
        tradeoff: "Exigiu uma busca no back-end que consulta código, referência e aplicação juntos, e regras para desempatar termos ambíguos.",
        basis: "analysis",
      },
      {
        title: "Filtros avançados recolhidos",
        why: "Depósito, marca e linha são úteis, mas não em toda venda. Ficam a um clique, sem disputar espaço com o resultado.",
        alternatives: "Remover os filtros (perderia casos reais de atacado) ou deixá-los num painel lateral fixo (tiraria espaço da lista).",
        tradeoff: "Quem filtra sempre pelo mesmo depósito ganha um clique a mais.",
        basis: "analysis",
      },
      {
        title: "Hierarquia: estoque livre em primeiro plano",
        why: "O número grande da linha é o que dá para vender agora. Reservado fica ao lado, e outras filiais ao expandir.",
        alternatives: "Janela extra de estoque: lista mais limpa, mas abre e fecha a cada peça cotada.",
        tradeoff: "A linha ficou mais alta. Compensamos trocando a fileira de ícones por uma única ação: Adicionar.",
        basis: "observed",
      },
      {
        title: "Carrinho persistente",
        why: "O orçamento fica visível ao lado da busca, com total atualizado a cada item, e leva direto ao fechamento.",
        alternatives: "Carrinho em aba separada: mais espaço para a lista, mas o vendedor perde o total de vista durante a cotação.",
        tradeoff: "A lista de resultados ficou mais estreita em telas pequenas.",
        basis: "analysis",
      },
      {
        title: "Fechamento organizado em 3 passos",
        why: "Cliente → Pagamento e frete → Fiscal, com resumo de valores sempre à direita. Transporte e observações ficam recolhidos.",
        alternatives: "Uma tela por assunto: pouca informação por tela, mas lento demais para uma venda simples de balcão.",
        tradeoff: "Um passo a mais de navegação para quem já sabia a tela antiga de cor.",
        basis: "analysis",
      },
      {
        title: "Estados e validação antecipada",
        why: "Desconto acima do limite e pendência fiscal são avisados no passo em que aparecem, com a ação para resolver. Sem estoque e busca vazia ganharam texto próprio.",
        alternatives: "Melhorar só o texto do erro final: menos trabalho, mas a fila continuaria parando no fim.",
        tradeoff: "Mapeamos com engenharia cada regra de bloqueio e cada limite de desconto antes de desenhar.",
        basis: "observed",
      },
      {
        title: "Sugestão de compras por urgência",
        why: "Atalhos Críticos e Abaixo do mínimo, colunas com nome claro, fornecedor e prazo na linha e aprovação por valor na própria tela.",
        alternatives: "Compra totalmente automática: menos cliques, mas em autopeças o comprador negocia lote e ajusta quantidade.",
        tradeoff: "Estoque, venda mensal e dados do fornecedor tiveram que vir juntos numa única listagem.",
        basis: "analysis",
      },
    ],
    compareTitle: "As mesmas tarefas, antes e depois",
    compareCols: { task: "Tarefa", before: "Tela anterior", after: "Redesenho" },
    compare: [
      {
        task: "Achar uma peça",
        before: "Escolher entre vários campos qual usar para código, referência ou veículo.",
        after: "Uma barra de busca (F2) que aceita código, referência original ou veículo.",
      },
      {
        task: "Saber se pode vender",
        before: "Estoque total no mesmo número do reservado; abrir outra janela para conferir.",
        after: "Estoque livre em destaque, reservado ao lado e outras filiais ao expandir a linha.",
      },
      {
        task: "Montar o orçamento",
        before: "Adicionar itens sem ver o pedido; o total só aparecia no fechamento.",
        after: "Carrinho fixo na lateral, com total atualizado a cada item.",
      },
      {
        task: "Fechar o pedido",
        before: "Muitos blocos numa janela; o erro aparecia depois de clicar em emitir.",
        after: "3 passos, resumo fixo e pendências avisadas antes de emitir, com o caminho para resolver.",
      },
      {
        task: "Decidir o que comprar",
        before: "Dezenas de filtros e siglas para achar o que é urgente.",
        after: "Filtro de urgência em 1 clique, colunas com nome claro e fornecedor na mesma linha.",
      },
    ],
    takeaway:
      "Nenhuma regra fiscal ou comercial foi removida. O redesenho mudou a ordem e o peso das informações, não o que o sistema faz.",
  },
  exploration: {
    eyebrow: "06 · Exploração de design",
    title: "Fluxo, anatomia, componentes e estados.",
    intro:
      "Os arquivos originais do Figma estão sob NDA. O que aparece aqui é reconstrução conceitual, marcada como tal, feita para mostrar o raciocínio sem expor telas reais.",
    flowTitle: "Fluxo entre as três rotinas",
    flow: [
      { step: "1", screen: "Balcão", body: "Busca, confere estoque livre e monta o orçamento no carrinho." },
      { step: "2", screen: "Fechamento · Cliente", body: "Confirma cliente e entrega; transporte fica recolhido." },
      { step: "3", screen: "Fechamento · Pagamento", body: "Forma de pagamento, frete e desconto, com aviso de limite." },
      { step: "4", screen: "Fechamento · Fiscal", body: "Pendências fiscais apontadas antes de emitir." },
      { step: "5", screen: "Sugestão de compras", body: "O que saiu do estoque aparece priorizado por urgência." },
    ],
    anatomyTitle: "Anatomia do balcão",
    anatomyIntro: "Esquema da hierarquia da tela redesenhada. Reconstrução com peças fictícias.",
    pins: [
      {
        title: "Busca única",
        body: "Código, referência original ou veículo no mesmo campo, com atalho F2. Filtro de depósito fica recolhido.",
      },
      {
        title: "Estoque livre em destaque",
        body: "O número grande é o que dá para vender agora. Reservado e outras filiais ficam ao lado, em cinza.",
      },
      {
        title: "Similares na própria linha",
        body: "Expandir a linha mostra peças equivalentes e saldo em outras filiais, sem abrir janela.",
      },
      {
        title: "Carrinho fixo",
        body: "O orçamento fica à vista com o total, e o botão de fechar leva direto ao passo 1 do fechamento.",
      },
    ],
    componentsTitle: "Componentes da biblioteca no Figma",
    components: [
      { name: "Tabela densa", body: "Linha expansível para equivalentes e filiais, com uma ação principal por linha." },
      { name: "Avisos", body: "Estoque, desconto e fiscal, sempre com a ação que resolve." },
      { name: "Stepper + resumo", body: "Três passos e resumo de valores fixo em todos eles." },
      { name: "Atalhos de teclado", body: "Padrão único de botões e teclas entre as telas." },
    ],
    statesTitle: "Estados de exceção",
    statesCols: { state: "Estado", when: "Quando", response: "Resposta da tela" },
    states: [
      {
        state: "Sem estoque livre",
        when: "Todo o saldo está reservado ou zerado na loja.",
        response: "Linha marcada, Adicionar vira Ver outras filiais e similares abrem na própria linha.",
      },
      {
        state: "Busca sem resultado",
        when: "O termo não bate com código, referência nem veículo.",
        response: "Sugere buscar pela referência original e mostra como o termo foi interpretado.",
      },
      {
        state: "Desconto acima do limite",
        when: "O desconto negociado passa do máximo do vendedor.",
        response: "Aviso no passo 2 com o limite permitido e o botão Pedir liberação ao gerente.",
      },
      {
        state: "Pendência fiscal",
        when: "Item sem classificação fiscal ou cliente com cadastro incompleto.",
        response: "Bloqueio no passo 3 antes de emitir, apontando o item e a ação Corrigir.",
      },
      {
        state: "Compra acima da alçada",
        when: "O total da ordem passa do limite do comprador.",
        response: "O botão vira Enviar para aprovação e o status da ordem fica visível no topo.",
      },
    ],
    prototypeTitle: "Comparador navegável",
    prototypeIntro:
      "Reconstrução em React das três rotinas, com peças e valores fictícios. Alterne entre a tela anterior e o redesenho para comparar.",
    tryTitle: "O que testar",
    tries: [
      "No balcão, busque “pastilha” ou o veículo “Strada” e expanda uma linha.",
      "Adicione itens e veja o carrinho somar; depois clique em Fechar pedido.",
      "No passo 2, dê 12% de desconto e veja o aviso de liberação.",
      "No passo 3, corrija a pendência fiscal e emita o pedido.",
      "Em Compras, filtre os críticos e aumente quantidades até passar da alçada.",
      "Troque para Tela anterior em qualquer rotina para comparar.",
    ],
    materialTitle: "Materiais de design",
    materialIntro: "O que existe de cada etapa e onde aparece nesta página.",
    materialCols: { item: "Material", status: "Situação", where: "Onde ver" },
    materialIndex: [
      { item: "Wireframes", status: "pending", where: "Arquivo original no Figma, aguardando liberação." },
      { item: "Explorações de interface", status: "pending", where: "Arquivo original no Figma, aguardando liberação." },
      { item: "Protótipo Figma usado nos testes", status: "pending", where: "Original aguardando liberação. A versão navegável acima é reconstrução em código." },
      { item: "Componentes", status: "rebuild", where: "Lista acima e componentes visíveis no comparador." },
      { item: "Evolução visual", status: "rebuild", where: "Comparador: alterne entre Tela anterior e Redesenho." },
    ],
    materialNote:
      "Quando a liberação sob NDA for concluída, os originais entram aqui com a etiqueta Original.",
    material: [],
  },
  validation: {
    eyebrow: "07 · Validação e QA",
    title: "Do protótipo ao ar, com os devs.",
    intro:
      "Num ERP em produção, a tela só melhora de verdade se chegar ao ar do jeito que foi pensada. Esta é a cadeia que usei para isso.",
    chain: [
      { step: "Design", body: "Fluxos e telas com componentes da biblioteca." },
      { step: "Protótipo", body: "Protótipo no Figma das tarefas principais." },
      { step: "Teste", body: "Sessões com protótipo e observação em campo." },
      { step: "Ajustes", body: "Mudanças a partir do que travou nos testes." },
      { step: "Critérios de aceite", body: "Regras escritas com os devs, incluindo exceções." },
      { step: "QA", body: "Revisão em homologação com roteiro de teste." },
      { step: "Implementação", body: "Versão no ar, com guias para treinamento." },
    ],
    caveat:
      "Esta é a cadeia de referência. Nem toda funcionalidade passou por todas as etapas: a profundidade do teste variou conforme o tamanho e o risco da mudança.",
    criteriaTitle: "Exemplos de critérios de aceite",
    criteria: [
      "A busca aceita código, referência e veículo no mesmo campo.",
      "O resumo mostra subtotal, desconto, frete e total em todos os passos.",
      "A emissão é bloqueada com explicação se faltar dado fiscal.",
      "O total da compra recalcula ao mudar qualquer quantidade.",
    ],
    qaTitle: "QA e implantação",
    qa: [
      "Revisão da tela em homologação antes de cada versão.",
      "Roteiro de teste com casos de exceção.",
      "Guias visuais para treinar clientes.",
      "Acompanhamento nos primeiros dias em loja.",
    ],
  },
  results: {
    eyebrow: "08 · Resultados e aprendizados",
    title: "O que foi entregue, o que foi medido e o que ainda é meta.",
    intro:
      "Separo o que foi entregue, o que foi medido, o que eu observei, o que ainda é hipótese e o que é objetivo, para não vender meta como resultado.",
    deliveriesTitle: "Entregas",
    deliveries: [
      "Balcão, fechamento e sugestão de compras redesenhados.",
      "Biblioteca de componentes no Figma para as três telas.",
      "Critérios de aceite escritos com engenharia.",
      "Roteiros de QA com casos de exceção.",
      "Guias visuais para treinamento de clientes.",
    ],
    provenTitle: "Resultado comprovado",
    proven: [
      {
        title: "As três rotinas estão em produção",
        body: "Balcão, fechamento e sugestão de compras redesenhados estão no ar e em uso pelos clientes do ALFA ERP.",
      },
    ],
    measuredTitle: "Resultados medidos",
    measured:
      "Nenhum resultado medido é publicado aqui. Os dois indicadores medidos têm valores sob NDA, e não afirmo direção nem percentual.",
    indicatorsTitle: "Indicadores acompanhados",
    trackedLabel: "Medidos (valores sob NDA)",
    tracked: [
      { metric: "Chamados de dúvida pós-implantação", how: "Volume por tela no suporte, antes e depois da versão." },
      { metric: "Tempo de orçamento com vários itens", how: "Observação no balcão durante treinamentos." },
    ],
    proposedLabel: "Propostos (ainda não medidos)",
    proposed: [
      { metric: "Notas recusadas por preenchimento", how: "Rejeições ligadas a cadastro fiscal ou desconto." },
      { metric: "Itens críticos sem reposição", how: "Peças de alto giro que chegaram a zerar." },
    ],
    indicatorsNote: "Não publico os valores medidos por causa do NDA, e não converto indicador em percentual de ganho.",
    qualitativeTitle: "Resultados observados",
    qualitative: [
      {
        title: "Menos dúvidas no treinamento",
        body: "Nos treinamentos de balcão e fechamento depois do lançamento, vi menos perguntas repetidas.",
      },
      {
        title: "Menos bloqueio no caixa",
        body: "Operadores passaram a resolver desconto e pendência fiscal antes de emitir.",
      },
      {
        title: "Compra montada no sistema",
        body: "Compradores passaram a montar o pedido no próprio ERP, em vez de levar para a planilha.",
      },
    ],
    qualitativeNote:
      "Percepção minha em treinamentos e implantações depois do lançamento. Não houve registro formal nem contagem, por isso não são resultados medidos.",
    hypothesesTitle: "Hipóteses",
    hypotheses: [
      {
        hypothesis: "Busca única com estoque livre em destaque reduz hesitação e promessas de peça reservada.",
        status: "Coerente com o que observei, sem medição.",
      },
      {
        hypothesis: "Validar no passo da regra evita notas refeitas por erro de preenchimento.",
        status: "Indicador proposto, ainda não medido.",
      },
      {
        hypothesis: "Urgência e aprovação na tela tiram a montagem do pedido da planilha.",
        status: "Coerente com o que observei, sem medição.",
      },
    ],
    goalsTitle: "Objetivos do redesenho",
    goals: [
      "Menos dúvidas repetidas no treinamento de vendedores e operadores.",
      "Caixa sem bloqueio surpresa na emissão.",
      "Pedido de compra montado no próprio sistema, sem planilha paralela.",
      "Menos notas refeitas por erro de preenchimento.",
    ],
    learningsTitle: "Aprendizados",
    learnings: [
      "Implantação é a melhor pesquisa que existe num ERP: uma tarde no balcão mostra o que nenhum chamado descreve.",
      "Em sistema denso, simplificar é escolher o que fica em primeiro plano, não tirar função.",
      "Separar achado de teste de hipótese de tela ajuda a decidir onde vale investir mais validação.",
      "Mensagem de erro é interface: dizer o que fazer vale mais do que dizer o que deu errado.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Começar a medir notas recusadas e itens críticos sem reposição.",
      "Registrar as observações pós-lançamento com roteiro fixo, para que deixem de ser só percepção.",
      "Levar o padrão de busca única para orçamentos e televendas.",
    ],
  },
  back: "Todos os projetos",
};

const en: ErpContent = {
  kicker: "Web · B2B ERP · Professional case",
  title: "ALFA ERP",
  subtitle:
    "An auto parts ERP used all day at the counter, the till and in purchasing. I redesigned the three routines that slowed the operation down the most. All three are in production.",
  meta: [
    { label: "Role", value: "Product Designer" },
    { label: "Company", value: "ALFA Software (NDA)" },
    { label: "Period", value: "2023 – present" },
    { label: "Field background", value: "2020 – 2023, as Business Analyst" },
    { label: "Status", value: "In production" },
    { label: "Scope", value: "Counter, checkout and purchase suggestions" },
  ],
  badge: "Professional case · NDA",
  notice: NOTICE_EN,
  nda: "I don't show screenshots, client names or internal numbers from ALFA Software. Wherever an indicator appears, I say whether it was measured or proposed.",
  coverCaption: "Conceptual rebuild · fictional data",
  evidence: {
    proven: "Proven",
    observed: "Observed",
    analysis: "Screen analysis",
    hypothesis: "Hypothesis",
    goal: "Goal",
    rebuild: "Rebuild",
    pending: "Pending",
  },
  nav: [
    { id: "visao-geral", label: "01 Overview" },
    { id: "contexto", label: "02 Context" },
    { id: "testes", label: "03 Usability testing" },
    { id: "problemas", label: "04 Problems" },
    { id: "decisoes", label: "05 Decisions" },
    { id: "exploracao", label: "06 Exploration" },
    { id: "validacao", label: "07 Validation & QA" },
    { id: "resultados", label: "08 Results" },
  ],
  overview: {
    eyebrow: "01 · Overview",
    title: "Three core routines, redesigned and in production.",
    tldr: [
      {
        label: "Problem",
        text: "Counter sales, order checkout and purchase suggestions had screens crowded with fields, unlabeled icons and acronyms. New staff took long to learn them, and tax errors only showed up on the last click.",
      },
      {
        label: "Solution",
        text: "One search with free stock up front and a pinned cart; a 3-step checkout with an always-visible summary and warnings before the error; purchasing sorted by urgency, with approval on the same screen.",
      },
      {
        label: "My role",
        text: "As Product Designer I ran observation and prototype sessions, designed flows and screens in Figma, kept the component library and wrote acceptance criteria and QA scripts with the developers. Before that, as a Business Analyst, I led more than 15 ERP rollouts.",
      },
      {
        label: "Status",
        text: "All three redesigned routines are in production. After launch I saw fewer questions in training and fewer blocks at the till, with no formal measurement. The two measured indicators stay under NDA.",
      },
    ],
    legendTitle: "How to read this case",
    legend: [
      { tag: "proven", text: "Confirmed fact: in production or delivered." },
      { tag: "observed", text: "Seen by me in testing, training or rollouts, not measured." },
      { tag: "analysis", text: "Comes from reading the old screen, not confirmed in testing." },
      { tag: "hypothesis", text: "Design bet not measured yet." },
      { tag: "goal", text: "What the redesign aims for. Not a measured result." },
      { tag: "rebuild", text: "Screen or data recreated for this portfolio." },
      { tag: "pending", text: "Material that exists but hasn't been cleared under NDA yet." },
    ],
  },
  context: {
    eyebrow: "02 · Business context",
    title: "A legacy system that can't stop.",
    intro:
      "ALFA ERP serves auto parts distributors and stores. Every change reaches clients who are selling that day, so the redesign had to live with tax rules, commercial approval limits and users who knew the old screens by heart.",
    facts: [
      {
        label: "Market",
        text: "Auto parts distributors and stores, with large catalogs, many equivalent parts and sales over the counter, phone and WhatsApp.",
      },
      {
        label: "Operation",
        text: "Sellers quote with the customer in front of them, cashiers invoice with a queue, buyers restock several stores.",
      },
      {
        label: "Constraints",
        text: "Invoicing with mandatory validations, discount limits per profile, an active client base and training done during rollout.",
      },
      {
        label: "Team",
        text: "Product, engineering, support and rollout. I bridged what I saw in the field and what went into development.",
      },
    ],
    roleTitle: "My path in the product",
    roles: [
      {
        period: "2020 – 2023",
        title: "Business Analyst",
        body: "I led more than 15 ERP rollouts at clients. That's where I saw the routines stall in practice.",
        items: [
          "Process mapping and ERP setup at clients",
          "Training Purchasing, Sales, Stock and Finance teams",
          "Training guides and short videos",
          "My own script to log client feedback",
        ],
        inCase: "Field background: where the context and first signs of the problem came from.",
      },
      {
        period: "2023 – present",
        title: "Product Designer",
        body: "I started designing the screens. I kept doing interviews and field observation, now to decide on and test the redesign.",
        items: [
          "Interviews and observation during training and rollouts",
          "Test sessions with a Figma prototype",
          "Flows, screens and component library",
          "Acceptance criteria and QA with engineering",
        ],
        inCase: "All of the redesign in this case: testing, decisions, screens and delivery.",
      },
    ],
    timelineNote: "The case starts in 2023. The 2020–2023 rollouts appear as context, not as design work.",
    mapTitle: "Where the three routines live",
    mapIntro:
      "The ERP has dozens of screens. The three chosen connect sales to stock: the counter feeds checkout, and what leaves through checkout feeds purchase suggestions.",
    map: [
      { module: "Sales", items: ["Counter", "Quotes", "Phone sales"], focus: true },
      { module: "Billing", items: ["Checkout", "Invoice", "Returns"], focus: true },
      { module: "Purchasing", items: ["Suggestions", "Orders", "Suppliers"], focus: true },
      { module: "Stock", items: ["Balances", "Transfers", "Inventory"] },
      { module: "Finance", items: ["Receivables", "Credit", "Cash"] },
    ],
    peopleTitle: "Who uses each routine",
    labels: { moment: "Moment", need: "Needs", pain: "Gets stuck on" },
    personas: [
      {
        name: "Counter seller",
        role: "Counter, phone and WhatsApp at once",
        moment: "A customer at the counter, another on the phone asking for the same part for a different car.",
        need: "Find the right part fast and know if there's free stock.",
        pain: "Knowing which field to type in and what each icon does.",
      },
      {
        name: "Cashier",
        role: "Billing and invoicing",
        moment: "A queue at the till, an order with a negotiated discount and delivery tomorrow.",
        need: "A simple checking order and the total always in sight.",
        pain: "A technical blocking message on the last click.",
      },
      {
        name: "Buyer",
        role: "Restocking and suppliers",
        moment: "Monday morning, putting together the week's restock for several stores.",
        need: "See what will run out first, adjust quantities and ask for approval.",
        pain: "Acronyms, too many filters and totals done outside the system.",
      },
    ],
    personaNote: "Composite profiles from rollouts and field observation, with no data from real clients.",
  },
  research: {
    eyebrow: "03 · Usability testing and insights",
    title: "What we tested, what we saw and what changed.",
    intro:
      "I tested the redesign of the three routines before development. Below I separate what was confirmed with users from what came from my analysis of the screens, because each weighed differently in the decisions.",
    objectiveTitle: "Goal",
    objective:
      "Check whether the new order of information let sellers, cashiers and buyers finish everyday tasks without help and without errors, before the change reached clients who sell every day.",
    contextTitle: "Context and methods",
    tasksTitle: "Tasks evaluated",
    tasks: [
      { routine: "Counter", task: "Find a part and check whether there's free stock to sell." },
      { routine: "Counter → Checkout", task: "Build the quote and close the order." },
      { routine: "Checkout", task: "Apply a discount over the limit and fix a tax issue before invoicing." },
      { routine: "Purchasing", task: "Prioritize urgent items and build the purchase order." },
    ],
    behaviorsTitle: "Observed behaviors",
    behaviors: [
      "Sellers read the stock number as available and offered parts that were already reserved.",
      "Cashiers only found the discount or tax block when clicking invoice, with the customer waiting, and didn't know what to fix.",
    ],
    iterationsTitle: "Iterations",
    iterationsIntro: "The prototype was adjusted between test rounds, at the two points where people got stuck the most:",
    iterations: [
      { area: "Counter stock row", body: "Adjusted until free stock was read first, with reserved beside it." },
      { area: "Checkout warnings", body: "Adjusted until each warning showed up in the step of its rule, with the action to fix it." },
    ],
    iterationsNote: "I don't publish the intermediate versions. The final state is what the comparator shows.",
    methodsTitle: "Method",
    methods: [
      {
        title: "Observation during training and rollouts",
        body: "Following sellers, cashiers and buyers using the real system with customers waiting. It shows where people hesitate, ask or open another window.",
      },
      {
        title: "Figma prototype sessions",
        body: "Short tasks on the redesign prototype, like finding a part and closing an order with a discount. They checked whether the new order of information made sense before development.",
      },
    ],
    scopeTitle: "Scope",
    scope: ["Counter sales", "Order checkout", "Purchase suggestions"],
    findingsTitle: "Difficulties found and resulting decisions",
    findingLabels: { saw: "Difficulty", changed: "Resulting decision" },
    findings: [
      {
        title: "Free × reserved stock",
        saw: "The old screen showed one stock number that added free and reserved stock. Sellers offered parts that were already taken and only found out later.",
        changed: "Free stock became the main number in the row. Reserved sits beside it, smaller, and other branches show when the row expands.",
      },
      {
        title: "Errors only at the end",
        saw: "Discounts over the limit and incomplete tax data only showed up when invoicing, in technical language, with the customer waiting at the till.",
        changed: "Each rule is now checked in the step where it appears, with a sentence on how to fix it: request approval or fix the record.",
      },
    ],
    hypothesesTitle: "Hypotheses from screen analysis",
    hypothesesIntro:
      "These points came from reading the old screens and from rollout experience. They guided the redesign, but I don't record them as test findings.",
    hypotheses: [
      {
        title: "Choosing the search field",
        body: "With separate fields for code, reference and vehicle, the hypothesis was that sellers lost time deciding where to type.",
      },
      {
        title: "Acronyms and spreadsheets in purchasing",
        body: "Acronym columns and dozens of filters suggested buyers built the restock outside the system to prioritize and total it.",
      },
    ],
    limits:
      "I don't publish participant counts, quotes or task times: they weren't recorded in a way I can share.",
  },
  framing: {
    eyebrow: "04 · Problem framing",
    title: "One problem per routine, with the same question behind it.",
    intro:
      "For each routine I separated the problem, the context it happens in, what the person needs, what the business won't give up and the improvement hypothesis.",
    hmw: "How might we make the most common path obvious and fast, without hiding the tax and business rules the system must follow?",
    labels: {
      problem: "Problem",
      context: "Operational context",
      need: "User need",
      constraint: "Business constraint",
      hypothesis: "Improvement hypothesis",
    },
    modules: [
      {
        code: "A",
        name: "Counter sales",
        problem: "Several search fields, a strip of unlabeled icons and total and reserved stock in one number.",
        context: "Serving the counter, phone and WhatsApp at once, with a large catalog and many equivalent parts.",
        need: "Find the right part, know if it can be sold now and build the quote without losing sight of the total.",
        constraint: "Search must keep accepting internal code, OEM reference and vehicle fitment.",
        hypothesis: "One search with free stock up front and a pinned cart reduces hesitation and promises of reserved parts.",
      },
      {
        code: "B",
        name: "Order checkout",
        problem: "Many blocks in one window, rare fields weighing as much as the total, and tax or discount errors only on the final click.",
        context: "A till with a queue, orders with negotiated discounts, variable delivery and transport data.",
        need: "A simple checking order, the total always in sight and knowing what to fix before invoicing.",
        constraint: "No tax validation can be removed; discount limits depend on the profile and manager approval.",
        hypothesis: "Three steps with a pinned summary and early validation avoid the surprise block at the end.",
      },
      {
        code: "C",
        name: "Purchase suggestions",
        problem: "Dozens of filters, acronym columns and supplier, lead time and approval off-screen.",
        context: "Weekly restock for several stores, batch negotiation with suppliers and manager approval by amount.",
        need: "See what will run out first, adjust quantities and ask for approval without leaving the system.",
        constraint: "The buyer decides the final quantity; purchasing can't be automatic. Approval limit by amount.",
        hypothesis: "Urgency shortcuts, plainly named columns and on-screen approval take order building out of the spreadsheet.",
      },
    ],
    principlesTitle: "Principles behind the three screens",
    principles: [
      {
        title: "Routine first, exceptions later",
        body: "What shows up in almost every sale stays visible. Plate, weight and invoice notes open only when someone needs them.",
      },
      {
        title: "Warn before, not after",
        body: "Every rule that can block invoicing is checked while filling in, with a sentence on how to fix it.",
      },
      {
        title: "Names instead of acronyms",
        body: "Columns, buttons and warnings say what they are. Whoever starts at the store tomorrow shouldn't need a glossary.",
      },
    ],
  },
  decisions: {
    eyebrow: "05 · Design decisions",
    title: "Seven decisions, and what we left out.",
    intro:
      "Every decision was discussed with product and engineering. I mark the basis of each: user observation or screen analysis.",
    labels: { why: "Why", alternatives: "Alternatives considered", tradeoff: "Trade-off", basis: "Basis" },
    items: [
      {
        title: "Unified search",
        why: "Code, OEM reference and vehicle fit in one field, with an F2 shortcut. The screen shows how the term was read, so sellers can trust the result.",
        alternatives: "Rearranging the existing fields: faster to build, but sellers would keep choosing where to type.",
        tradeoff: "It needed a back-end search across code, reference and fitment, plus rules to settle ambiguous terms.",
        basis: "analysis",
      },
      {
        title: "Collapsed advanced filters",
        why: "Warehouse, brand and line are useful, but not in every sale. They sit one click away without competing with results.",
        alternatives: "Removing filters (would lose real wholesale cases) or a fixed side panel (would take space from the list).",
        tradeoff: "People who always filter by the same warehouse get one extra click.",
        basis: "analysis",
      },
      {
        title: "Hierarchy: free stock up front",
        why: "The big number in the row is what can be sold now. Reserved sits beside it, other branches on expand.",
        alternatives: "An extra stock window: cleaner list, but open and close for every quoted part.",
        tradeoff: "Rows got taller. We made up for it by swapping the icon strip for a single Add action.",
        basis: "observed",
      },
      {
        title: "Persistent cart",
        why: "The quote stays visible beside the search, with the total updated on every item, and goes straight to checkout.",
        alternatives: "A cart in a separate tab: more room for the list, but sellers lose sight of the total while quoting.",
        tradeoff: "The results list got narrower on small screens.",
        basis: "analysis",
      },
      {
        title: "Checkout organized in 3 steps",
        why: "Customer → Payment and shipping → Tax, with the value summary always on the right. Transport and notes stay collapsed.",
        alternatives: "One screen per topic: little per screen, but too slow for a simple counter sale.",
        tradeoff: "One more navigation step for people who knew the old screen by heart.",
        basis: "analysis",
      },
      {
        title: "States and early validation",
        why: "Discounts over the limit and tax issues are flagged in the step where they appear, with the fix. No stock and empty search got their own copy.",
        alternatives: "Only improving the final error text: less work, but the queue would still stop at the end.",
        tradeoff: "We mapped every blocking rule and discount limit with engineering before designing.",
        basis: "observed",
      },
      {
        title: "Purchase suggestions by urgency",
        why: "Critical and Below minimum shortcuts, plainly named columns, supplier and lead time in the row and approval by amount on the same screen.",
        alternatives: "Fully automatic purchasing: fewer clicks, but in auto parts the buyer negotiates batches and adjusts quantities.",
        tradeoff: "Stock, monthly sales and supplier data had to come together in one list.",
        basis: "analysis",
      },
    ],
    compareTitle: "The same tasks, before and after",
    compareCols: { task: "Task", before: "Previous screen", after: "Redesign" },
    compare: [
      {
        task: "Find a part",
        before: "Pick which of several fields to use for code, reference or vehicle.",
        after: "One search bar (F2) that takes code, OEM reference or vehicle.",
      },
      {
        task: "Know if you can sell",
        before: "Total stock in the same number as reserved; open another window to check.",
        after: "Free stock up front, reserved beside it and other branches when the row expands.",
      },
      {
        task: "Build the quote",
        before: "Add items without seeing the order; the total only appeared at checkout.",
        after: "Pinned cart on the side, with the total updated on every item.",
      },
      {
        task: "Close the order",
        before: "Many blocks in one window; errors appeared after clicking invoice.",
        after: "3 steps, pinned summary and issues flagged before invoicing, with the way to fix them.",
      },
      {
        task: "Decide what to buy",
        before: "Dozens of filters and acronyms to find what's urgent.",
        after: "Urgency filter in 1 click, plainly named columns and supplier on the same row.",
      },
    ],
    takeaway:
      "No tax or business rule was removed. The redesign changed the order and weight of information, not what the system does.",
  },
  exploration: {
    eyebrow: "06 · Design exploration",
    title: "Flow, anatomy, components and states.",
    intro:
      "The original Figma files are under NDA. What appears here is a conceptual rebuild, labeled as such, made to show the reasoning without exposing real screens.",
    flowTitle: "Flow across the three routines",
    flow: [
      { step: "1", screen: "Counter", body: "Search, check free stock and build the quote in the cart." },
      { step: "2", screen: "Checkout · Customer", body: "Confirm customer and delivery; transport stays collapsed." },
      { step: "3", screen: "Checkout · Payment", body: "Payment method, shipping and discount, with a limit warning." },
      { step: "4", screen: "Checkout · Tax", body: "Tax issues flagged before invoicing." },
      { step: "5", screen: "Purchase suggestions", body: "What left stock shows up prioritized by urgency." },
    ],
    anatomyTitle: "Anatomy of the counter",
    anatomyIntro: "Diagram of the redesigned screen's hierarchy. Rebuild with fictional parts.",
    pins: [
      {
        title: "One search",
        body: "Code, OEM reference or vehicle in the same field, with an F2 shortcut. The warehouse filter stays collapsed.",
      },
      {
        title: "Free stock up front",
        body: "The big number is what can be sold right now. Reserved and other branches sit beside it, in grey.",
      },
      {
        title: "Equivalents in the row",
        body: "Expanding the row shows equivalent parts and stock at other branches, without opening a window.",
      },
      {
        title: "Pinned cart",
        body: "The quote stays in sight with its total, and the close button goes straight to step 1 of checkout.",
      },
    ],
    componentsTitle: "Figma library components",
    components: [
      { name: "Dense table", body: "Expandable row for equivalents and branches, with one main action per row." },
      { name: "Warnings", body: "Stock, discount and tax, always with the action that fixes it." },
      { name: "Stepper + summary", body: "Three steps and a value summary pinned on all of them." },
      { name: "Keyboard shortcuts", body: "One pattern of buttons and keys across screens." },
    ],
    statesTitle: "Exception states",
    statesCols: { state: "State", when: "When", response: "Screen response" },
    states: [
      {
        state: "No free stock",
        when: "All stock is reserved or zero at this store.",
        response: "Row is flagged, Add becomes See other branches and equivalents open in the row.",
      },
      {
        state: "Search with no results",
        when: "The term matches no code, reference or vehicle.",
        response: "Suggests searching by OEM reference and shows how the term was read.",
      },
      {
        state: "Discount over the limit",
        when: "The negotiated discount exceeds the seller's maximum.",
        response: "Warning in step 2 with the allowed limit and a Request manager approval button.",
      },
      {
        state: "Tax issue",
        when: "An item lacks tax classification or the customer record is incomplete.",
        response: "Blocked in step 3 before invoicing, pointing to the item and a Fix action.",
      },
      {
        state: "Purchase over the limit",
        when: "The order total exceeds the buyer's authority.",
        response: "The button becomes Send for approval and the order status shows at the top.",
      },
    ],
    prototypeTitle: "Interactive comparator",
    prototypeIntro:
      "A React rebuild of the three routines, with fictional parts and prices. Switch between the previous screen and the redesign to compare.",
    tryTitle: "What to try",
    tries: [
      "At the counter, search “pastilha” or the vehicle “Strada” and expand a row.",
      "Add items and watch the cart total; then click Close order.",
      "In step 2, give a 12% discount and see the approval warning.",
      "In step 3, fix the tax issue and issue the order.",
      "In Purchasing, filter critical items and raise quantities past the limit.",
      "Switch to Previous screen on any routine to compare.",
    ],
    materialTitle: "Design materials",
    materialIntro: "What exists from each stage and where it shows up on this page.",
    materialCols: { item: "Material", status: "Status", where: "Where to see it" },
    materialIndex: [
      { item: "Wireframes", status: "pending", where: "Original Figma file, waiting for clearance." },
      { item: "Interface explorations", status: "pending", where: "Original Figma file, waiting for clearance." },
      { item: "Figma prototype used in testing", status: "pending", where: "Original waiting for clearance. The interactive version above is a code rebuild." },
      { item: "Components", status: "rebuild", where: "List above and components visible in the comparator." },
      { item: "Visual evolution", status: "rebuild", where: "Comparator: switch between Previous screen and Redesign." },
    ],
    materialNote:
      "Once NDA clearance is done, the originals go here with the Original label.",
    material: [],
  },
  validation: {
    eyebrow: "07 · Validation & QA",
    title: "From prototype to production, with the devs.",
    intro:
      "In a live ERP, a screen only really improves if it ships the way it was designed. This is the chain I used for that.",
    chain: [
      { step: "Design", body: "Flows and screens with library components." },
      { step: "Prototype", body: "Figma prototype of the main tasks." },
      { step: "Test", body: "Prototype sessions and field observation." },
      { step: "Adjustments", body: "Changes based on what stalled in testing." },
      { step: "Acceptance criteria", body: "Rules written with the devs, exceptions included." },
      { step: "QA", body: "Review in staging with a test script." },
      { step: "Implementation", body: "Release in production, with training guides." },
    ],
    caveat:
      "This is the reference chain. Not every feature went through every step: test depth varied with the size and risk of the change.",
    criteriaTitle: "Sample acceptance criteria",
    criteria: [
      "Search takes code, reference and vehicle in one field.",
      "The summary shows subtotal, discount, shipping and total on every step.",
      "Invoicing is blocked with an explanation if tax data is missing.",
      "The purchase total recalculates when any quantity changes.",
    ],
    qaTitle: "QA and rollout",
    qa: [
      "Screen review in staging before every release.",
      "Test script with exception cases.",
      "Visual guides to train clients.",
      "On-site follow-up in the first days.",
    ],
  },
  results: {
    eyebrow: "08 · Results and learnings",
    title: "What shipped, what was measured and what is still a goal.",
    intro:
      "I separate what shipped, what was measured, what I observed, what is still a hypothesis and what is a goal, so a target never reads as a result.",
    deliveriesTitle: "Deliverables",
    deliveries: [
      "Counter, checkout and purchase suggestions redesigned.",
      "Figma component library for the three screens.",
      "Acceptance criteria written with engineering.",
      "QA scripts with exception cases.",
      "Visual guides for client training.",
    ],
    provenTitle: "Proven result",
    proven: [
      {
        title: "All three routines are in production",
        body: "The redesigned counter, checkout and purchase suggestions are live and used by ALFA ERP clients.",
      },
    ],
    measuredTitle: "Measured results",
    measured:
      "No measured result is published here. The two measured indicators have values under NDA, and I don't claim direction or percentage.",
    indicatorsTitle: "Tracked indicators",
    trackedLabel: "Measured (values under NDA)",
    tracked: [
      { metric: "Post-rollout question tickets", how: "Volume per screen in support, before and after the release." },
      { metric: "Time to build a multi-item quote", how: "Observed at the counter during training." },
    ],
    proposedLabel: "Proposed (not measured yet)",
    proposed: [
      { metric: "Invoices rejected for input errors", how: "Rejections tied to tax data or discounts." },
      { metric: "Critical items left without restock", how: "High-turnover parts that hit zero." },
    ],
    indicatorsNote: "I don't publish measured values because of the NDA, and I don't turn indicators into percentage gains.",
    qualitativeTitle: "Observed results",
    qualitative: [
      {
        title: "Fewer questions in training",
        body: "In counter and checkout training after launch, I saw fewer repeated questions.",
      },
      {
        title: "Fewer blocks at the till",
        body: "Cashiers started fixing discount and tax issues before invoicing.",
      },
      {
        title: "Purchase orders built in the system",
        body: "Buyers started building orders in the ERP itself instead of a spreadsheet.",
      },
    ],
    qualitativeNote:
      "My own perception in training and rollouts after launch. There was no formal record or count, so these aren't measured results.",
    hypothesesTitle: "Hypotheses",
    hypotheses: [
      {
        hypothesis: "One search with free stock up front reduces hesitation and promises of reserved parts.",
        status: "Consistent with what I observed, not measured.",
      },
      {
        hypothesis: "Validating in the step of each rule avoids invoices redone because of input errors.",
        status: "Proposed indicator, not measured yet.",
      },
      {
        hypothesis: "Urgency and on-screen approval take order building out of the spreadsheet.",
        status: "Consistent with what I observed, not measured.",
      },
    ],
    goalsTitle: "Redesign goals",
    goals: [
      "Fewer repeated questions when training sellers and cashiers.",
      "No surprise blocks at the till when invoicing.",
      "Purchase orders built in the system, without a side spreadsheet.",
      "Fewer invoices redone because of input errors.",
    ],
    learningsTitle: "Learnings",
    learnings: [
      "Rollouts are the best research an ERP can get: one afternoon at the counter shows what no ticket describes.",
      "In a dense system, simplifying means choosing what comes first, not removing features.",
      "Separating test findings from screen hypotheses helps decide where more validation is worth it.",
      "Error messages are interface: saying what to do beats saying what went wrong.",
    ],
    nextTitle: "Next steps",
    next: [
      "Start measuring rejected invoices and critical items without restock.",
      "Record post-launch observations with a fixed script, so they stop being only perception.",
      "Bring the single-search pattern to quotes and phone sales.",
    ],
  },
  back: "All projects",
};

export const ERP_CONTENT: Record<Locale, ErpContent> = { pt, en };
