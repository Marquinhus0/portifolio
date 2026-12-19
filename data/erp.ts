import type { Locale } from "@/context/LanguageContext";

/**
 * ALFA ERP: case real (ALFA Software), apresentado sob NDA.
 * As telas são reconstruções com dados fictícios. Não há números internos
 * de resultado; os indicadores listados são o que o time acompanhava.
 */

export interface ErpContent {
  kicker: string;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  badge: string;
  transparency: string;
  nav: { id: string; label: string }[];
  tldr: { label: string; text: string }[];
  problem: {
    eyebrow: string;
    title: string;
    intro: string;
    fronts: { code: string; name: string; job: string; facts: string[]; cost: string }[];
    insights: { title: string; body: string }[];
  };
  compare: {
    eyebrow: string;
    title: string;
    intro: string;
    cols: { task: string; before: string; after: string };
    rows: { task: string; before: string; after: string }[];
    takeaway: string;
  };
  users: {
    eyebrow: string;
    title: string;
    intro: string;
    labels: { moment: string; need: string; pain: string };
    personas: { name: string; role: string; moment: string; need: string; pain: string }[];
    note: string;
  };
  framing: {
    eyebrow: string;
    title: string;
    hmw: string;
    principlesTitle: string;
    principles: { title: string; body: string }[];
    hypothesesTitle: string;
    hypotheses: { hypothesis: string; test: string }[];
  };
  architecture: {
    eyebrow: string;
    title: string;
    intro: string;
    mapTitle: string;
    map: { module: string; items: string[]; focus?: boolean }[];
    screenTitle: string;
    pins: { title: string; body: string }[];
  };
  decisions: {
    eyebrow: string;
    title: string;
    intro: string;
    labels: { problem: string; choice: string; discarded: string; tradeoff: string };
    items: { title: string; problem: string; choice: string; discarded: string; tradeoff: string }[];
  };
  prototype: {
    eyebrow: string;
    title: string;
    intro: string;
    tryTitle: string;
    tries: string[];
  };
  states: {
    eyebrow: string;
    title: string;
    intro: string;
    cols: { state: string; when: string; response: string };
    items: { state: string; when: string; response: string }[];
  };
  delivery: {
    eyebrow: string;
    title: string;
    intro: string;
    columns: { title: string; items: string[] }[];
    process: { step: string; body: string }[];
  };
  results: {
    eyebrow: string;
    title: string;
    intro: string;
    observedTitle: string;
    observed: { title: string; body: string }[];
    indicatorsTitle: string;
    indicators: { metric: string; how: string }[];
    note: string;
  };
  learnings: {
    eyebrow: string;
    title: string;
    items: string[];
    nextTitle: string;
    next: string[];
  };
  back: string;
}

const pt: ErpContent = {
  kicker: "Web · ERP B2B · Case real",
  title: "ALFA ERP",
  subtitle:
    "Um ERP de autopeças usado o dia todo no balcão, no caixa e em compras. Redesenhei as três rotinas que mais travavam a operação para que fossem rápidas de aprender e difíceis de errar.",
  meta: [
    { label: "Papel", value: "Product Designer" },
    { label: "Empresa", value: "ALFA Software (NDA)" },
    { label: "Período", value: "2020 – atual" },
    { label: "Entregas", value: "Discovery em campo, fluxos, Figma, Design System, critérios de aceite, QA" },
  ],
  badge: "Case real · NDA",
  transparency:
    "Case real sob NDA. Não mostro prints nem números internos da ALFA Software ou dos clientes. As telas e o protótipo desta página são reconstruções com peças, clientes e valores fictícios, fiéis aos problemas e às soluções que entregamos.",
  nav: [
    { id: "resumo", label: "Resumo" },
    { id: "problema", label: "Problema" },
    { id: "antes-depois", label: "Antes × depois" },
    { id: "pessoas", label: "Pessoas" },
    { id: "enquadramento", label: "Enquadramento" },
    { id: "arquitetura", label: "Arquitetura" },
    { id: "decisoes", label: "Decisões" },
    { id: "prototipo", label: "Protótipo" },
    { id: "estados", label: "Estados" },
    { id: "entrega", label: "Entrega" },
    { id: "resultados", label: "Resultados" },
    { id: "aprendizados", label: "Aprendizados" },
  ],
  tldr: [
    {
      label: "Problema",
      text: "Balcão de vendas, fechamento de pedido e sugestão de compras tinham telas lotadas de campos, ícones sem nome e siglas. Quem era novo demorava a aprender, e erros fiscais só apareciam no último clique.",
    },
    {
      label: "Solução",
      text: "Busca única com estoque livre em destaque e carrinho fixo; fechamento em 3 passos com resumo sempre visível e aviso antes do erro; compras ordenadas por urgência com aprovação na própria tela.",
    },
    {
      label: "Meu papel",
      text: "Acompanhei mais de 15 implantações em clientes, organizei os feedbacks, desenhei fluxos e telas no Figma, mantive a biblioteca de componentes e escrevi critérios de aceite e testes de QA com os devs.",
    },
    {
      label: "Resultado",
      text: "Menos dúvidas repetidas nos treinamentos, fluxos que não dependem de decorar códigos e um método de registrar feedback que a empresa passou a usar. Números internos ficam sob NDA.",
    },
  ],
  problem: {
    eyebrow: "Problema",
    title: "O sistema tinha todas as funções. O difícil era achá-las.",
    intro:
      "Nas implantações, o padrão se repetia: o cliente não pedia funções novas. Ele se perdia nas que já existiam, porque tudo aparecia ao mesmo tempo e com o mesmo peso.",
    fronts: [
      {
        code: "A",
        name: "Balcão de vendas",
        job: "Achar a peça certa e cotar enquanto atende balcão e telefone.",
        facts: [
          "9 campos de busca separados",
          "11 ícones sem nome abaixo do preço",
          "Estoque total e reservado no mesmo número",
        ],
        cost: "Vendedor novo trava no atendimento",
      },
      {
        code: "B",
        name: "Fechamento de pedido",
        job: "Fechar pagamento, frete e nota fiscal sem errar.",
        facts: [
          "8 blocos misturados numa janela",
          "Placa e peso disputando espaço com o total",
          "Erro fiscal ou de desconto só no clique final",
        ],
        cost: "Fila parada e nota refeita",
      },
      {
        code: "C",
        name: "Sugestão de compras",
        job: "Repor o que vai faltar antes que falte.",
        facts: [
          "Mais de 22 filtros no topo",
          "14 colunas com siglas (VDA, MED, MC…)",
          "Fornecedor, prazo e aprovação fora da tela",
        ],
        cost: "Compra feita no Excel",
      },
    ],
    insights: [
      {
        title: "Não faltava função, sobrava ruído",
        body: "O que era usado em quase toda venda tinha o mesmo destaque do que aparecia uma vez por mês. O olho não sabia por onde começar.",
      },
      {
        title: "O erro aparecia tarde demais",
        body: "Desconto acima do limite e cadastro fiscal incompleto eram detectados só na emissão, quando o cliente já estava esperando no caixa.",
      },
      {
        title: "A planilha era um sintoma",
        body: "Comprador exportando tudo para o Excel não era preferência: era a única forma de filtrar urgências e somar o pedido antes de pedir aprovação.",
      },
    ],
  },
  compare: {
    eyebrow: "Antes × depois",
    title: "As mesmas tarefas, com menos esforço.",
    intro:
      "Comparo o fluxo antigo com o redesenhado nas tarefas que mais apareciam nas implantações e nos chamados de suporte.",
    cols: { task: "Tarefa", before: "Tela antiga", after: "Redesenho" },
    rows: [
      {
        task: "Achar uma peça",
        before: "Escolher entre 9 campos qual usar para código, referência ou veículo.",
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
        before: "8 blocos numa janela só; o erro aparecia depois de clicar em emitir.",
        after: "3 passos curtos, resumo fixo e pendências avisadas antes de emitir, com o caminho para resolver.",
      },
      {
        task: "Decidir o que comprar",
        before: "22 filtros, siglas e exportação para planilha para achar o urgente.",
        after: "Filtro de urgência em 1 clique, colunas com nome claro e fornecedor na mesma linha.",
      },
      {
        task: "Pedir aprovação",
        before: "Somar fora do sistema e mandar para o gestor por mensagem.",
        after: "Total calculado na tela e aprovação da gerência pedida quando passa do limite.",
      },
    ],
    takeaway:
      "Nenhuma regra fiscal ou comercial foi removida. O redesenho mudou a ordem e o peso das informações, não o que o sistema faz.",
  },
  users: {
    eyebrow: "Pessoas",
    title: "Três rotinas, três pessoas sob pressão.",
    intro: "Perfis montados a partir do que vi nas implantações em distribuidoras e lojas de autopeças.",
    labels: { moment: "Momento", need: "Precisa", pain: "Trava em" },
    personas: [
      {
        name: "Vendedor de balcão",
        role: "Balcão, telefone e WhatsApp ao mesmo tempo",
        moment: "Cliente no balcão, outro no telefone pedindo a mesma peça para outro carro.",
        need: "Achar a peça certa em segundos e saber se tem livre para vender.",
        pain: "Decorar em qual campo digitar e o que significa cada ícone.",
      },
      {
        name: "Operador de caixa",
        role: "Faturamento e emissão de nota",
        moment: "Fila no caixa, pedido de balcão com desconto negociado e entrega para amanhã.",
        need: "Uma ordem simples de conferência e o total sempre à vista.",
        pain: "Mensagem técnica de bloqueio no último clique, sem saber o que corrigir.",
      },
      {
        name: "Comprador",
        role: "Reposição de estoque e fornecedores",
        moment: "Segunda de manhã, montando a reposição da semana para três lojas.",
        need: "Ver o que vai faltar primeiro, ajustar quantidades e pedir aprovação.",
        pain: "Siglas, filtros demais e planilha paralela para somar o pedido.",
      },
    ],
    note: "Perfis compostos, sem dados pessoais de clientes reais.",
  },
  framing: {
    eyebrow: "Enquadramento",
    title: "O que guiou cada tela.",
    hmw: "Como deixar o caminho mais comum óbvio e rápido, sem esconder as regras fiscais e comerciais que o sistema precisa cumprir?",
    principlesTitle: "Princípios",
    principles: [
      {
        title: "Rotina primeiro, exceção depois",
        body: "O que aparece em quase toda venda fica à vista. Placa, peso e observações da nota abrem só quando alguém precisa.",
      },
      {
        title: "Avisar antes, não depois",
        body: "Toda regra que pode bloquear a emissão é checada enquanto a pessoa preenche, com uma frase dizendo como resolver.",
      },
      {
        title: "Nome no lugar de sigla",
        body: "Coluna, botão e aviso dizem o que são. Quem entra na loja amanhã não deveria precisar de um glossário.",
      },
    ],
    hypothesesTitle: "Hipóteses e como validamos",
    hypotheses: [
      {
        hypothesis: "Uma busca única resolve a maioria das consultas no balcão.",
        test: "Observar vendedores em implantação e revisar com o suporte quais buscas geravam chamado.",
      },
      {
        hypothesis: "Fechar em 3 passos com validação antecipada reduz notas refeitas.",
        test: "Mapear com engenharia cada regra de bloqueio e acompanhar o caixa nos primeiros dias após a atualização.",
      },
      {
        hypothesis: "Ordenar por urgência tira a compra da planilha.",
        test: "Treinar compradores no fluxo novo e ver se ainda exportavam para montar o pedido.",
      },
    ],
  },
  architecture: {
    eyebrow: "Arquitetura",
    title: "Onde as três frentes vivem no ERP.",
    intro:
      "O ERP tem dezenas de telas. Trabalhei nas três que ligam a venda ao estoque: o balcão alimenta o fechamento, e o que sai pelo fechamento alimenta a sugestão de compras.",
    mapTitle: "Mapa dos módulos",
    map: [
      { module: "Vendas", items: ["Balcão", "Orçamentos", "Televendas"], focus: true },
      { module: "Faturamento", items: ["Fechamento", "Nota fiscal", "Devoluções"], focus: true },
      { module: "Compras", items: ["Sugestão", "Ordens", "Fornecedores"], focus: true },
      { module: "Estoque", items: ["Saldos", "Transferências", "Inventário"] },
      { module: "Financeiro", items: ["Contas a receber", "Crédito", "Caixa"] },
    ],
    screenTitle: "Anatomia do balcão",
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
  },
  decisions: {
    eyebrow: "Decisões",
    title: "O que escolhemos e o que deixamos de lado.",
    intro: "Cada decisão foi discutida com produto e engenharia. As alternativas descartadas também tinham argumentos bons.",
    labels: { problem: "Problema", choice: "Escolha", discarded: "Descartado", tradeoff: "Custo" },
    items: [
      {
        title: "Uma busca no lugar de nove campos",
        problem: "O vendedor precisava saber em qual campo digitar código, referência ou veículo.",
        choice: "Barra única que reconhece o tipo de termo, com filtros extras recolhidos.",
        discarded: "Reorganizar os 9 campos: mais rápido de codar, mas o vendedor continuaria adivinhando.",
        tradeoff: "Exigiu alinhar com os devs uma busca que consulta código, referência e aplicação juntos.",
      },
      {
        title: "Estoque livre como número principal",
        problem: "Estoque total e reservado apareciam juntos, e vendedores prometiam peça que já tinha dono.",
        choice: "Mostrar o livre em destaque, o reservado ao lado e outras filiais sob clique.",
        discarded: "Janela extra de estoque: lista mais curta, mas abre e fecha a cada peça cotada.",
        tradeoff: "A linha ficou mais alta. Compensamos tirando os 11 ícones e deixando só [+ Adicionar].",
      },
      {
        title: "Fechamento em 3 passos com resumo fixo",
        problem: "8 blocos na mesma janela; campos raros tinham o mesmo peso do total.",
        choice: "Cliente → Pagamento e frete → Fiscal, com resumo de valores sempre à direita.",
        discarded: "Seis telas, uma por assunto: pouca informação por tela, mas lento para uma venda simples de balcão.",
        tradeoff: "Um passo a mais de navegação para quem já sabia a tela antiga de cor.",
      },
      {
        title: "Validar enquanto preenche",
        problem: "Desconto acima do limite e cadastro fiscal incompleto só eram detectados na emissão.",
        choice: "Checar cada regra no passo em que ela aparece e dizer como resolver: pedir liberação, corrigir cadastro.",
        discarded: "Melhorar só o texto do erro final: menos trabalho, mas a fila continuaria parando no fim.",
        tradeoff: "Mapeamos com engenharia cada mensagem de bloqueio e cada limite de desconto.",
      },
      {
        title: "Compras por urgência, com aprovação na tela",
        problem: "22 filtros e siglas escondiam o que ia faltar; a aprovação acontecia fora do sistema.",
        choice: "Atalhos Críticos (< 7 dias) e Abaixo do mínimo, colunas com nome claro e aprovação por valor.",
        discarded: "Compra 100% automática: menos cliques, mas em autopeças o comprador negocia lote e ajusta quantidade.",
        tradeoff: "Precisou reunir estoque, venda mensal e dados do fornecedor numa única listagem.",
      },
    ],
  },
  prototype: {
    eyebrow: "Protótipo",
    title: "Experimente as três rotinas.",
    intro:
      "Reconstrução em React, com peças e valores fictícios. Use o seletor Antes / Depois para ver o problema e a solução em cada tela.",
    tryTitle: "O que testar",
    tries: [
      "No balcão, busque “pastilha” ou o veículo “Strada” e expanda uma linha.",
      "Adicione itens e veja o carrinho somar; depois clique em Fechar pedido.",
      "No passo 2, dê 12% de desconto e veja o aviso de liberação.",
      "No passo 3, corrija a pendência fiscal e emita o pedido.",
      "Em Compras, filtre os críticos e mude quantidades até passar de R$ 25 mil.",
      "Troque para Antes em qualquer tela para comparar.",
    ],
  },
  states: {
    eyebrow: "Estados",
    title: "O que acontece quando algo foge do normal.",
    intro: "Os estados de exceção eram onde o atendimento mais travava, então ganharam texto e ação próprios.",
    cols: { state: "Estado", when: "Quando", response: "Resposta da tela" },
    items: [
      {
        state: "Sem estoque livre",
        when: "Todo o saldo está reservado ou zerado na loja.",
        response: "Linha marcada, botão Adicionar troca para Ver outras filiais e similares abrem na própria linha.",
      },
      {
        state: "Busca sem resultado",
        when: "Termo não bate com código, referência nem veículo.",
        response: "Sugere buscar pela referência original e mostra como foi interpretado o termo digitado.",
      },
      {
        state: "Desconto acima do limite",
        when: "Desconto negociado passa do máximo do vendedor.",
        response: "Aviso no passo 2 com o limite permitido e o botão Pedir liberação ao gerente.",
      },
      {
        state: "Pendência fiscal",
        when: "Item sem classificação fiscal ou cliente com cadastro incompleto.",
        response: "Bloqueio no passo 3 antes de emitir, apontando o item e a ação Corrigir.",
      },
      {
        state: "Compra acima de R$ 25 mil",
        when: "Total da ordem passa da alçada do comprador.",
        response: "Botão muda para Enviar para aprovação e o status da ordem fica visível no topo.",
      },
    ],
  },
  delivery: {
    eyebrow: "Entrega",
    title: "Do Figma ao ar, junto com os devs.",
    intro:
      "Num ERP em produção, a tela só melhora de verdade se chegar ao ar do jeito que foi pensada. Parte do trabalho foi garantir isso.",
    columns: [
      {
        title: "Biblioteca no Figma",
        items: [
          "Tabela densa com linha expansível",
          "Avisos de estoque, desconto e fiscal",
          "Stepper de 3 passos e resumo fixo",
          "Botões e atalhos de teclado padronizados",
        ],
      },
      {
        title: "Critérios de aceite",
        items: [
          "Busca aceita código, referência e veículo no mesmo campo",
          "Resumo mostra subtotal, desconto, frete e total em todos os passos",
          "Emissão bloqueada com explicação se faltar dado fiscal",
          "Total da compra recalcula ao mudar qualquer quantidade",
        ],
      },
      {
        title: "QA e implantação",
        items: [
          "Revisão da tela em homologação antes de cada versão",
          "Roteiro de teste com casos de exceção",
          "Guias visuais para treinar clientes",
          "Acompanhamento nos primeiros dias em loja",
        ],
      },
    ],
    process: [
      { step: "Campo", body: "Observação em mais de 15 implantações" },
      { step: "Prioridade", body: "Feedback registrado num roteiro único" },
      { step: "Design", body: "Fluxos e telas com componentes da biblioteca" },
      { step: "Entrega", body: "Critérios de aceite, QA e treinamento" },
    ],
  },
  results: {
    eyebrow: "Resultados",
    title: "O que mudou na operação.",
    intro:
      "Os números de uso são da ALFA Software e dos clientes, e ficam sob NDA. Abaixo, o que observei de perto e o que o time passou a acompanhar.",
    observedTitle: "Observado nas implantações",
    observed: [
      {
        title: "Treinamento com menos dúvidas",
        body: "Vendedores e operadores novos passaram a aprender balcão e fechamento com menos perguntas repetidas.",
      },
      {
        title: "Caixa sem bloqueio surpresa",
        body: "Operadores relataram mais segurança: quando algo trava, a tela diz o motivo e o que fazer.",
      },
      {
        title: "Menos planilha paralela",
        body: "Compradores entenderam o cálculo da sugestão e passaram a montar o pedido no próprio sistema.",
      },
      {
        title: "Feedback virou método",
        body: "O roteiro de registro de feedback que criei passou a ser usado pela empresa nas implantações.",
      },
    ],
    indicatorsTitle: "Indicadores acompanhados",
    indicators: [
      { metric: "Chamados de dúvida pós-implantação", how: "Volume por tela no suporte, antes e depois da versão." },
      { metric: "Notas recusadas por preenchimento", how: "Rejeições ligadas a cadastro fiscal ou desconto." },
      { metric: "Tempo de orçamento com vários itens", how: "Observação no balcão durante treinamentos." },
      { metric: "Itens críticos sem reposição", how: "Peças de alto giro que chegaram a zerar." },
    ],
    note: "Sem números internos por causa do NDA.",
  },
  learnings: {
    eyebrow: "Aprendizados",
    title: "O que levo deste projeto.",
    items: [
      "Implantação é a melhor pesquisa que existe num ERP: em uma tarde no balcão aparece o que nenhum chamado descreve.",
      "Em sistema denso, simplificar é escolher o que fica em primeiro plano, não tirar função.",
      "Escrever critérios de aceite com os devs evitou mais retrabalho do que qualquer protótipo bonito.",
      "Mensagem de erro é interface: dizer o que fazer vale mais do que dizer o que deu errado.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Levar o padrão de busca única para orçamentos e televendas.",
      "Medir tempo de tarefa em teste moderado, além da observação em loja.",
      "Documentar os padrões de aviso para outros módulos do ERP.",
    ],
  },
  back: "Todos os projetos",
};

const en: ErpContent = {
  kicker: "Web · B2B ERP · Real case",
  title: "ALFA ERP",
  subtitle:
    "An auto parts ERP used all day at the counter, the till and in purchasing. I redesigned the three routines that slowed the operation down the most, so they would be quick to learn and hard to get wrong.",
  meta: [
    { label: "Role", value: "Product Designer" },
    { label: "Company", value: "ALFA Software (NDA)" },
    { label: "Period", value: "2020 – present" },
    { label: "Deliverables", value: "Field discovery, flows, Figma, Design System, acceptance criteria, QA" },
  ],
  badge: "Real case · NDA",
  transparency:
    "Real case under NDA. I don't show screenshots or internal numbers from ALFA Software or its clients. The screens and prototype on this page are rebuilds with fictional parts, customers and prices, faithful to the problems and the solutions we shipped.",
  nav: [
    { id: "resumo", label: "Summary" },
    { id: "problema", label: "Problem" },
    { id: "antes-depois", label: "Before × after" },
    { id: "pessoas", label: "People" },
    { id: "enquadramento", label: "Framing" },
    { id: "arquitetura", label: "Architecture" },
    { id: "decisoes", label: "Decisions" },
    { id: "prototipo", label: "Prototype" },
    { id: "estados", label: "States" },
    { id: "entrega", label: "Delivery" },
    { id: "resultados", label: "Results" },
    { id: "aprendizados", label: "Learnings" },
  ],
  tldr: [
    {
      label: "Problem",
      text: "Counter sales, order closing and purchase suggestions had screens crowded with fields, unlabeled icons and acronyms. New staff took long to learn them, and tax errors only showed up on the last click.",
    },
    {
      label: "Solution",
      text: "One search with free stock up front and a pinned cart; a 3-step checkout with an always-visible summary and warnings before the error; purchasing sorted by urgency with approval on the same screen.",
    },
    {
      label: "My role",
      text: "I followed 15+ client rollouts, organized feedback, designed flows and screens in Figma, kept the component library and wrote acceptance criteria and QA tests with the developers.",
    },
    {
      label: "Outcome",
      text: "Fewer repeated questions in training, flows that don't rely on memorized codes, and a feedback method the company adopted. Internal numbers stay under NDA.",
    },
  ],
  problem: {
    eyebrow: "Problem",
    title: "The system had every feature. Finding them was the hard part.",
    intro:
      "Across rollouts the pattern repeated: clients didn't ask for new features. They got lost in the existing ones, because everything showed up at once with the same weight.",
    fronts: [
      {
        code: "A",
        name: "Counter sales",
        job: "Find the right part and quote it while serving the counter and the phone.",
        facts: ["9 separate search fields", "11 unlabeled icons under the price", "Total and reserved stock in one number"],
        cost: "New sellers stall mid-service",
      },
      {
        code: "B",
        name: "Order closing",
        job: "Close payment, shipping and invoice without mistakes.",
        facts: [
          "8 blocks mixed in one window",
          "Plate and weight competing with the total",
          "Tax or discount errors only on the final click",
        ],
        cost: "Stalled queue and redone invoices",
      },
      {
        code: "C",
        name: "Purchase suggestions",
        job: "Restock what will run out before it does.",
        facts: ["22+ filters at the top", "14 columns of acronyms", "Supplier, lead time and approval off-screen"],
        cost: "Purchasing done in Excel",
      },
    ],
    insights: [
      {
        title: "Not missing features, too much noise",
        body: "What was used in almost every sale had the same emphasis as what showed up once a month. The eye didn't know where to start.",
      },
      {
        title: "Errors showed up too late",
        body: "Discounts over the limit and incomplete tax data were only caught at invoicing, with the customer already waiting at the till.",
      },
      {
        title: "The spreadsheet was a symptom",
        body: "Buyers exporting everything to Excel wasn't a preference: it was the only way to filter urgent items and total the order before asking for approval.",
      },
    ],
  },
  compare: {
    eyebrow: "Before × after",
    title: "The same tasks, with less effort.",
    intro: "Comparing the old flow with the redesign on the tasks that came up most in rollouts and support tickets.",
    cols: { task: "Task", before: "Old screen", after: "Redesign" },
    rows: [
      {
        task: "Find a part",
        before: "Pick which of 9 fields to use for code, reference or vehicle.",
        after: "One search bar (F2) that takes code, OEM reference or vehicle.",
      },
      {
        task: "Know if you can sell",
        before: "Total stock in the same number as reserved; open another window to check.",
        after: "Free stock up front, reserved next to it and other branches when the row expands.",
      },
      {
        task: "Build the quote",
        before: "Add items without seeing the order; the total only appeared at checkout.",
        after: "Pinned cart on the side, with the total updated on every item.",
      },
      {
        task: "Close the order",
        before: "8 blocks in one window; errors appeared after clicking invoice.",
        after: "3 short steps, pinned summary and issues flagged before invoicing, with the way to fix them.",
      },
      {
        task: "Decide what to buy",
        before: "22 filters, acronyms and a spreadsheet export to find what's urgent.",
        after: "Urgency filter in 1 click, plainly named columns and supplier on the same row.",
      },
      {
        task: "Ask for approval",
        before: "Total it outside the system and message the manager.",
        after: "Total calculated on screen and manager approval requested when it passes the limit.",
      },
    ],
    takeaway:
      "No tax or business rule was removed. The redesign changed the order and weight of information, not what the system does.",
  },
  users: {
    eyebrow: "People",
    title: "Three routines, three people under pressure.",
    intro: "Profiles built from what I saw in rollouts at auto parts distributors and stores.",
    labels: { moment: "Moment", need: "Needs", pain: "Gets stuck on" },
    personas: [
      {
        name: "Counter seller",
        role: "Counter, phone and WhatsApp at once",
        moment: "A customer at the counter, another on the phone asking for the same part for a different car.",
        need: "Find the right part in seconds and know if there's free stock.",
        pain: "Memorizing which field to type in and what each icon means.",
      },
      {
        name: "Cashier",
        role: "Billing and invoicing",
        moment: "A queue at the till, a counter order with a negotiated discount and delivery tomorrow.",
        need: "A simple checking order and the total always in sight.",
        pain: "A technical blocking message on the last click, with no idea what to fix.",
      },
      {
        name: "Buyer",
        role: "Restocking and suppliers",
        moment: "Monday morning, putting together the week's restock for three stores.",
        need: "See what will run out first, adjust quantities and ask for approval.",
        pain: "Acronyms, too many filters and a side spreadsheet to total the order.",
      },
    ],
    note: "Composite profiles, with no personal data from real clients.",
  },
  framing: {
    eyebrow: "Framing",
    title: "What guided every screen.",
    hmw: "How might we make the most common path obvious and fast, without hiding the tax and business rules the system must follow?",
    principlesTitle: "Principles",
    principles: [
      {
        title: "Routine first, exceptions later",
        body: "What shows up in almost every sale stays visible. Plate, weight and invoice notes open only when someone needs them.",
      },
      {
        title: "Warn before, not after",
        body: "Every rule that can block invoicing is checked while the person fills in the form, with a sentence on how to fix it.",
      },
      {
        title: "Names instead of acronyms",
        body: "Columns, buttons and warnings say what they are. Whoever starts at the store tomorrow shouldn't need a glossary.",
      },
    ],
    hypothesesTitle: "Hypotheses and how we validated them",
    hypotheses: [
      {
        hypothesis: "A single search covers most counter lookups.",
        test: "Watch sellers during rollouts and review with support which searches turned into tickets.",
      },
      {
        hypothesis: "Closing in 3 steps with early validation reduces redone invoices.",
        test: "Map every blocking rule with engineering and follow the till in the first days after the release.",
      },
      {
        hypothesis: "Sorting by urgency takes purchasing out of the spreadsheet.",
        test: "Train buyers on the new flow and check whether they still exported to build the order.",
      },
    ],
  },
  architecture: {
    eyebrow: "Architecture",
    title: "Where the three fronts live in the ERP.",
    intro:
      "The ERP has dozens of screens. I worked on the three that connect sales to stock: the counter feeds checkout, and what leaves through checkout feeds purchase suggestions.",
    mapTitle: "Module map",
    map: [
      { module: "Sales", items: ["Counter", "Quotes", "Phone sales"], focus: true },
      { module: "Billing", items: ["Checkout", "Invoice", "Returns"], focus: true },
      { module: "Purchasing", items: ["Suggestions", "Orders", "Suppliers"], focus: true },
      { module: "Stock", items: ["Balances", "Transfers", "Inventory"] },
      { module: "Finance", items: ["Receivables", "Credit", "Cash"] },
    ],
    screenTitle: "Anatomy of the counter",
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
  },
  decisions: {
    eyebrow: "Decisions",
    title: "What we chose and what we left out.",
    intro: "Every decision was discussed with product and engineering. The discarded options had good arguments too.",
    labels: { problem: "Problem", choice: "Choice", discarded: "Discarded", tradeoff: "Cost" },
    items: [
      {
        title: "One search instead of nine fields",
        problem: "Sellers had to know which field to use for code, reference or vehicle.",
        choice: "A single bar that recognizes the kind of term, with extra filters collapsed.",
        discarded: "Rearranging the 9 fields: faster to code, but sellers would keep guessing.",
        tradeoff: "We had to agree with devs on a search that queries code, reference and fitment together.",
      },
      {
        title: "Free stock as the main number",
        problem: "Total and reserved stock appeared together, and sellers promised parts that were already taken.",
        choice: "Show free stock up front, reserved beside it and other branches on click.",
        discarded: "An extra stock window: shorter list, but open and close for every quoted part.",
        tradeoff: "Rows got taller. We made up for it by removing the 11 icons and keeping only [+ Add].",
      },
      {
        title: "3-step checkout with a pinned summary",
        problem: "8 blocks in one window; rare fields weighed as much as the total.",
        choice: "Customer → Payment and shipping → Tax, with the value summary always on the right.",
        discarded: "Six screens, one per topic: little per screen, but slow for a simple counter sale.",
        tradeoff: "One more navigation step for people who knew the old screen by heart.",
      },
      {
        title: "Validate while filling in",
        problem: "Discounts over the limit and incomplete tax data were only caught at invoicing.",
        choice: "Check each rule in the step where it appears and say how to fix it: request approval, fix the record.",
        discarded: "Only improving the final error text: less work, but the queue would still stop at the end.",
        tradeoff: "We mapped every blocking message and discount limit with engineering.",
      },
      {
        title: "Purchasing by urgency, with on-screen approval",
        problem: "22 filters and acronyms hid what would run out; approval happened outside the system.",
        choice: "Critical (< 7 days) and Below minimum shortcuts, plainly named columns and approval by amount.",
        discarded: "Fully automatic purchasing: fewer clicks, but in auto parts the buyer negotiates batches and adjusts quantities.",
        tradeoff: "Stock, monthly sales and supplier data had to come together in one list.",
      },
    ],
  },
  prototype: {
    eyebrow: "Prototype",
    title: "Try the three routines.",
    intro:
      "A React rebuild with fictional parts and prices. Use the Before / After switch to see the problem and the solution on each screen.",
    tryTitle: "What to try",
    tries: [
      "At the counter, search “pastilha” or the vehicle “Strada” and expand a row.",
      "Add items and watch the cart total; then click Close order.",
      "In step 2, give a 12% discount and see the approval warning.",
      "In step 3, fix the tax issue and issue the order.",
      "In Purchasing, filter critical items and raise quantities past R$ 25k.",
      "Switch to Before on any screen to compare.",
    ],
  },
  states: {
    eyebrow: "States",
    title: "What happens when things go off script.",
    intro: "Exception states were where service stalled the most, so they got their own copy and actions.",
    cols: { state: "State", when: "When", response: "Screen response" },
    items: [
      {
        state: "No free stock",
        when: "All stock is reserved or zero at this store.",
        response: "Row is flagged, Add becomes See other branches and equivalents open in the row.",
      },
      {
        state: "Search with no results",
        when: "The term matches no code, reference or vehicle.",
        response: "Suggests searching by OEM reference and shows how the term was interpreted.",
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
        state: "Purchase over R$ 25k",
        when: "The order total exceeds the buyer's authority.",
        response: "The button becomes Send for approval and the order status shows at the top.",
      },
    ],
  },
  delivery: {
    eyebrow: "Delivery",
    title: "From Figma to production, with the devs.",
    intro:
      "In a live ERP, a screen only really improves if it ships the way it was designed. Part of the work was making sure of that.",
    columns: [
      {
        title: "Figma library",
        items: [
          "Dense table with expandable rows",
          "Stock, discount and tax warnings",
          "3-step stepper and pinned summary",
          "Standard buttons and keyboard shortcuts",
        ],
      },
      {
        title: "Acceptance criteria",
        items: [
          "Search takes code, reference and vehicle in one field",
          "Summary shows subtotal, discount, shipping and total on every step",
          "Invoicing blocked with an explanation if tax data is missing",
          "Purchase total recalculates when any quantity changes",
        ],
      },
      {
        title: "QA and rollout",
        items: [
          "Screen review in staging before every release",
          "Test script with exception cases",
          "Visual guides to train clients",
          "On-site follow-up in the first days",
        ],
      },
    ],
    process: [
      { step: "Field", body: "Observation in 15+ rollouts" },
      { step: "Priority", body: "Feedback logged in one script" },
      { step: "Design", body: "Flows and screens with library components" },
      { step: "Delivery", body: "Acceptance criteria, QA and training" },
    ],
  },
  results: {
    eyebrow: "Results",
    title: "What changed in the operation.",
    intro:
      "Usage numbers belong to ALFA Software and its clients and stay under NDA. Below is what I saw up close and what the team started tracking.",
    observedTitle: "Seen during rollouts",
    observed: [
      {
        title: "Training with fewer questions",
        body: "New sellers and cashiers learned the counter and checkout with fewer repeated questions.",
      },
      {
        title: "No surprise blocks at the till",
        body: "Cashiers reported feeling safer: when something blocks, the screen says why and what to do.",
      },
      {
        title: "Fewer side spreadsheets",
        body: "Buyers understood how suggestions were calculated and started building orders in the system.",
      },
      {
        title: "Feedback became a method",
        body: "The feedback logging script I created was adopted by the company for rollouts.",
      },
    ],
    indicatorsTitle: "Indicators tracked",
    indicators: [
      { metric: "Post-rollout question tickets", how: "Volume per screen in support, before and after the release." },
      { metric: "Invoices rejected for input errors", how: "Rejections tied to tax data or discounts." },
      { metric: "Time to build a multi-item quote", how: "Observed at the counter during training." },
      { metric: "Critical items left without restock", how: "High-turnover parts that hit zero." },
    ],
    note: "No internal numbers because of the NDA.",
  },
  learnings: {
    eyebrow: "Learnings",
    title: "What I take from this project.",
    items: [
      "Rollouts are the best research an ERP can get: one afternoon at the counter shows what no ticket describes.",
      "In a dense system, simplifying means choosing what comes first, not removing features.",
      "Writing acceptance criteria with the devs prevented more rework than any polished prototype.",
      "Error messages are interface: saying what to do beats saying what went wrong.",
    ],
    nextTitle: "Next steps",
    next: [
      "Bring the single-search pattern to quotes and phone sales.",
      "Measure task time in moderated tests, on top of on-site observation.",
      "Document the warning patterns for other ERP modules.",
    ],
  },
  back: "All projects",
};

export const ERP_CONTENT: Record<Locale, ErpContent> = { pt, en };
