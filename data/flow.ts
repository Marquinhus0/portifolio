import type { Locale } from "@/context/LanguageContext";

/**
 * Flow CRM: estudo autoral de CRM para vendas B2B consultivas.
 * Empresas, contatos e valores do protótipo são fictícios.
 * Os números em "Como medir" são METAS de teste, não resultados.
 */

export interface FlowContent {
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
    journeyTitle: string;
    journey: { step: string; cost?: string }[];
    journeyNote: string;
    insights: { title: string; body: string }[];
  };
  benchmark: {
    eyebrow: string;
    title: string;
    intro: string;
    cols: { product: string; strong: string; breaks: string };
    rows: { product: string; strong: string; breaks: string }[];
    takeaway: string;
  };
  users: {
    eyebrow: string;
    title: string;
    intro: string;
    labels: { moment: string; need: string; pain: string };
    personas: { name: string; role: string; moment: string; need: string; pain: string }[];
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
    map: { area: string; question: string; items: string[] }[];
    stagesTitle: string;
    stages: { name: string; exit: string }[];
    cardTitle: string;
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
  metrics: {
    eyebrow: string;
    title: string;
    intro: string;
    targetLabel: string;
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
  back: string;
}

const pt: FlowContent = {
  kicker: "Web · CRM B2B",
  title: "Flow CRM",
  subtitle:
    "Um CRM para vendas B2B que começa o dia dizendo para quem ligar, avisa quando uma negociação esfriou e pergunta em um clique por que a venda foi perdida.",
  meta: [
    { label: "Papel", value: "Product Designer (end-to-end)" },
    { label: "Plataforma", value: "Web · desktop e notebook" },
    { label: "Tipo", value: "Estudo autoral · 2024" },
    { label: "Entregas", value: "Benchmark, funil, fluxos, UI, protótipo em React" },
  ],
  badge: "Estudo autoral · Dados fictícios",
  transparency:
    "Estudo autoral. Empresas, contatos e valores do protótipo são fictícios. Os números em \"Como medir\" são metas para um teste com equipes comerciais, não resultados.",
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
      text: "Em vendas B2B longas, o negócio não se perde numa conversa ruim: ele esfria em silêncio. O vendedor começa o dia sem saber quem precisa de retorno e, quando perde, ninguém registra o motivo.",
    },
    {
      label: "Solução",
      text: "Uma tela Hoje com os retornos por urgência, um funil em que todo card mostra a próxima ação e há quantos dias está parado, um painel lateral com ligação e WhatsApp em um clique, e motivo de perda obrigatório e rápido.",
    },
    {
      label: "Meu papel",
      text: "Benchmark, definição do funil, arquitetura, fluxos, interface e protótipo funcional em React.",
    },
    {
      label: "Meta",
      text: "Nenhuma negociação aberta sem próximo passo, menos de 10% do funil parado há mais de 3 dias e motivo registrado em quase toda venda perdida.",
    },
  ],
  problem: {
    eyebrow: "Problema",
    title: "O negócio não morre. Ele esfria sem ninguém ver.",
    intro:
      "Acompanhei como pequenas equipes comerciais B2B organizam o dia: planilha compartilhada, WhatsApp no celular e a memória do vendedor. O problema não aparece num dia; aparece no fim do mês.",
    journeyTitle: "Uma proposta, do envio ao esquecimento",
    journey: [
      { step: "Reunião boa, cliente pede proposta" },
      { step: "Vendedor manda a proposta pelo WhatsApp", cost: "Fora do sistema" },
      { step: "Planilha atualizada só na sexta", cost: "Funil desatualizado" },
      { step: "Cliente não responde e ninguém percebe", cost: "5 dias parado" },
      { step: "Concorrente liga antes", cost: "Venda perdida" },
      { step: "Linha apagada da planilha, sem motivo", cost: "Nada se aprende" },
    ],
    journeyNote: "Jornada composta a partir de rotinas comuns em equipes comerciais B2B pequenas.",
    insights: [
      {
        title: "Falta o próximo passo, não a informação",
        body: "A planilha tinha valor, contato e etapa. O que não tinha era o que fazer a seguir e quando. Sem isso, o negócio fica parado esperando alguém lembrar.",
      },
      {
        title: "A conversa acontece fora do CRM",
        body: "Ligação e WhatsApp são o trabalho de verdade. Se registrar isso custa mais que três cliques, ninguém registra, e o histórico some.",
      },
      {
        title: "Perda sem motivo é dado jogado fora",
        body: "O gestor sabia quanto perdeu, mas não por quê. Preço, prazo e concorrente pedem respostas completamente diferentes.",
      },
    ],
  },
  benchmark: {
    eyebrow: "Benchmark",
    title: "O que já existe e onde trava para um time pequeno.",
    intro:
      "Usei as ferramentas que esses times já conhecem como referência. Todas resolvem bem alguma parte; o foco foi entender o que fica pesado no dia a dia de um time de 3 a 10 vendedores.",
    cols: { product: "Ferramenta", strong: "Faz bem", breaks: "Onde trava no dia a dia" },
    rows: [
      {
        product: "Planilha",
        strong: "Todo mundo sabe usar e adapta como quiser.",
        breaks: "Não avisa quem esfriou, não guarda conversa e fica desatualizada em dias.",
      },
      {
        product: "WhatsApp",
        strong: "É onde o cliente responde de verdade.",
        breaks: "Nada do que é combinado volta para o funil; o histórico fica no celular de uma pessoa.",
      },
      {
        product: "Pipedrive",
        strong: "Funil visual claro e foco em atividades agendadas.",
        breaks: "Para um time pequeno, alertas de negócio parado e relatório de perdas pedem configuração.",
      },
      {
        product: "HubSpot",
        strong: "Histórico rico de contatos, e-mails e empresas.",
        breaks: "Muitas telas e campos; o vendedor demora a achar o que fazer agora.",
      },
      {
        product: "Salesforce",
        strong: "Personalização para operações grandes.",
        breaks: "Implantação longa; o dia a dia do vendedor fica atrás de muitos cliques.",
      },
    ],
    takeaway:
      "Oportunidade: um CRM que já venha opinativo. Próxima ação obrigatória, alerta de parado sem configurar e motivo de perda em um clique.",
  },
  users: {
    eyebrow: "Pessoas",
    title: "Quem vende, quem gerencia e quem compra.",
    intro: "Três perfis para cobrir os dois lados da negociação.",
    labels: { moment: "Momento", need: "Precisa", pain: "Trava em" },
    personas: [
      {
        name: "João, 31",
        role: "Vendedor interno",
        moment: "8h da manhã, café na mão, 40 negociações abertas e o WhatsApp apitando.",
        need: "Saber para quem ligar primeiro e registrar a conversa sem sair do funil.",
        pain: "Esquecer um retorno na correria e preencher telas que não ajudam a vender.",
      },
      {
        name: "Renata, 38",
        role: "Gestora comercial",
        moment: "Reunião de segunda com o time, olhando a meta do mês.",
        need: "Ver o que está parado, quanto há em negociação e por que as vendas foram perdidas.",
        pain: "Descobrir no fim do mês que a perda foi por prazo, quando já não dá para agir.",
      },
      {
        name: "Carlos, 44",
        role: "Comprador B2B",
        moment: "Comparando três fornecedores para a reposição do trimestre.",
        need: "Proposta clara, no prazo combinado, sem repetir o que já falou.",
        pain: "Vendedor que some por dias e volta perguntando o que ele precisava.",
      },
    ],
  },
  framing: {
    eyebrow: "Enquadramento",
    title: "A pergunta que guiou o projeto.",
    hmw: "Como fazer o vendedor saber, em 5 segundos, o que fazer agora, e o gestor saber por que as vendas estão escapando, sem transformar o CRM em mais uma tarefa?",
    principlesTitle: "Princípios",
    principles: [
      {
        title: "Todo negócio tem um próximo passo",
        body: "O card mostra o que fazer e quando. Sem próximo passo, o negócio não avança de etapa.",
      },
      {
        title: "Registrar custa um clique",
        body: "Ligação, WhatsApp e mudança de etapa saem do mesmo painel, já com o histórico atualizado.",
      },
      {
        title: "O sistema lembra por você",
        body: "Passou de 3 dias sem contato, o card avisa e o retorno aparece na tela Hoje. Ninguém precisa configurar.",
      },
    ],
    hypothesesTitle: "Hipóteses",
    hypotheses: [
      {
        hypothesis: "Próxima ação visível no card reduz negócios esquecidos.",
        test: "Comparar a fatia do funil parada há mais de 3 dias antes e depois de 4 semanas de uso.",
      },
      {
        hypothesis: "Registro em 1 clique aumenta o histórico no CRM.",
        test: "Contar ligações e mensagens registradas por negócio por semana.",
      },
      {
        hypothesis: "Motivo obrigatório e rápido gera dado útil de perda.",
        test: "Medir quantas perdas têm motivo e se o gestor muda alguma ação por causa deles.",
      },
    ],
  },
  architecture: {
    eyebrow: "Arquitetura",
    title: "Três áreas, três perguntas.",
    intro:
      "Em vez de um menu com dez módulos, o Flow tem três áreas. Cada uma responde a uma pergunta do dia de quem vende.",
    mapTitle: "Áreas do app",
    map: [
      { area: "Hoje", question: "O que eu faço agora?", items: ["Atrasados", "Retornos de hoje", "Negócios parados"] },
      { area: "Funil", question: "Onde está cada negócio?", items: ["Kanban por etapa", "Valor por coluna", "Busca (/)"] },
      { area: "Negócio", question: "O que já foi combinado?", items: ["Próxima ação", "Linha do tempo", "Ligação e WhatsApp"] },
    ],
    stagesTitle: "Etapas do funil e o que faz um negócio avançar",
    stages: [
      { name: "Novo contato", exit: "Saber quem decide e o que precisa" },
      { name: "Qualificação", exit: "Reunião marcada com quem decide" },
      { name: "Proposta", exit: "Proposta enviada com valor e prazo" },
      { name: "Negociação", exit: "Condições aceitas ou contraproposta" },
      { name: "Ganho", exit: "Pedido ou contrato assinado" },
    ],
    cardTitle: "Anatomia do card",
    pins: [
      { title: "Valor e empresa", body: "O que está em jogo, em uma linha. Detalhes ficam no painel lateral." },
      { title: "Próxima ação com data", body: "O que fazer e quando. Atrasada fica vermelha; hoje fica destacada." },
      { title: "Dias sem contato", body: "Aparece só a partir de 3 dias. Some quando alguém registra uma conversa." },
      { title: "Ações rápidas", body: "Ligar e WhatsApp direto do card, já registrando no histórico." },
    ],
  },
  decisions: {
    eyebrow: "Decisões",
    title: "O que escolhi e o que deixei de fora.",
    intro: "Cada escolha simplifica algo para o vendedor e tem um custo. Os dois lados estão aqui.",
    labels: { problem: "Problema", choice: "Escolha", discarded: "Descartado", tradeoff: "Custo" },
    items: [
      {
        title: "Uma tela Hoje antes do funil",
        problem: "Com 40 negócios abertos, o Kanban mostra tudo, mas não diz por onde começar.",
        choice: "Abrir o app numa lista curta: atrasados, retornos de hoje e negócios parados, nessa ordem.",
        discarded: "Painel com gráficos de meta: bonito para o gestor, inútil às 8h para o vendedor.",
        tradeoff: "Os números do mês ficaram numa faixa discreta no topo do funil, e não na primeira tela.",
      },
      {
        title: "Próxima ação obrigatória",
        problem: "Negócios sem próximo passo ficavam parados esperando alguém lembrar.",
        choice: "Todo negócio precisa de uma próxima ação com data para ser criado ou avançar de etapa.",
        discarded: "Campo opcional com lembrete: na prática, ficaria vazio.",
        tradeoff: "Um campo a mais ao mover um card. Mantive só texto e data, com sugestões prontas.",
      },
      {
        title: "Alerta de parado sem configurar",
        problem: "Em outras ferramentas, o alerta existe mas depende de alguém criar uma regra.",
        choice: "Regra fixa de 3 dias sem contato. O card ganha um selo e o retorno vai para a tela Hoje.",
        discarded: "Prazo configurável por etapa: mais flexível, mas ninguém configuraria no começo.",
        tradeoff: "Vendas com ciclo muito longo podem gerar alertas demais. Fica para uma segunda versão.",
      },
      {
        title: "Painel lateral em vez de página do cliente",
        problem: "Abrir a página do cliente tirava o vendedor do funil e quebrava o ritmo.",
        choice: "Um painel que abre por cima do funil, com próxima ação, linha do tempo, ligação e WhatsApp.",
        discarded: "Página completa da empresa: mais espaço, mas cada consulta vira uma navegação.",
        tradeoff: "Menos espaço para detalhes. Contatos secundários e documentos ficaram fora do escopo.",
      },
      {
        title: "Motivo da perda em um clique",
        problem: "Perdas eram apagadas da planilha sem explicação.",
        choice: "Ao marcar como perdido, uma janela pede o motivo com 5 opções. Um clique e pronto.",
        discarded: "Texto livre: mais rico, mas ninguém escreve e não dá para somar.",
        tradeoff: "Motivos fechados escondem nuances. Há um campo opcional para observação.",
      },
    ],
  },
  prototype: {
    eyebrow: "Protótipo",
    title: "Experimente o dia de um vendedor.",
    intro: "Protótipo funcional em React, com empresas e valores fictícios. Tudo o que você faz atualiza o funil e a tela Hoje.",
    tryTitle: "O que testar",
    tries: [
      "Na tela Hoje, registre a ligação do primeiro atrasado.",
      "No Funil, arraste um card para a próxima etapa.",
      "Abra um negócio parado e mande o WhatsApp pronto.",
      "Marque um negócio como perdido e escolha o motivo.",
      "Crie um negócio novo com só 3 campos.",
      "Aperte / e busque uma empresa.",
    ],
  },
  states: {
    eyebrow: "Estados",
    title: "O que acontece fora do caminho feliz.",
    intro: "Os momentos em que um CRM costuma falhar com o vendedor ganharam uma resposta própria.",
    cols: { state: "Estado", when: "Quando", response: "Resposta da tela" },
    items: [
      {
        state: "Negócio parado",
        when: "3 dias ou mais sem ligação, mensagem ou reunião registrada.",
        response: "Selo âmbar no card com os dias, e o retorno entra na tela Hoje.",
      },
      {
        state: "Próxima ação atrasada",
        when: "A data combinada passou.",
        response: "Data em vermelho no card e o negócio sobe para o topo da tela Hoje.",
      },
      {
        state: "Avançar sem próximo passo",
        when: "O card é movido e não tem próxima ação.",
        response: "O painel abre pedindo a próxima ação antes de confirmar a etapa.",
      },
      {
        state: "Venda perdida",
        when: "O negócio é marcado como perdido.",
        response: "Janela com 5 motivos em um clique. A perda entra no resumo do gestor.",
      },
      {
        state: "Dia em dia",
        when: "Todos os retornos de hoje foram feitos.",
        response: "A tela Hoje confirma que está tudo em dia e sugere olhar os negócios em proposta.",
      },
    ],
  },
  metrics: {
    eyebrow: "Como medir",
    title: "Metas para o teste com equipes.",
    intro: "Indicadores para um piloto de 4 semanas com uma equipe comercial pequena.",
    targetLabel: "Meta",
    items: [
      { metric: "Negócios com próximo passo", target: "100%", how: "Negócios abertos com próxima ação e data." },
      { metric: "Funil parado", target: "< 10%", how: "Valor do funil sem contato há mais de 3 dias." },
      { metric: "Perdas com motivo", target: "≥ 90%", how: "Negócios perdidos com motivo registrado." },
      { metric: "Criar um negócio", target: "< 30 s", how: "Do clique em + Negócio até o painel aberto." },
    ],
    note: "Metas de teste, não resultados. O protótipo ainda não foi testado com equipes reais.",
  },
  learnings: {
    eyebrow: "Aprendizados",
    title: "O que levo deste projeto.",
    items: [
      "Um CRM só funciona se registrar for mais fácil do que não registrar.",
      "Ser opinativo é uma decisão de produto: regras fixas tiram trabalho de quem está começando.",
      "A primeira tela define o hábito. Abrir em Hoje muda o comportamento mais do que qualquer alerta.",
      "Perguntar o motivo da perda é barato; não perguntar custa o aprendizado do trimestre.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Testar com 2 equipes comerciais por 4 semanas.",
      "Integrar o WhatsApp de verdade para registrar respostas automaticamente.",
      "Permitir prazo de alerta por etapa para vendas de ciclo longo.",
    ],
  },
  back: "Todos os projetos",
};

const en: FlowContent = {
  kicker: "Web · B2B CRM",
  title: "Flow CRM",
  subtitle:
    "A CRM for B2B sales that starts the day by telling you who to call, warns you when a deal has gone cold and asks, in one click, why a sale was lost.",
  meta: [
    { label: "Role", value: "Product Designer (end-to-end)" },
    { label: "Platform", value: "Web · desktop and laptop" },
    { label: "Type", value: "Independent study · 2024" },
    { label: "Deliverables", value: "Benchmark, pipeline, flows, UI, React prototype" },
  ],
  badge: "Independent study · Fictional data",
  transparency:
    "Independent study. Companies, contacts and amounts in the prototype are fictional. The numbers in \"How to measure\" are targets for a test with sales teams, not results.",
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
      text: "In long B2B sales, deals aren't lost in a bad conversation: they go cold in silence. Reps start the day not knowing who needs a follow-up and, when a deal is lost, nobody records why.",
    },
    {
      label: "Solution",
      text: "A Today screen with follow-ups by urgency, a pipeline where every card shows the next step and how long it's been idle, a side panel with one-click call and WhatsApp, and a fast, required loss reason.",
    },
    {
      label: "My role",
      text: "Benchmark, pipeline definition, architecture, flows, interface and a working React prototype.",
    },
    {
      label: "Target",
      text: "No open deal without a next step, under 10% of the pipeline idle for more than 3 days and a reason on almost every lost deal.",
    },
  ],
  problem: {
    eyebrow: "Problem",
    title: "Deals don't die. They go cold while nobody's looking.",
    intro:
      "I looked at how small B2B sales teams organize their day: a shared spreadsheet, WhatsApp on the phone and the rep's memory. The problem doesn't show up in a day; it shows up at the end of the month.",
    journeyTitle: "A proposal, from sent to forgotten",
    journey: [
      { step: "Good meeting, client asks for a proposal" },
      { step: "Rep sends the proposal over WhatsApp", cost: "Outside the system" },
      { step: "Spreadsheet updated only on Friday", cost: "Stale pipeline" },
      { step: "Client goes quiet and nobody notices", cost: "5 days idle" },
      { step: "A competitor calls first", cost: "Deal lost" },
      { step: "Row deleted from the sheet, no reason", cost: "Nothing learned" },
    ],
    journeyNote: "A composite journey based on common routines in small B2B sales teams.",
    insights: [
      {
        title: "Missing the next step, not the data",
        body: "The spreadsheet had value, contact and stage. What it lacked was what to do next and when. Without it, the deal waits for someone to remember.",
      },
      {
        title: "The conversation happens outside the CRM",
        body: "Calls and WhatsApp are the real work. If logging them takes more than three clicks, nobody logs them, and the history is gone.",
      },
      {
        title: "A loss without a reason is wasted data",
        body: "The manager knew how much was lost, but not why. Price, timing and competitors call for completely different responses.",
      },
    ],
  },
  benchmark: {
    eyebrow: "Benchmark",
    title: "What exists, and where it gets heavy for a small team.",
    intro:
      "I used the tools these teams already know as a reference. Each does some part well; the focus was what gets heavy day to day for a team of 3 to 10 reps.",
    cols: { product: "Tool", strong: "Does well", breaks: "Where it gets stuck" },
    rows: [
      {
        product: "Spreadsheet",
        strong: "Everyone knows it and shapes it as they like.",
        breaks: "Doesn't flag cold deals, keeps no conversations and goes stale in days.",
      },
      {
        product: "WhatsApp",
        strong: "It's where clients actually reply.",
        breaks: "Nothing agreed there makes it back to the pipeline; history lives on one person's phone.",
      },
      {
        product: "Pipedrive",
        strong: "Clear visual pipeline and a focus on scheduled activities.",
        breaks: "For a small team, idle-deal alerts and loss reports need setting up.",
      },
      {
        product: "HubSpot",
        strong: "Rich history of contacts, emails and companies.",
        breaks: "Many screens and fields; reps take a while to find what to do now.",
      },
      {
        product: "Salesforce",
        strong: "Customization for large operations.",
        breaks: "Long rollout; the rep's daily work sits behind many clicks.",
      },
    ],
    takeaway:
      "Opportunity: a CRM that comes opinionated. A required next step, idle alerts with no setup and a loss reason in one click.",
  },
  users: {
    eyebrow: "People",
    title: "Who sells, who manages and who buys.",
    intro: "Three profiles to cover both sides of the deal.",
    labels: { moment: "Moment", need: "Needs", pain: "Gets stuck on" },
    personas: [
      {
        name: "João, 31",
        role: "Inside sales rep",
        moment: "8 a.m., coffee in hand, 40 open deals and WhatsApp buzzing.",
        need: "Know who to call first and log the conversation without leaving the pipeline.",
        pain: "Forgetting a follow-up in the rush and filling in screens that don't help him sell.",
      },
      {
        name: "Renata, 38",
        role: "Sales manager",
        moment: "Monday team meeting, looking at the monthly target.",
        need: "See what's idle, how much is in play and why deals were lost.",
        pain: "Finding out at month end that deals were lost on timing, when it's too late to act.",
      },
      {
        name: "Carlos, 44",
        role: "B2B buyer",
        moment: "Comparing three suppliers for the quarter's restock.",
        need: "A clear proposal, on the agreed date, without repeating himself.",
        pain: "Reps who vanish for days and come back asking what he needed.",
      },
    ],
  },
  framing: {
    eyebrow: "Framing",
    title: "The question that guided the project.",
    hmw: "How might we let reps know, in 5 seconds, what to do now, and let managers know why deals are slipping, without turning the CRM into one more chore?",
    principlesTitle: "Principles",
    principles: [
      {
        title: "Every deal has a next step",
        body: "The card shows what to do and when. Without a next step, a deal doesn't move forward.",
      },
      {
        title: "Logging takes one click",
        body: "Calls, WhatsApp and stage changes come from the same panel, with the history already updated.",
      },
      {
        title: "The system remembers for you",
        body: "After 3 days without contact, the card warns you and the follow-up shows up on Today. No setup needed.",
      },
    ],
    hypothesesTitle: "Hypotheses",
    hypotheses: [
      {
        hypothesis: "A visible next step on the card reduces forgotten deals.",
        test: "Compare the share of the pipeline idle for 3+ days before and after 4 weeks of use.",
      },
      {
        hypothesis: "One-click logging increases history in the CRM.",
        test: "Count calls and messages logged per deal per week.",
      },
      {
        hypothesis: "A required, fast loss reason produces useful data.",
        test: "Measure how many losses have a reason and whether the manager changes anything because of them.",
      },
    ],
  },
  architecture: {
    eyebrow: "Architecture",
    title: "Three areas, three questions.",
    intro: "Instead of a menu with ten modules, Flow has three areas. Each answers one question from a rep's day.",
    mapTitle: "App areas",
    map: [
      { area: "Today", question: "What do I do now?", items: ["Overdue", "Today's follow-ups", "Idle deals"] },
      { area: "Pipeline", question: "Where is each deal?", items: ["Kanban by stage", "Value per column", "Search (/)"] },
      { area: "Deal", question: "What was agreed?", items: ["Next step", "Timeline", "Call and WhatsApp"] },
    ],
    stagesTitle: "Pipeline stages and what moves a deal forward",
    stages: [
      { name: "New contact", exit: "Know who decides and what they need" },
      { name: "Qualified", exit: "Meeting booked with the decision maker" },
      { name: "Proposal", exit: "Proposal sent with price and timeline" },
      { name: "Negotiation", exit: "Terms accepted or counteroffer" },
      { name: "Won", exit: "Order or contract signed" },
    ],
    cardTitle: "Anatomy of a card",
    pins: [
      { title: "Value and company", body: "What's at stake, in one line. Details live in the side panel." },
      { title: "Next step with a date", body: "What to do and when. Overdue turns red; today is highlighted." },
      { title: "Days without contact", body: "Shows only after 3 days. Disappears when someone logs a conversation." },
      { title: "Quick actions", body: "Call and WhatsApp straight from the card, logged to the history." },
    ],
  },
  decisions: {
    eyebrow: "Decisions",
    title: "What I chose and what I left out.",
    intro: "Each choice makes something simpler for the rep and has a cost. Both sides are here.",
    labels: { problem: "Problem", choice: "Choice", discarded: "Discarded", tradeoff: "Cost" },
    items: [
      {
        title: "A Today screen before the pipeline",
        problem: "With 40 open deals, the Kanban shows everything but doesn't say where to start.",
        choice: "Open the app on a short list: overdue, today's follow-ups and idle deals, in that order.",
        discarded: "A dashboard of target charts: nice for the manager, useless to a rep at 8 a.m.",
        tradeoff: "Monthly numbers moved to a quiet strip above the pipeline, not the first screen.",
      },
      {
        title: "A required next step",
        problem: "Deals with no next step sat idle until someone remembered.",
        choice: "Every deal needs a next step with a date to be created or to change stage.",
        discarded: "An optional field with a reminder: in practice, it would stay empty.",
        tradeoff: "One more field when moving a card. Kept it to text and date, with ready suggestions.",
      },
      {
        title: "Idle alerts with no setup",
        problem: "In other tools the alert exists, but someone has to create a rule.",
        choice: "A fixed 3-day rule. The card gets a badge and the follow-up goes to Today.",
        discarded: "A per-stage timeout: more flexible, but nobody would set it up at first.",
        tradeoff: "Very long sales cycles may get too many alerts. Left for a second version.",
      },
      {
        title: "A side panel instead of a client page",
        problem: "Opening the client page took reps out of the pipeline and broke their rhythm.",
        choice: "A panel over the pipeline with next step, timeline, call and WhatsApp.",
        discarded: "A full company page: more room, but every lookup becomes navigation.",
        tradeoff: "Less room for details. Secondary contacts and documents are out of scope.",
      },
      {
        title: "Loss reason in one click",
        problem: "Lost deals were deleted from the sheet without explanation.",
        choice: "Marking a deal lost opens a dialog with 5 reasons. One click and done.",
        discarded: "Free text: richer, but nobody writes it and it can't be totaled.",
        tradeoff: "Fixed reasons hide nuance. There's an optional note field.",
      },
    ],
  },
  prototype: {
    eyebrow: "Prototype",
    title: "Try a sales rep's day.",
    intro: "A working React prototype with fictional companies and amounts. Everything you do updates the pipeline and the Today screen.",
    tryTitle: "What to try",
    tries: [
      "On Today, log a call for the first overdue deal.",
      "In Pipeline, drag a card to the next stage.",
      "Open an idle deal and send the ready-made WhatsApp.",
      "Mark a deal as lost and pick the reason.",
      "Create a new deal with just 3 fields.",
      "Press / and search for a company.",
    ],
  },
  states: {
    eyebrow: "States",
    title: "What happens off the happy path.",
    intro: "The moments where a CRM usually fails the rep got their own response.",
    cols: { state: "State", when: "When", response: "Screen response" },
    items: [
      {
        state: "Idle deal",
        when: "3 or more days with no call, message or meeting logged.",
        response: "Amber badge on the card with the days, and the follow-up goes to Today.",
      },
      {
        state: "Overdue next step",
        when: "The agreed date has passed.",
        response: "Red date on the card and the deal moves to the top of Today.",
      },
      {
        state: "Moving without a next step",
        when: "A card is moved and has no next step.",
        response: "The panel opens asking for the next step before confirming the stage.",
      },
      {
        state: "Lost deal",
        when: "The deal is marked as lost.",
        response: "Dialog with 5 one-click reasons. The loss goes into the manager's summary.",
      },
      {
        state: "All caught up",
        when: "Every follow-up for today is done.",
        response: "Today confirms you're caught up and suggests looking at deals in proposal.",
      },
    ],
  },
  metrics: {
    eyebrow: "How to measure",
    title: "Targets for the team test.",
    intro: "Indicators for a 4-week pilot with a small sales team.",
    targetLabel: "Target",
    items: [
      { metric: "Deals with a next step", target: "100%", how: "Open deals with a next step and a date." },
      { metric: "Idle pipeline", target: "< 10%", how: "Pipeline value with no contact for 3+ days." },
      { metric: "Losses with a reason", target: "≥ 90%", how: "Lost deals with a recorded reason." },
      { metric: "Create a deal", target: "< 30 s", how: "From clicking + Deal to the panel opening." },
    ],
    note: "Test targets, not results. The prototype hasn't been tested with real teams yet.",
  },
  learnings: {
    eyebrow: "Learnings",
    title: "What I take from this project.",
    items: [
      "A CRM only works if logging is easier than not logging.",
      "Being opinionated is a product decision: fixed rules take work off people who are starting out.",
      "The first screen sets the habit. Opening on Today changes behavior more than any alert.",
      "Asking for a loss reason is cheap; not asking costs a quarter's worth of learning.",
    ],
    nextTitle: "Next steps",
    next: [
      "Test with 2 sales teams for 4 weeks.",
      "Integrate real WhatsApp so replies are logged automatically.",
      "Allow per-stage alert timing for long sales cycles.",
    ],
  },
  back: "All projects",
};

export const FLOW_CONTENT: Record<Locale, FlowContent> = { pt, en };
