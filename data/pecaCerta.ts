import type { Locale } from "@/context/LanguageContext";

/**
 * Peça Certa: estudo autoral de app mobile B2B para oficinas mecânicas.
 * Todos os dados, marcas, preços e placas são fictícios.
 * Números de "Como medir" são METAS de teste, não resultados.
 */

export interface PecaCertaContent {
  meta: { label: string; value: string }[];
  transparency: string;
  title: string;
  subtitle: string;
  nav: { id: string; label: string }[];
  tldr: { label: string; text: string }[];
  context: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: { actor: string; action: string; friction?: string }[];
    cost: { value: string; label: string }[];
    costNote: string;
  };
  users: {
    eyebrow: string;
    title: string;
    intro: string;
    personas: { name: string; role: string; quote: string; needs: string[]; pains: string[] }[];
    personaNote: string;
    constraintsTitle: string;
    constraints: { title: string; body: string }[];
  };
  plate: {
    eyebrow: string;
    title: string;
    intro: string;
    criteria: string[];
    verdictLabels: { chosen: string; fallback: string; discarded: string };
    options: { name: string; verdict: "chosen" | "fallback" | "discarded"; scores: string[]; note: string }[];
    risksTitle: string;
    risks: string[];
  };
  architecture: {
    eyebrow: string;
    title: string;
    intro: string;
    inLabel: string;
    outLabel: string;
    tabs: { name: string; purpose: string; screens: { name: string; proto: boolean }[] }[];
    principlesTitle: string;
    principles: string[];
  };
  flow: {
    eyebrow: string;
    title: string;
    intro: string;
    cols: { screen: string; happy: string; branch: string };
    protoLabel: string;
    steps: { screen: string; happy: string; branch?: string; proto: boolean; branchProto?: boolean }[];
  };
  framing: {
    eyebrow: string;
    title: string;
    hmw: string;
    inScope: string[];
    outScope: string[];
    inLabel: string;
    outLabel: string;
    hypothesesTitle: string;
    hypotheses: { hypothesis: string; test: string }[];
  };
  journey: {
    eyebrow: string;
    title: string;
    intro: string;
    before: string[];
    after: string[];
    beforeLabel: string;
    afterLabel: string;
  };
  decisions: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; problem: string; choice: string; discarded: string; tradeoff: string }[];
    labels: { problem: string; choice: string; discarded: string; tradeoff: string };
  };
  prototype: {
    eyebrow: string;
    title: string;
    intro: string;
    uiNote: string;
    scenariosLabel: string;
    whyLabel: string;
    resetLabel: string;
  };
  states: {
    eyebrow: string;
    title: string;
    intro: string;
    compatTitle: string;
    compatIntro: string;
    compatCols: { level: string; signal: string; action: string };
    compat: { level: string; tone: "ok" | "warn" | "unknown" | "no"; signal: string; action: string }[];
    errorsTitle: string;
    errorsCols: { error: string; cause: string; recovery: string };
    errors: { error: string; cause: string; recovery: string }[];
  };
  validation: {
    eyebrow: string;
    title: string;
    intro: string;
    questionsTitle: string;
    questions: string[];
    methodTitle: string;
    method: { label: string; value: string }[];
    tasksTitle: string;
    tasks: string[];
    successTitle: string;
    success: string[];
    pilotTitle: string;
  };
  metrics: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { metric: string; target: string; how: string }[];
    note: string;
  };
  learnings: {
    eyebrow: string;
    title: string;
    items: string[];
    nextTitle: string;
    next: string[];
  };
  footer: { prev: string; next: string; all: string };
}

const pt: PecaCertaContent = {
  title: "Peça Certa",
  subtitle:
    "App para oficinas mecânicas pedirem autopeças à distribuidora pela placa do carro, com compatibilidade, preço e prazo de entrega na mesma tela.",
  meta: [
    { label: "Papel", value: "Product Designer (end-to-end)" },
    { label: "Plataforma", value: "Mobile · iOS e Android" },
    { label: "Tipo", value: "Estudo autoral · 2026" },
    { label: "Entregas", value: "Jornada, fluxos, UI, estados, protótipo" },
  ],
  transparency:
    "Estudo autoral, ainda não testado com usuários. Parte de uma situação que vi de perto nas implantações de ERP em distribuidoras de autopeças (pedidos chegando por telefone e WhatsApp enquanto o vendedor atende o balcão). Marcas, placas, preços e estoques são fictícios. Os números do plano de validação são metas, não resultados.",
  nav: [
    { id: "resumo", label: "Resumo" },
    { id: "contexto", label: "Jornada atual" },
    { id: "usuarios", label: "Quem usa" },
    { id: "problema", label: "Problema" },
    { id: "placa", label: "Por que a placa" },
    { id: "arquitetura", label: "Arquitetura" },
    { id: "fluxo", label: "Fluxo do pedido" },
    { id: "decisoes", label: "Decisões" },
    { id: "prototipo", label: "Protótipo" },
    { id: "estados", label: "Estados e erros" },
    { id: "validacao", label: "Validação" },
    { id: "aprendizados", label: "Aprendizados" },
  ],
  tldr: [
    {
      label: "Problema",
      text: "O mecânico pede peça por áudio e foto no WhatsApp. O vendedor da distribuidora traduz isso para o ERP, confirma ano e motor por mensagem e, mesmo assim, a peça errada chega e o carro fica parado no elevador.",
    },
    {
      label: "Solução",
      text: "Um app onde a busca começa pela placa: o carro é identificado, o catálogo já vem filtrado pelo que serve nele e cada opção mostra preço, estoque e em quantos minutos chega.",
    },
    {
      label: "Meu papel",
      text: "Do enquadramento do problema ao protótipo em código: jornada atual, personas, arquitetura mobile, fluxo completo, UI, estados de erro e plano de validação.",
    },
    {
      label: "Metas (não são resultados)",
      text: "Pedido completo em menos de 2 minutos, menos devoluções por aplicação errada e menos pedidos que precisam virar ligação para o balcão.",
    },
  ],
  context: {
    eyebrow: "Jornada atual",
    title: "Hoje o pedido acontece numa conversa de WhatsApp",
    intro:
      "Uma oficina pequena não tem estoque. Quando o carro entra no elevador, o mecânico descobre a peça que precisa e pede para a distribuidora mais próxima. O caminho costuma ser este:",
    steps: [
      { actor: "Mecânico", action: "Tira foto da peça gasta e manda áudio: \"pastilha do Onix 2019, tem aí?\"", friction: "Informação vaga" },
      { actor: "Vendedor", action: "Ouve o áudio entre um cliente e outro no balcão e procura no ERP pela descrição.", friction: "Fila no balcão" },
      { actor: "Vendedor", action: "Pergunta motor, versão ou chassi, porque existem 3 pastilhas diferentes para o mesmo modelo.", friction: "Vai e volta" },
      { actor: "Mecânico", action: "Responde quando sai debaixo do carro. Recebe preço e confirma com o dono do veículo.", friction: "Espera" },
      { actor: "Distribuidora", action: "Separa e envia por motoboy. Sem previsão clara de chegada.", friction: "Prazo incerto" },
      { actor: "Mecânico", action: "Se a peça não serve, devolve e começa tudo de novo, com o carro ocupando o elevador.", friction: "Retrabalho" },
    ],
    cost: [
      { value: "6", label: "trocas de mensagem num pedido simples" },
      { value: "2", label: "pessoas fazendo a mesma busca" },
      { value: "1", label: "elevador parado esperando a peça" },
    ],
    costNote: "Contagem feita a partir do fluxo acima, não de dados de campo.",
  },
  users: {
    eyebrow: "Quem usa",
    title: "Duas pontas do mesmo pedido",
    intro:
      "O app é do mecânico, mas o pedido termina no balcão da distribuidora. Desenhei pensando nos dois lados.",
    personas: [
      {
        name: "Seu Carlos",
        role: "Dono de oficina pequena · 2 elevadores · usa o celular para tudo",
        quote: "\"Eu não quero catálogo. Quero saber se tem a peça que serve nesse carro e quando chega.\"",
        needs: ["Achar a peça certa sem decorar código", "Saber preço e prazo antes de ligar para o cliente", "Pedir com uma mão, rápido"],
        pains: ["Peça errada = carro parado mais um dia", "Repetir a mesma informação em toda mensagem", "Não saber se o motoboy já saiu"],
      },
      {
        name: "Juliana",
        role: "Vendedora de balcão e televendas na distribuidora",
        quote: "\"Eu atendo o balcão, o telefone e o WhatsApp ao mesmo tempo.\"",
        needs: ["Receber pedidos já completos e com o veículo identificado", "Menos interrupção no balcão", "Ver o histórico da oficina"],
        pains: ["Áudios longos e fotos sem contexto", "Pedido que volta por aplicação errada", "Confirmar a mesma coisa várias vezes"],
      },
    ],
    personaNote: "Personas fictícias, montadas a partir do que vi em distribuidoras. As frases são ilustrativas, não citações de entrevistas.",
    constraintsTitle: "Onde o app é usado",
    constraints: [
      { title: "Mãos sujas e uma mão livre", body: "Alvos grandes, ações principais no alcance do polegar e pouca digitação." },
      { title: "Galpão com sinal fraco", body: "O pedido precisa sobreviver a uma queda de conexão sem se perder." },
      { title: "Luz forte e barulho", body: "Contraste alto e informação que não depende de som." },
      { title: "Carro no elevador", body: "Cada minuto conta. Prazo de entrega é tão importante quanto preço." },
    ],
  },
  framing: {
    eyebrow: "Problema",
    title: "O enquadramento que guiou as decisões",
    hmw: "Como ajudar o mecânico a pedir a peça certa, com preço e prazo claros, sem depender de uma conversa com o balcão?",
    inLabel: "Dentro do escopo",
    outLabel: "Fora do escopo (por enquanto)",
    inScope: [
      "Identificar o veículo pela placa, com alternativa por modelo",
      "Buscar peças já filtradas pelo veículo",
      "Comparar equivalentes por preço, prazo e garantia",
      "Fechar o pedido faturado e acompanhar a entrega",
    ],
    outScope: [
      "Orçamento para o dono do carro",
      "Gestão de ordem de serviço da oficina",
      "Marketplace com várias distribuidoras",
    ],
    hypothesesTitle: "Hipóteses (ainda não testadas)",
    hypotheses: [
      { hypothesis: "Começar pela placa reduz o vai e volta sobre versão e motor.", test: "Teste moderado com 5 mecânicos: pedir 3 peças reais, contando quantas vezes a pessoa precisa confirmar o veículo." },
      { hypothesis: "Mostrar prazo em minutos muda a escolha entre marcas.", test: "Comparar a escolha com e sem o prazo visível no card (teste A/B no protótipo)." },
      { hypothesis: "O mecânico confia mais num \"serve no seu carro\" com a ressalva explícita do que num selo genérico.", test: "Entrevista após a tarefa: o que você conferiria antes de confirmar?" },
    ],
  },
  plate: {
    eyebrow: "Por que a placa",
    title: "A placa é o único dado que o mecânico sempre tem à mão.",
    intro:
      "Comparei quatro pontos de entrada para a busca. A avaliação é deste estudo, feita a partir da jornada atual, e é uma das coisas que o plano de validação precisa confirmar.",
    criteria: ["Identifica a versão exata", "Esforço com uma mão", "Funciona sem saber o nome da peça", "Dependência técnica"],
    verdictLabels: { chosen: "Escolhida", fallback: "Alternativa", discarded: "Descartada" },
    options: [
      {
        name: "Placa (digitada ou pela câmera)",
        verdict: "chosen",
        scores: ["Alta: marca, modelo, ano e motor", "Baixo: 7 caracteres ou uma foto", "Sim", "Base de placas"],
        note: "Entrada principal.",
      },
      {
        name: "Marca, modelo, ano e motor",
        verdict: "fallback",
        scores: ["Alta, se a pessoa souber o motor", "Médio: 4 escolhas", "Sim", "Baixa"],
        note: "Usada quando a placa não é encontrada.",
      },
      {
        name: "Texto livre",
        verdict: "discarded",
        scores: ["Baixa: “pastilha do Onix” tem 3 respostas", "Alto: digitação", "Não", "Busca com sinônimos"],
        note: "Repete o problema do áudio no WhatsApp.",
      },
      {
        name: "Código da peça",
        verdict: "discarded",
        scores: ["Alta", "Médio", "Não: exige saber o código", "Baixa"],
        note: "Serve a quem já sabe o código, não à primeira busca.",
      },
    ],
    risksTitle: "Riscos que a escolha traz, e a resposta de cada um",
    risks: [
      "Placa nova ou importada fora da base: escolha do veículo em 4 passos, mantendo a placa digitada.",
      "Peça que muda no meio do ano-modelo: ressalva de aplicação no card e confirmação antes de pedir.",
      "Câmera em luz ruim ou placa suja: digitar continua sempre disponível.",
    ],
  },
  architecture: {
    eyebrow: "Arquitetura mobile",
    title: "Três abas, uma tarefa principal.",
    intro:
      "A barra inferior segue o que o mecânico faz, na ordem de frequência: pedir peça, acompanhar o pedido e cuidar da conta da oficina com a distribuidora.",
    inLabel: "No protótipo",
    outLabel: "Desenhado, fora do protótipo",
    tabs: [
      {
        name: "Buscar",
        purpose: "Pedir a peça certa para um carro.",
        screens: [
          { name: "Início com campo de placa", proto: true },
          { name: "Veículo identificado e sistemas", proto: true },
          { name: "Opções que servem no carro", proto: true },
          { name: "Carrinho e confirmação", proto: true },
        ],
      },
      {
        name: "Pedidos",
        purpose: "Saber onde está a peça e resolver o que deu errado.",
        screens: [
          { name: "Acompanhamento da entrega", proto: true },
          { name: "Histórico por placa", proto: false },
          { name: "Devolução e recompra", proto: false },
        ],
      },
      {
        name: "Oficina",
        purpose: "Conta da oficina com a distribuidora.",
        screens: [
          { name: "Limite de crédito e faturas", proto: false },
          { name: "Usuários da oficina", proto: false },
          { name: "Filial e vendedor responsável", proto: false },
        ],
      },
    ],
    principlesTitle: "Regras da arquitetura",
    principles: [
      "A ação principal de cada tela fica no alcance do polegar.",
      "O veículo identificado acompanha o pedido até a confirmação, para não pedir peça para o carro errado.",
      "Voltar nunca apaga o carrinho.",
    ],
  },
  flow: {
    eyebrow: "Fluxo do pedido",
    title: "Do carro no elevador à peça na bancada.",
    intro: "O fluxo completo, com o caminho principal e o desvio de cada etapa. A etiqueta mostra o que dá para experimentar no protótipo.",
    cols: { screen: "Etapa", happy: "Caminho principal", branch: "Quando algo dá errado" },
    protoLabel: "No protótipo",
    steps: [
      {
        screen: "Início",
        happy: "Digita ou fotografa a placa.",
        branch: "Placa não encontrada: escolhe marca, modelo, ano e motor.",
        proto: true,
        branchProto: true,
      },
      { screen: "Veículo", happy: "Confere o carro identificado e escolhe o sistema (freios, suspensão…).", branch: "Não é este carro: corrige pela escolha manual.", proto: true },
      {
        screen: "Opções",
        happy: "Compara até 3 peças que servem, ordenadas por prazo de chegada.",
        branch: "Sem estoque na filial: outra filial com prazo novo ou equivalente disponível.",
        proto: true,
        branchProto: true,
      },
      {
        screen: "Ressalva",
        happy: "Confirma o ponto de aplicação quando a peça muda no meio do ano-modelo.",
        branch: "Não confere: escolhe outra opção ou chama o balcão com o pedido anexado.",
        proto: true,
      },
      { screen: "Carrinho", happy: "Revisa preço, prazo e limite de crédito disponível.", branch: "Acima do limite: paga a diferença via Pix.", proto: true },
      {
        screen: "Confirmação",
        happy: "Envia o pedido e vê o prazo de chegada.",
        branch: "Sem conexão: o pedido fica na fila e sai quando o sinal volta.",
        proto: true,
        branchProto: true,
      },
      { screen: "Acompanhamento", happy: "Vê separação, saída e chegada da peça.", branch: "Atraso: prazo novo e contato do vendedor.", proto: true },
      { screen: "Pós-entrega", happy: "O pedido fica no histórico da placa.", branch: "Não serviu: devolução pela placa, com motivo.", proto: false },
    ],
  },
  journey: {
    eyebrow: "Nova jornada",
    title: "De 6 trocas de mensagem para 4 toques",
    intro: "A jornada nova tira a tradução do balcão do caminho crítico. O vendedor só entra quando há uma exceção.",
    beforeLabel: "Hoje",
    afterLabel: "Com o Peça Certa",
    before: [
      "Foto + áudio no WhatsApp",
      "Vendedor procura no ERP",
      "Pergunta motor e versão",
      "Espera resposta",
      "Passa preço",
      "Confirma e envia sem prazo",
    ],
    after: [
      "Digita ou escaneia a placa",
      "Escolhe o sistema (ex.: freios)",
      "Compara opções que servem no carro",
      "Confirma pedido com prazo de chegada",
    ],
  },
  decisions: {
    eyebrow: "Decisões de design",
    title: "O que escolhi e o que deixei de lado",
    intro: "Cada decisão veio com alternativas consideradas e o custo de escolher. É o tipo de conversa que levo para produto e engenharia.",
    labels: { problem: "Problema", choice: "Escolha", discarded: "Descartado", tradeoff: "Custo da escolha" },
    items: [
      {
        title: "A busca começa pela placa",
        problem: "Nome de peça varia de oficina para oficina, e o mesmo modelo tem versões com peças diferentes.",
        choice: "Primeira tela pede a placa (digitada ou pela câmera). O app identifica marca, modelo, ano e motor e o catálogo já abre filtrado.",
        discarded: "Busca por texto livre como entrada principal (repete o problema do áudio) e catálogo por categoria sem veículo (lista grande demais).",
        tradeoff: "Depende de uma base de placas. Se a placa não é encontrada, o fallback é escolher marca, modelo, ano e motor em 4 passos.",
      },
      {
        title: "Compatibilidade com ressalva visível",
        problem: "Um selo \"compatível\" genérico não ajuda quando a peça muda no meio do ano-modelo.",
        choice: "Cada peça mostra \"Serve no seu Onix 1.0 2019\" e, quando existe, a ressalva em destaque: \"confira: chassi a partir de ...\".",
        discarded: "Esconder a ressalva no detalhe da peça. Pareceria mais limpo, mas transfere o erro para a entrega.",
        tradeoff: "O card fica um pouco mais alto. Aceitei, porque é exatamente o ponto em que a devolução nasce.",
      },
      {
        title: "Prazo de chegada ao lado do preço",
        problem: "Com o carro no elevador, chegar em 40 minutos pode valer mais do que economizar alguns reais.",
        choice: "Card mostra preço, estoque na filial e \"chega em ~40 min\" no mesmo peso visual. A ordenação padrão é por prazo.",
        discarded: "Ordenar por menor preço, que é o padrão de e-commerce, mas não o critério de quem está com o carro aberto.",
        tradeoff: "Exige que a distribuidora calcule o prazo por filial e rota. Para o MVP, uma estimativa por faixa de distância.",
      },
      {
        title: "Equivalentes lado a lado",
        problem: "O mecânico escolhe a marca conforme o cliente: original para um, linha econômica para outro.",
        choice: "Até 3 opções na mesma tela (original, intermediária, econômica), com preço, garantia e prazo comparáveis.",
        discarded: "Uma página por marca, que obriga a abrir, voltar e lembrar valores.",
        tradeoff: "Limita a lista visível a 3. As demais ficam em \"ver mais marcas\".",
      },
      {
        title: "Pedido preso à placa do carro",
        problem: "Na hora de devolver ou repetir uma compra, ninguém lembra para qual carro foi a peça.",
        choice: "Todo pedido guarda a placa. A tela inicial mostra os carros que estão na oficina e o histórico de cada um.",
        discarded: "Histórico só por data, como uma lista de pedidos comum.",
        tradeoff: "Mais um dado no pedido. Em troca, a devolução e a recompra ficam a 2 toques.",
      },
    ],
  },
  prototype: {
    eyebrow: "Protótipo",
    title: "Teste o fluxo principal",
    intro:
      "Protótipo navegável em código. Siga o pedido de uma pastilha de freio ou troque o cenário para ver como o app se comporta quando algo dá errado.",
    uiNote: "A interface do app está em português porque o produto é pensado para o mercado brasileiro.",
    scenariosLabel: "Cenário",
    whyLabel: "Por que esta tela é assim",
    resetLabel: "Recomeçar",
  },
  states: {
    eyebrow: "Estados e exceções",
    title: "O que acontece quando algo sai do caminho feliz",
    intro: "Em B2B a exceção é rotina. Defini cada estado com a resposta do app, que vira critério de aceite para o time.",
    compatTitle: "Estados de compatibilidade",
    compatIntro: "Compatibilidade não é sim ou não. Defini quatro níveis, cada um com um sinal e uma ação.",
    compatCols: { level: "Nível", signal: "Sinal no card", action: "O que o app faz" },
    compat: [
      { level: "Serve no seu carro", tone: "ok", signal: "Selo verde com o veículo.", action: "Adiciona direto ao carrinho." },
      { level: "Serve com ressalva", tone: "warn", signal: "Selo laranja com o que conferir.", action: "O pedido só segue depois de o mecânico confirmar a ressalva." },
      { level: "Aplicação não confirmada", tone: "unknown", signal: "Selo cinza.", action: "Permite pedir, mas sugere falar com o balcão, com o pedido anexado." },
      { level: "Não serve", tone: "no", signal: "Não aparece na lista filtrada.", action: "Se chegar pelo histórico, aviso vermelho e a opção que serve." },
    ],
    errorsTitle: "Erros e recuperação",
    errorsCols: { error: "Erro", cause: "Quando acontece", recovery: "Como o app recupera" },
    errors: [
      { error: "Placa não encontrada", cause: "Carro importado, placa nova ou erro de digitação.", recovery: "Mantém a placa digitada, sugere conferir e oferece escolher o veículo por marca, modelo, ano e motor." },
      { error: "Foto da placa ilegível", cause: "Luz forte, placa suja ou ângulo ruim.", recovery: "Abre o teclado com o que foi lido preenchido, para corrigir só o que faltou." },
      { error: "Sem estoque na filial", cause: "A peça existe, mas não na filial mais próxima.", recovery: "Mostra outra filial com o prazo novo e um equivalente disponível agora. Nunca um beco sem saída." },
      { error: "Limite de crédito", cause: "O pedido passa do limite faturado da oficina.", recovery: "Mostra quanto falta, oferece pagar a diferença via Pix e avisa o vendedor responsável." },
      { error: "Sem conexão", cause: "O sinal cai no galpão.", recovery: "O carrinho fica salvo no aparelho e o pedido entra numa fila enviada quando a conexão volta, com aviso claro." },
      { error: "Item cancelado na separação", cause: "A peça acabou entre o pedido e a separação.", recovery: "Avisa na hora, propõe o equivalente com prazo e ajusta o valor do pedido." },
      { error: "Atraso na entrega", cause: "Rota ou separação demoraram mais que o previsto.", recovery: "Atualiza o prazo no acompanhamento e mostra o contato do vendedor." },
      { error: "Peça não serviu", cause: "Aplicação diferente do esperado no carro.", recovery: "Devolução a partir do histórico da placa, com motivo, e sugestão da peça que serve." },
    ],
  },
  validation: {
    eyebrow: "Plano de validação",
    title: "Como eu testaria antes de construir.",
    intro: "Este estudo ainda não foi testado com usuários. Abaixo está o plano: o que perguntar, com quem, quais tarefas e o que conta como sucesso.",
    questionsTitle: "Perguntas que o teste precisa responder",
    questions: [
      "O mecânico confia na identificação pela placa sem confirmar o carro por mensagem?",
      "O prazo ao lado do preço muda a escolha da marca?",
      "A ressalva de aplicação é lida antes de confirmar o pedido?",
      "A escolha manual do veículo é rápida o bastante quando a placa falha?",
    ],
    methodTitle: "Método planejado",
    method: [
      { label: "Formato", value: "Teste moderado com o protótipo, na própria oficina" },
      { label: "Participantes", value: "5 mecânicos e 2 vendedores de balcão" },
      { label: "Duração", value: "Cerca de 30 min por sessão" },
      { label: "Registro", value: "Tempo por tarefa, erros, pedidos de ajuda e entrevista curta no fim" },
    ],
    tasksTitle: "Tarefas",
    tasks: [
      "Pedir a pastilha de freio de um carro pela placa.",
      "Pedir uma peça para um carro cuja placa não é encontrada.",
      "Escolher entre três marcas com prazos diferentes.",
      "Confirmar uma peça com ressalva de aplicação.",
      "Fechar um pedido com o sinal caindo.",
    ],
    successTitle: "O que conta como sucesso em cada tarefa",
    success: [
      "Conclui sem pedir ajuda.",
      "Não pede peça para o veículo errado.",
      "Explica a ressalva com as próprias palavras.",
    ],
    pilotTitle: "Metas para um piloto com poucas oficinas",
  },
  metrics: {
    eyebrow: "Como medir",
    title: "Metas para saber se funcionou",
    intro: "São metas de teste para um piloto com poucas oficinas, não resultados.",
    note: "Linha de base viria dos pedidos via WhatsApp no mês anterior ao piloto.",
    items: [
      { metric: "Tempo até o pedido", target: "< 2 min", how: "Da abertura do app até a confirmação, medido no piloto." },
      { metric: "Devolução por aplicação errada", target: "−50%", how: "Devoluções com motivo \"não serve\" comparadas à linha de base." },
      { metric: "Pedidos que viram ligação", target: "< 15%", how: "Pedidos do app em que o balcão precisou ligar para a oficina." },
      { metric: "Adoção", target: "60% dos pedidos", how: "Parte dos pedidos das oficinas do piloto feita pelo app depois de 8 semanas." },
    ],
  },
  learnings: {
    eyebrow: "Aprendizados",
    title: "O que este estudo reforçou",
    items: [
      "No B2B mobile, a tela mais importante é a que evita o erro caro, não a mais bonita. Aqui é o card com a compatibilidade.",
      "A vivência de balcão no ERP me deu as perguntas certas: o problema real não era achar a peça, era confirmar que ela serve.",
      "Desenhar os estados de exceção junto com o fluxo feliz já entrega metade dos critérios de aceite para engenharia.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Testar o fluxo com 5 mecânicos e 2 vendedores de balcão",
      "Desenhar a visão do balcão: fila de pedidos do app dentro do ERP",
      "Validar com engenharia a origem dos dados de placa e de prazo",
    ],
  },
  footer: { prev: "Anterior", next: "Próximo case", all: "Todos os projetos" },
};

const en: PecaCertaContent = {
  title: "Peça Certa",
  subtitle:
    "An app for repair shops to order auto parts from their distributor by license plate, with fitment, price and delivery time on the same screen.",
  meta: [
    { label: "Role", value: "Product Designer (end-to-end)" },
    { label: "Platform", value: "Mobile · iOS & Android" },
    { label: "Type", value: "Independent study · 2026" },
    { label: "Deliverables", value: "Journey, flows, UI, states, prototype" },
  ],
  transparency:
    "Independent study, not yet tested with users. It starts from a situation I saw first-hand during ERP rollouts at auto parts distributors (orders arriving by phone and WhatsApp while the rep serves the counter). Brands, plates, prices and stock are fictional. Numbers in the validation plan are targets, not results.",
  nav: [
    { id: "resumo", label: "Summary" },
    { id: "contexto", label: "Current journey" },
    { id: "usuarios", label: "Users" },
    { id: "problema", label: "Problem" },
    { id: "placa", label: "Why the plate" },
    { id: "arquitetura", label: "Architecture" },
    { id: "fluxo", label: "Order flow" },
    { id: "decisoes", label: "Decisions" },
    { id: "prototipo", label: "Prototype" },
    { id: "estados", label: "States & errors" },
    { id: "validacao", label: "Validation" },
    { id: "aprendizados", label: "Learnings" },
  ],
  tldr: [
    {
      label: "Problem",
      text: "Mechanics order parts with voice notes and photos on WhatsApp. The distributor's rep translates that into the ERP, confirms year and engine by message, and still the wrong part arrives while the car sits on the lift.",
    },
    {
      label: "Solution",
      text: "An app where search starts from the license plate: the car is identified, the catalog is already filtered to what fits, and each option shows price, stock and how many minutes until it arrives.",
    },
    {
      label: "My role",
      text: "From problem framing to coded prototype: current journey, personas, mobile architecture, full flow, UI, error states and a validation plan.",
    },
    {
      label: "Targets (not results)",
      text: "A full order in under 2 minutes, fewer returns caused by wrong fitment and fewer orders that turn into a phone call to the counter.",
    },
  ],
  context: {
    eyebrow: "Current journey",
    title: "Today, an order is a WhatsApp conversation",
    intro:
      "A small repair shop keeps no stock. When a car goes up on the lift, the mechanic finds the part needed and orders it from the nearest distributor. The path usually looks like this:",
    steps: [
      { actor: "Mechanic", action: "Takes a photo of the worn part and sends a voice note: \"brake pads for a 2019 Onix, got any?\"", friction: "Vague info" },
      { actor: "Rep", action: "Listens between counter customers and searches the ERP by description.", friction: "Counter queue" },
      { actor: "Rep", action: "Asks for engine, trim or chassis, because the same model has 3 different pads.", friction: "Back and forth" },
      { actor: "Mechanic", action: "Replies once out from under the car. Gets a price and checks with the car owner.", friction: "Waiting" },
      { actor: "Distributor", action: "Picks and ships by motorbike courier. No clear arrival time.", friction: "Unclear ETA" },
      { actor: "Mechanic", action: "If the part doesn't fit, returns it and starts over, with the car still on the lift.", friction: "Rework" },
    ],
    cost: [
      { value: "6", label: "message exchanges in a simple order" },
      { value: "2", label: "people doing the same search" },
      { value: "1", label: "lift blocked waiting for the part" },
    ],
    costNote: "Counted from the flow above, not from field data.",
  },
  users: {
    eyebrow: "Users",
    title: "Two ends of the same order",
    intro: "The app belongs to the mechanic, but the order ends at the distributor's counter. I designed for both sides.",
    personas: [
      {
        name: "Carlos",
        role: "Owns a small shop · 2 lifts · runs everything from his phone",
        quote: "\"I don't want a catalog. I want to know if you have the part that fits this car and when it gets here.\"",
        needs: ["Find the right part without memorizing codes", "Know price and ETA before calling the customer", "Order quickly, one-handed"],
        pains: ["Wrong part = car stuck one more day", "Repeating the same info in every message", "Not knowing if the courier has left"],
      },
      {
        name: "Juliana",
        role: "Counter and phone sales rep at the distributor",
        quote: "\"I handle the counter, the phone and WhatsApp at the same time.\"",
        needs: ["Receive complete orders with the vehicle already identified", "Fewer interruptions at the counter", "See the shop's history"],
        pains: ["Long voice notes and photos with no context", "Orders coming back for wrong fitment", "Confirming the same thing several times"],
      },
    ],
    personaNote: "Fictional personas, built from what I saw at distributors. The quotes are illustrative, not from interviews.",
    constraintsTitle: "Where the app is used",
    constraints: [
      { title: "Dirty hands, one free hand", body: "Large targets, primary actions within thumb reach and little typing." },
      { title: "Weak signal in the garage", body: "An order must survive a dropped connection without getting lost." },
      { title: "Bright light and noise", body: "High contrast and information that doesn't rely on sound." },
      { title: "Car on the lift", body: "Every minute counts. Delivery time matters as much as price." },
    ],
  },
  framing: {
    eyebrow: "Problem",
    title: "The framing behind every decision",
    hmw: "How might we help mechanics order the right part, with clear price and delivery time, without depending on a conversation with the counter?",
    inLabel: "In scope",
    outLabel: "Out of scope (for now)",
    inScope: [
      "Identify the vehicle by plate, with a model-based fallback",
      "Search parts already filtered by vehicle",
      "Compare equivalents by price, delivery time and warranty",
      "Place an invoiced order and track delivery",
    ],
    outScope: ["Quotes for the car owner", "Shop work-order management", "Marketplace with several distributors"],
    hypothesesTitle: "Hypotheses (not tested yet)",
    hypotheses: [
      { hypothesis: "Starting from the plate cuts the back and forth about trim and engine.", test: "Moderated test with 5 mechanics ordering 3 real parts, counting how often they need to confirm the vehicle." },
      { hypothesis: "Showing delivery time in minutes changes the brand choice.", test: "Compare choices with and without ETA on the card (A/B in the prototype)." },
      { hypothesis: "Mechanics trust \"fits your car\" with an explicit caveat more than a generic badge.", test: "Post-task interview: what would you check before confirming?" },
    ],
  },
  plate: {
    eyebrow: "Why the plate",
    title: "The plate is the one piece of data the mechanic always has.",
    intro:
      "I compared four entry points for search. The assessment belongs to this study, based on the current journey, and is one of the things the validation plan must confirm.",
    criteria: ["Identifies the exact trim", "One-handed effort", "Works without knowing the part name", "Technical dependency"],
    verdictLabels: { chosen: "Chosen", fallback: "Fallback", discarded: "Discarded" },
    options: [
      {
        name: "Plate (typed or camera)",
        verdict: "chosen",
        scores: ["High: make, model, year and engine", "Low: 7 characters or a photo", "Yes", "Plate database"],
        note: "Main entry.",
      },
      {
        name: "Make, model, year and engine",
        verdict: "fallback",
        scores: ["High, if the engine is known", "Medium: 4 choices", "Yes", "Low"],
        note: "Used when the plate isn't found.",
      },
      {
        name: "Free text",
        verdict: "discarded",
        scores: ["Low: “Onix brake pads” has 3 answers", "High: typing", "No", "Search with synonyms"],
        note: "Repeats the WhatsApp voice-note problem.",
      },
      {
        name: "Part code",
        verdict: "discarded",
        scores: ["High", "Medium", "No: requires the code", "Low"],
        note: "Serves people who already know the code, not a first search.",
      },
    ],
    risksTitle: "Risks this choice brings, and the answer to each",
    risks: [
      "New or imported plate outside the database: pick the vehicle in 4 steps, keeping the typed plate.",
      "Part that changes mid model-year: fitment caveat on the card and confirmation before ordering.",
      "Camera in poor light or a dirty plate: typing is always available.",
    ],
  },
  architecture: {
    eyebrow: "Mobile architecture",
    title: "Three tabs, one main task.",
    intro:
      "The bottom bar follows what mechanics do, by frequency: order a part, track the order and handle the shop's account with the distributor.",
    inLabel: "In the prototype",
    outLabel: "Designed, not in the prototype",
    tabs: [
      {
        name: "Search",
        purpose: "Order the right part for a car.",
        screens: [
          { name: "Home with plate field", proto: true },
          { name: "Identified vehicle and systems", proto: true },
          { name: "Options that fit the car", proto: true },
          { name: "Cart and confirmation", proto: true },
        ],
      },
      {
        name: "Orders",
        purpose: "Know where the part is and fix what went wrong.",
        screens: [
          { name: "Delivery tracking", proto: true },
          { name: "History by plate", proto: false },
          { name: "Returns and reorders", proto: false },
        ],
      },
      {
        name: "Shop",
        purpose: "The shop's account with the distributor.",
        screens: [
          { name: "Credit limit and invoices", proto: false },
          { name: "Shop users", proto: false },
          { name: "Branch and account rep", proto: false },
        ],
      },
    ],
    principlesTitle: "Architecture rules",
    principles: [
      "Each screen's main action sits within thumb reach.",
      "The identified vehicle stays with the order until confirmation, so nobody orders for the wrong car.",
      "Going back never clears the cart.",
    ],
  },
  flow: {
    eyebrow: "Order flow",
    title: "From the car on the lift to the part on the bench.",
    intro: "The full flow, with the main path and the detour at each step. The label shows what you can try in the prototype.",
    cols: { screen: "Step", happy: "Main path", branch: "When something goes wrong" },
    protoLabel: "In prototype",
    steps: [
      {
        screen: "Home",
        happy: "Type or photograph the plate.",
        branch: "Plate not found: pick make, model, year and engine.",
        proto: true,
        branchProto: true,
      },
      { screen: "Vehicle", happy: "Check the identified car and pick the system (brakes, suspension…).", branch: "Wrong car: fix it with manual selection.", proto: true },
      {
        screen: "Options",
        happy: "Compare up to 3 parts that fit, sorted by arrival time.",
        branch: "Out of stock at branch: another branch with a new ETA or an available equivalent.",
        proto: true,
        branchProto: true,
      },
      {
        screen: "Caveat",
        happy: "Confirm the fitment point when the part changes mid model-year.",
        branch: "Doesn't match: pick another option or call the counter with the order attached.",
        proto: true,
      },
      { screen: "Cart", happy: "Review price, ETA and available credit.", branch: "Over the limit: pay the difference via Pix.", proto: true },
      {
        screen: "Confirmation",
        happy: "Send the order and see the arrival time.",
        branch: "Offline: the order is queued and sent when the signal returns.",
        proto: true,
        branchProto: true,
      },
      { screen: "Tracking", happy: "See picking, dispatch and arrival.", branch: "Delay: new ETA and the rep's contact.", proto: true },
      { screen: "After delivery", happy: "The order stays in the plate's history.", branch: "Didn't fit: return from the plate history, with a reason.", proto: false },
    ],
  },
  journey: {
    eyebrow: "New journey",
    title: "From 6 message exchanges to 4 taps",
    intro: "The new journey takes the counter's translation off the critical path. The rep only steps in on exceptions.",
    beforeLabel: "Today",
    afterLabel: "With Peça Certa",
    before: ["Photo + voice note on WhatsApp", "Rep searches the ERP", "Asks engine and trim", "Waits for a reply", "Sends price", "Confirms and ships with no ETA"],
    after: ["Type or scan the plate", "Pick the system (e.g. brakes)", "Compare options that fit the car", "Confirm order with arrival time"],
  },
  decisions: {
    eyebrow: "Design decisions",
    title: "What I chose and what I left out",
    intro: "Each decision came with the alternatives considered and the cost of choosing. It's the kind of conversation I bring to product and engineering.",
    labels: { problem: "Problem", choice: "Choice", discarded: "Discarded", tradeoff: "Trade-off" },
    items: [
      {
        title: "Search starts from the plate",
        problem: "Part names vary between shops, and the same model has trims with different parts.",
        choice: "The first screen asks for the plate (typed or via camera). The app identifies make, model, year and engine, and the catalog opens pre-filtered.",
        discarded: "Free-text search as the main entry (repeats the voice-note problem) and a category catalog with no vehicle (list too long).",
        tradeoff: "Depends on a plate database. If the plate isn't found, the fallback is picking make, model, year and engine in 4 steps.",
      },
      {
        title: "Fitment with a visible caveat",
        problem: "A generic \"compatible\" badge doesn't help when the part changes mid model-year.",
        choice: "Each part shows \"Fits your 2019 Onix 1.0\" and, when there is one, a highlighted caveat: \"check: chassis from ...\".",
        discarded: "Hiding the caveat in the part detail. It would look cleaner but pushes the error to delivery.",
        tradeoff: "The card gets a bit taller. I accepted it because that's exactly where returns start.",
      },
      {
        title: "Arrival time next to price",
        problem: "With the car on the lift, arriving in 40 minutes can be worth more than saving a few reais.",
        choice: "Cards show price, branch stock and \"arrives in ~40 min\" with the same visual weight. Default sort is by arrival time.",
        discarded: "Sorting by lowest price, the e-commerce default, but not the criterion of someone with the car open.",
        tradeoff: "Requires the distributor to compute ETA by branch and route. For the MVP, an estimate by distance band.",
      },
      {
        title: "Equivalents side by side",
        problem: "Mechanics pick the brand per customer: original for one, budget line for another.",
        choice: "Up to 3 options on the same screen (original, mid, budget), with comparable price, warranty and ETA.",
        discarded: "One page per brand, forcing users to open, go back and remember values.",
        tradeoff: "Limits the visible list to 3. Others live under \"more brands\".",
      },
      {
        title: "Orders tied to the license plate",
        problem: "When returning or reordering, nobody remembers which car the part was for.",
        choice: "Every order stores the plate. Home shows the cars currently in the shop and each one's history.",
        discarded: "Date-only history, like a regular order list.",
        tradeoff: "One more field per order. In return, returns and reorders are 2 taps away.",
      },
    ],
  },
  prototype: {
    eyebrow: "Prototype",
    title: "Try the main flow",
    intro: "A coded, navigable prototype. Follow a brake pad order or switch the scenario to see how the app behaves when something goes wrong.",
    uiNote: "The app UI is in Portuguese because the product targets the Brazilian market.",
    scenariosLabel: "Scenario",
    whyLabel: "Why this screen looks like this",
    resetLabel: "Restart",
  },
  states: {
    eyebrow: "States & exceptions",
    title: "What happens off the happy path",
    intro: "In B2B, exceptions are routine. I defined each state with the app's response, which becomes acceptance criteria for the team.",
    compatTitle: "Fitment states",
    compatIntro: "Fitment isn't yes or no. I defined four levels, each with a signal and an action.",
    compatCols: { level: "Level", signal: "Signal on the card", action: "What the app does" },
    compat: [
      { level: "Fits your car", tone: "ok", signal: "Green badge with the vehicle.", action: "Adds straight to the cart." },
      { level: "Fits with a caveat", tone: "warn", signal: "Orange badge with what to check.", action: "The order only proceeds after the mechanic confirms the caveat." },
      { level: "Fitment not confirmed", tone: "unknown", signal: "Grey badge.", action: "Allows ordering, but suggests talking to the counter with the order attached." },
      { level: "Doesn't fit", tone: "no", signal: "Not shown in the filtered list.", action: "If it comes from history, a red warning and the option that fits." },
    ],
    errorsTitle: "Errors and recovery",
    errorsCols: { error: "Error", cause: "When it happens", recovery: "How the app recovers" },
    errors: [
      { error: "Plate not found", cause: "Imported car, new plate or typo.", recovery: "Keeps the typed plate, suggests checking it and offers picking the vehicle by make, model, year and engine." },
      { error: "Unreadable plate photo", cause: "Bright light, dirty plate or bad angle.", recovery: "Opens the keyboard prefilled with what was read, so only the missing part needs fixing." },
      { error: "Out of stock at branch", cause: "The part exists, but not at the nearest branch.", recovery: "Shows another branch with the new ETA and an equivalent available now. Never a dead end." },
      { error: "Credit limit", cause: "The order exceeds the shop's invoiced limit.", recovery: "Shows the gap, offers paying the difference via Pix and notifies the account rep." },
      { error: "Offline", cause: "Signal drops in the garage.", recovery: "The cart is saved on the device and the order is queued and sent when the connection returns, with a clear notice." },
      { error: "Item cancelled at picking", cause: "The part ran out between ordering and picking.", recovery: "Notifies right away, offers the equivalent with its ETA and adjusts the order total." },
      { error: "Delivery delay", cause: "Route or picking took longer than expected.", recovery: "Updates the ETA in tracking and shows the rep's contact." },
      { error: "Part didn't fit", cause: "Fitment different from expected on the car.", recovery: "Return from the plate's history, with a reason, and a suggestion of the part that fits." },
    ],
  },
  validation: {
    eyebrow: "Validation plan",
    title: "How I'd test before building.",
    intro: "This study hasn't been tested with users yet. Below is the plan: what to ask, with whom, which tasks and what counts as success.",
    questionsTitle: "Questions the test must answer",
    questions: [
      "Do mechanics trust plate identification without confirming the car by message?",
      "Does showing ETA next to price change the brand choice?",
      "Is the fitment caveat read before confirming the order?",
      "Is manual vehicle selection fast enough when the plate fails?",
    ],
    methodTitle: "Planned method",
    method: [
      { label: "Format", value: "Moderated test with the prototype, at the shop" },
      { label: "Participants", value: "5 mechanics and 2 counter reps" },
      { label: "Length", value: "About 30 min per session" },
      { label: "Recording", value: "Time per task, errors, requests for help and a short interview at the end" },
    ],
    tasksTitle: "Tasks",
    tasks: [
      "Order brake pads for a car by plate.",
      "Order a part for a car whose plate isn't found.",
      "Choose between three brands with different ETAs.",
      "Confirm a part with a fitment caveat.",
      "Close an order while the signal drops.",
    ],
    successTitle: "What counts as success on each task",
    success: [
      "Finishes without asking for help.",
      "Doesn't order for the wrong vehicle.",
      "Explains the caveat in their own words.",
    ],
    pilotTitle: "Targets for a small pilot",
  },
  metrics: {
    eyebrow: "How to measure",
    title: "Targets to know if it worked",
    intro: "These are test targets for a small pilot with a few shops, not results.",
    note: "Baseline would come from WhatsApp orders in the month before the pilot.",
    items: [
      { metric: "Time to order", target: "< 2 min", how: "From opening the app to confirmation, measured in the pilot." },
      { metric: "Returns for wrong fitment", target: "−50%", how: "Returns tagged \"doesn't fit\" against the baseline." },
      { metric: "Orders that become a call", target: "< 15%", how: "App orders where the counter had to call the shop." },
      { metric: "Adoption", target: "60% of orders", how: "Share of pilot shops' orders placed in the app after 8 weeks." },
    ],
  },
  learnings: {
    eyebrow: "Learnings",
    title: "What this study reinforced",
    items: [
      "In B2B mobile, the most important screen is the one that prevents the expensive mistake, not the prettiest one. Here, it's the fitment card.",
      "My counter experience with the ERP gave me the right questions: the real problem wasn't finding the part, it was confirming it fits.",
      "Designing exception states alongside the happy path already hands engineering half of the acceptance criteria.",
    ],
    nextTitle: "Next steps",
    next: [
      "Test the flow with 5 mechanics and 2 counter reps",
      "Design the counter view: a queue of app orders inside the ERP",
      "Validate with engineering where plate and ETA data come from",
    ],
  },
  footer: { prev: "Previous", next: "Next case", all: "All projects" },
};

export const PECA_CERTA_CONTENT: Record<Locale, PecaCertaContent> = { pt, en };
