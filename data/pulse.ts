import type { Locale } from "@/context/LanguageContext";

/**
 * Pulse: estudo autoral de rede social mobile organizada por assuntos.
 * Pessoas, comunidades e posts do protótipo são fictícios.
 * Os números em "Como medir" são METAS de teste, não resultados.
 */

export interface PulseContent {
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
    map: { tab: string; items: string[] }[];
    postTitle: string;
    pins: { title: string; body: string }[];
    sample: { community: string; when: string; kind: string; title: string; body: string; useful: string; replies: string };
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

const pt: PulseContent = {
  kicker: "Mobile · Rede social",
  title: "Pulse",
  subtitle:
    "Uma rede social organizada pelos assuntos que você gosta. Comunidades com propósito claro, respostas úteis no lugar de curtidas e um feed que termina.",
  meta: [
    { label: "Papel", value: "Product Designer (end-to-end)" },
    { label: "Plataforma", value: "Mobile · iOS e Android" },
    { label: "Tipo", value: "Estudo autoral · 2024" },
    { label: "Entregas", value: "Benchmark, arquitetura, fluxos, UI, protótipo em React" },
  ],
  badge: "Exploração · Dados fictícios",
  transparency:
    "Estudo autoral. Pessoas, comunidades e posts do protótipo são fictícios, escritos para a demonstração. Os números em \"Como medir\" são metas de teste, não resultados.",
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
      text: "Quem chega numa rede social nova vê um feed genérico e precisa seguir dezenas de contas até achar boas conversas. Quem gosta de um assunto específico desiste antes disso.",
    },
    {
      label: "Solução",
      text: "Escolher 3 assuntos já monta um feed útil no primeiro minuto. Cada post nasce numa comunidade, as respostas são ordenadas por utilidade e o feed avisa quando você está em dia.",
    },
    {
      label: "Meu papel",
      text: "Benchmark de redes sociais, enquadramento do problema, arquitetura da informação, fluxos, interface e protótipo funcional em React.",
    },
    {
      label: "Como saberia que deu certo",
      text: "Mais gente salvando ou respondendo um post já no primeiro dia, mais retorno espontâneo na semana e mais respostas marcadas como úteis.",
    },
  ],
  problem: {
    eyebrow: "Problema",
    title: "O primeiro dia numa rede social é barulhento",
    intro:
      "As redes grandes organizam tudo em volta de pessoas e engajamento. Para quem chega querendo conversar sobre um assunto, o caminho até a primeira boa conversa é longo.",
    journeyTitle: "Primeiro dia numa rede genérica",
    journey: [
      { step: "Cria a conta querendo falar sobre um assunto" },
      { step: "Recebe um feed de populares sem relação", cost: "Feed genérico" },
      { step: "Precisa achar e seguir dezenas de contas", cost: "Trabalho manual" },
      { step: "Posts bons se misturam a polêmicas e anúncios", cost: "Ruído" },
      { step: "Comenta e a resposta some entre curtidas", cost: "Sem troca" },
      { step: "Fecha o app e não volta", cost: "Abandono" },
    ],
    journeyNote: "Jornada montada a partir do benchmark e de conversas informais com pessoas que usam redes para hobbies, não de dados medidos.",
    insights: [
      { title: "Seguimos assuntos, não só pessoas", body: "Quem gosta de tipografia quer ver tipografia, venha de quem vier. Pessoas famosas não resolvem o primeiro dia." },
      { title: "Lugar certo organiza a conversa", body: "Quando cada post nasce numa comunidade com propósito, quem lê sabe o contexto e quem escreve sabe para quem fala." },
      { title: "Curtida mede alcance, não valor", body: "Contadores grandes premiam frases de efeito. Uma resposta que ajuda deveria valer mais do que um post que provoca." },
    ],
  },
  benchmark: {
    eyebrow: "Benchmark",
    title: "O que as redes conhecidas fazem bem, e onde a conversa se perde",
    intro: "Comparei quatro produtos pelo mesmo critério: alguém novo encontra boas conversas sobre o assunto dele no primeiro dia?",
    cols: { product: "Produto", strong: "Ponto forte", breaks: "Onde se perde" },
    rows: [
      { product: "Instagram", strong: "Visual forte e criação rápida.", breaks: "Feed guiado por perfis e alcance; conversa fica nos comentários, sem ordem." },
      { product: "X", strong: "Tempo real e debate aberto.", breaks: "Algoritmo premia polêmica; o assunto se perde entre trends." },
      { product: "Reddit", strong: "Comunidades por tema e votos nas respostas.", breaks: "Primeiro acesso confuso e visual denso para quem nunca usou." },
      { product: "Discord", strong: "Comunidade próxima e conversa ao vivo.", breaks: "Tudo vira chat: difícil achar o que foi dito ontem." },
    ],
    takeaway: "Proposta do Pulse: a organização por tema do Reddit, com a leveza de leitura de um app moderno e um primeiro acesso guiado.",
  },
  users: {
    eyebrow: "Pessoas",
    title: "Três jeitos de participar",
    intro: "Personas de proposta, construídas para cobrir quem chega, quem conversa e quem organiza.",
    labels: { moment: "Momento", need: "Precisa", pain: "Trava em" },
    personas: [
      { name: "Marina, 29", role: "Designer, chegando agora", moment: "Baixou o app depois de ouvir falar da comunidade de tipografia.", need: "Ver conversas boas sobre o tema logo de cara.", pain: "Feed vazio ou cheio de assuntos que não interessam." },
      { name: "Theo, 34", role: "Músico amador", moment: "Quer tirar uma dúvida sobre sintetizadores.", need: "Uma resposta boa, de quem entende, sem ser ignorado.", pain: "Pergunta some no meio de posts populares." },
      { name: "Clara, 41", role: "Organiza um clube do livro", moment: "Mantém a comunidade ativa toda semana.", need: "Regras claras e posts no lugar certo.", pain: "Spam e posts fora do tema que ela precisa apagar." },
    ],
  },
  framing: {
    eyebrow: "Enquadramento",
    title: "A pergunta e os princípios",
    hmw: "Como fazer alguém encontrar boas conversas sobre o que gosta já no primeiro dia, sem precisar montar a rede do zero?",
    principlesTitle: "Princípios de design",
    principles: [
      { title: "Assunto antes de pessoa", body: "O feed nasce dos temas escolhidos. Seguir pessoas é um bônus, não a porta de entrada." },
      { title: "Todo post tem um lugar", body: "Publicar começa pela comunidade. O contexto vem antes do texto." },
      { title: "Calma em vez de vício", body: "Respostas úteis no lugar de curtidas e um feed que termina. Sem rolagem infinita." },
    ],
    hypothesesTitle: "Hipóteses e como eu testaria",
    hypotheses: [
      { hypothesis: "Escolher 3 assuntos no primeiro acesso faz a pessoa interagir já no primeiro dia.", test: "Teste com 8 pessoas: tempo até salvar ou responder o primeiro post, comparado a um onboarding de seguir perfis." },
      { hypothesis: "Escolher a comunidade antes de escrever reduz posts fora do tema.", test: "Contar posts movidos ou removidos por moderadores em 2 semanas de piloto." },
      { hypothesis: "Ordenar respostas por utilidade aumenta a qualidade da troca.", test: "Comparar respostas marcadas como úteis por post com e sem a ordenação." },
    ],
  },
  architecture: {
    eyebrow: "Arquitetura",
    title: "Cinco áreas e um post que explica de onde veio",
    intro: "A navegação separa ler, descobrir, publicar, participar e guardar. O post carrega o contexto: comunidade, tipo e o motivo de aparecer no seu feed.",
    mapTitle: "Mapa do app",
    map: [
      { tab: "Início", items: ["Seus assuntos", "Comunidades", "Fim do feed"] },
      { tab: "Descobrir", items: ["Busca", "Assuntos", "Comunidades"] },
      { tab: "Criar", items: ["Comunidade", "Tipo", "Texto"] },
      { tab: "Comunidades", items: ["Suas", "Sugeridas", "Página da comunidade"] },
      { tab: "Salvos", items: ["Ler depois"] },
    ],
    postTitle: "Anatomia de um post",
    pins: [
      { title: "Comunidade sempre visível", body: "O nome e a cor da comunidade abrem o post. Um toque leva à página dela." },
      { title: "Tipo do post", body: "Conversa, pergunta, enquete ou link. Quem lê sabe o que esperar antes de abrir." },
      { title: "Útil no lugar de curtir", body: "A reação mede se ajudou. É ela que ordena as respostas." },
      { title: "Por que vejo isso?", body: "Explica a origem: o assunto que você escolheu e a comunidade do post." },
    ],
    sample: {
      community: "Tipografia BR",
      when: "há 2 h",
      kind: "Pergunta",
      title: "Serifa ou sem serifa para textos longos no celular?",
      body: "Fiz dois testes. A serifada parece mais calma, mas a sem serifa ficou mais nítida…",
      useful: "Útil · 48",
      replies: "2 respostas",
    },
  },
  decisions: {
    eyebrow: "Decisões de design",
    title: "O que escolhi e o que deixei de lado",
    intro: "Cada decisão veio com as alternativas que considerei e o custo de escolher.",
    labels: { problem: "Problema", choice: "Escolha", discarded: "Descartado", tradeoff: "Custo da escolha" },
    items: [
      {
        title: "Escolher assuntos no primeiro acesso",
        problem: "Sem sinais, o app não sabe o que mostrar e o primeiro feed sai genérico.",
        choice: "Tela única com 8 assuntos. Com 3 escolhidos, o feed já nasce útil e mostra quantas comunidades combinam.",
        discarded: "Onboarding de seguir perfis sugeridos e quiz longo de interesses.",
        tradeoff: "Assuntos amplos no começo. A pessoa refina depois, em Descobrir.",
      },
      {
        title: "Comunidade antes do texto",
        problem: "Posts soltos não encontram quem se interessa e viram ruído para os outros.",
        choice: "Criar post começa escolhendo a comunidade. O combinado dela aparece enquanto a pessoa escreve.",
        discarded: "Hashtags livres no fim do texto.",
        tradeoff: "Um passo a mais para publicar. Compensado pelo atalho de comunidades que a pessoa já participa.",
      },
      {
        title: "Útil no lugar de curtir",
        problem: "Contadores de curtidas premiam frases de efeito e escondem boas respostas.",
        choice: "Uma reação só, \"Útil\", que ordena as respostas. O autor pode marcar a melhor resposta.",
        discarded: "Curtidas públicas e votos positivos e negativos.",
        tradeoff: "Menos expressividade. Posts engraçados recebem menos destaque, de propósito.",
      },
      {
        title: "Um feed que termina",
        problem: "Rolagem infinita prende, mas cansa e afasta quem quer só se atualizar.",
        choice: "Quando os posts novos dos seus assuntos acabam, o feed avisa: \"Você está em dia\", e sugere explorar outro assunto.",
        discarded: "Completar o feed com posts populares de qualquer tema.",
        tradeoff: "Menos tempo de tela por sessão. A aposta é em mais retorno ao longo da semana.",
      },
      {
        title: "Explicar por que um post aparece",
        problem: "Algoritmos opacos geram desconfiança e a sensação de feed fora de controle.",
        choice: "Botão \"Por que vejo isso?\" em cada post, com o assunto e a comunidade de origem.",
        discarded: "Uma página de configurações de algoritmo separada.",
        tradeoff: "Mais um ícone no card. Ficou discreto, junto do salvar.",
      },
    ],
  },
  prototype: {
    eyebrow: "Protótipo",
    title: "Teste o Pulse",
    intro: "Protótipo funcional em React. Toque no celular ou use os cenários ao lado para pular direto para um momento da jornada.",
    tryTitle: "Roteiro rápido",
    tries: [
      "Escolha 3 assuntos e monte o feed",
      "Toque no ⓘ de um post para ver por que ele aparece",
      "Role até o fim do feed",
      "Abra uma pergunta e responda",
      "Crie um post: escolha a comunidade primeiro",
    ],
  },
  states: {
    eyebrow: "Estados",
    title: "Quando a rede foge do padrão",
    intro: "Os estados viram critérios de aceite para quem for construir.",
    cols: { state: "Estado", when: "Quando acontece", response: "Resposta do app" },
    items: [
      { state: "Assunto sem conversas", when: "O assunto escolhido ainda não tem posts.", response: "Diz que ainda não tem conversa e convida a começar uma, já na comunidade certa." },
      { state: "Fim do feed", when: "Os posts novos dos seus assuntos acabaram.", response: "\"Você está em dia\" e um convite para explorar outro assunto." },
      { state: "Sem conexão", when: "Internet cai durante o uso.", response: "Faixa avisa, o conteúdo carregado continua legível e posts ficam na fila para publicar depois." },
      { state: "Post sem respostas", when: "Ninguém respondeu ainda.", response: "Convida a ser a primeira resposta, com o campo já aberto." },
      { state: "Publicação incompleta", when: "Sem comunidade ou sem título.", response: "Botão desativado com o motivo logo abaixo." },
    ],
  },
  metrics: {
    eyebrow: "Como medir",
    title: "Metas para saber se funcionou",
    intro: "Metas para um piloto com algumas comunidades, não resultados.",
    targetLabel: "Meta",
    note: "Linha de base: o mesmo grupo usando um onboarding de seguir perfis.",
    items: [
      { metric: "Ativação no dia 1", target: "≥ 60%", how: "Pessoas que salvam ou respondem um post no primeiro dia." },
      { metric: "Retorno na semana", target: "≥ 40%", how: "Voltam sem depender de notificação nos 7 dias seguintes." },
      { metric: "Respostas úteis", target: "≥ 1 por post", how: "Média de respostas marcadas como úteis em perguntas." },
      { metric: "Posts fora do tema", target: "−50%", how: "Posts movidos ou removidos por moderadores." },
    ],
  },
  learnings: {
    eyebrow: "Aprendizados",
    title: "O que este estudo reforçou",
    items: [
      "Em rede social, o primeiro dia decide tudo. Um feed útil em um minuto vale mais do que qualquer recurso avançado.",
      "Organização não precisa ser pesada: uma comunidade com propósito e três combinados já muda o tom da conversa.",
      "Prototipar em código mostrou detalhes que as telas estáticas escondiam: estados vazios, fila sem conexão e o fim do feed.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Testar o primeiro acesso com 8 pessoas",
      "Desenhar a visão do moderador: fila de posts e combinados",
      "Avaliar notificações que respeitem o ritmo de cada pessoa",
    ],
  },
  back: "Todos os projetos",
};

const en: PulseContent = {
  kicker: "Mobile · Social network",
  title: "Pulse",
  subtitle:
    "A social network organized around the topics you love. Communities with a clear purpose, useful replies instead of likes and a feed that ends.",
  meta: [
    { label: "Role", value: "Product Designer (end-to-end)" },
    { label: "Platform", value: "Mobile · iOS and Android" },
    { label: "Type", value: "Self-initiated study · 2024" },
    { label: "Deliverables", value: "Benchmark, architecture, flows, UI, React prototype" },
  ],
  badge: "Exploration · Fictional data",
  transparency:
    "Self-initiated study. People, communities and posts in the prototype are fictional, written for the demo. Numbers under \"How to measure\" are test targets, not results.",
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
      text: "Newcomers to a social network see a generic feed and have to follow dozens of accounts before finding good conversations. People into a specific topic give up before that.",
    },
    {
      label: "Solution",
      text: "Picking 3 topics builds a useful feed in the first minute. Every post lives in a community, replies are sorted by usefulness and the feed tells you when you're caught up.",
    },
    {
      label: "My role",
      text: "Social network benchmark, problem framing, information architecture, flows, interface and a working React prototype.",
    },
    {
      label: "How I'd know it worked",
      text: "More people saving or replying to a post on day one, more organic returns during the week and more replies marked as useful.",
    },
  ],
  problem: {
    eyebrow: "Problem",
    title: "Day one on a social network is noisy",
    intro:
      "Big networks organize everything around people and engagement. For someone who arrives wanting to talk about a topic, the path to the first good conversation is long.",
    journeyTitle: "Day one on a generic network",
    journey: [
      { step: "Signs up wanting to talk about a topic" },
      { step: "Gets a feed of unrelated popular posts", cost: "Generic feed" },
      { step: "Has to find and follow dozens of accounts", cost: "Manual work" },
      { step: "Good posts mix with drama and ads", cost: "Noise" },
      { step: "Comments and the reply sinks among likes", cost: "No exchange" },
      { step: "Closes the app and doesn't return", cost: "Churn" },
    ],
    journeyNote: "Journey built from the benchmark and informal chats with people who use networks for hobbies, not measured data.",
    insights: [
      { title: "We follow topics, not just people", body: "Someone into typography wants typography, no matter who posts it. Famous accounts don't fix day one." },
      { title: "The right place organizes the talk", body: "When every post lives in a community with a purpose, readers get the context and writers know their audience." },
      { title: "Likes measure reach, not value", body: "Big counters reward hot takes. A reply that helps should count more than a post that provokes." },
    ],
  },
  benchmark: {
    eyebrow: "Benchmark",
    title: "What known networks do well, and where the conversation gets lost",
    intro: "I compared four products by the same test: does a newcomer find good conversations about their topic on day one?",
    cols: { product: "Product", strong: "Strength", breaks: "Where it gets lost" },
    rows: [
      { product: "Instagram", strong: "Strong visuals and quick creation.", breaks: "Feed driven by profiles and reach; conversation sits in unordered comments." },
      { product: "X", strong: "Real time and open debate.", breaks: "Algorithm rewards controversy; topics get lost among trends." },
      { product: "Reddit", strong: "Topic communities and voted replies.", breaks: "Confusing first launch and dense visuals for newcomers." },
      { product: "Discord", strong: "Close-knit community and live chat.", breaks: "Everything becomes chat: hard to find what was said yesterday." },
    ],
    takeaway: "Pulse's proposal: Reddit's topic organization, with the reading ease of a modern app and a guided first launch.",
  },
  users: {
    eyebrow: "People",
    title: "Three ways to take part",
    intro: "Proposal personas, built to cover newcomers, conversers and organizers.",
    labels: { moment: "Moment", need: "Needs", pain: "Stuck on" },
    personas: [
      { name: "Marina, 29", role: "Designer, just arrived", moment: "Downloaded the app after hearing about the typography community.", need: "See good conversations on the topic right away.", pain: "An empty feed, or one full of topics she doesn't care about." },
      { name: "Theo, 34", role: "Amateur musician", moment: "Has a question about synthesizers.", need: "A good answer from someone who knows, without being ignored.", pain: "The question sinks among popular posts." },
      { name: "Clara, 41", role: "Runs a book club", moment: "Keeps the community active every week.", need: "Clear rules and posts in the right place.", pain: "Spam and off-topic posts she has to delete." },
    ],
  },
  framing: {
    eyebrow: "Framing",
    title: "The question and the principles",
    hmw: "How might we help someone find good conversations about what they love on day one, without building their network from scratch?",
    principlesTitle: "Design principles",
    principles: [
      { title: "Topic before person", body: "The feed starts from chosen topics. Following people is a bonus, not the way in." },
      { title: "Every post has a place", body: "Posting starts with the community. Context comes before text." },
      { title: "Calm over compulsion", body: "Useful replies instead of likes and a feed that ends. No infinite scroll." },
    ],
    hypothesesTitle: "Hypotheses and how I'd test them",
    hypotheses: [
      { hypothesis: "Picking 3 topics at first launch makes people interact on day one.", test: "Test with 8 people: time to save or reply to a first post, compared to a follow-profiles onboarding." },
      { hypothesis: "Choosing the community before writing reduces off-topic posts.", test: "Count posts moved or removed by moderators over a 2-week pilot." },
      { hypothesis: "Sorting replies by usefulness raises the quality of the exchange.", test: "Compare replies marked useful per post with and without the sorting." },
    ],
  },
  architecture: {
    eyebrow: "Architecture",
    title: "Five areas and a post that explains where it came from",
    intro: "Navigation separates reading, discovering, posting, participating and saving. The post carries its context: community, type and why it's in your feed.",
    mapTitle: "App map",
    map: [
      { tab: "Home", items: ["Your topics", "Communities", "End of feed"] },
      { tab: "Discover", items: ["Search", "Topics", "Communities"] },
      { tab: "Create", items: ["Community", "Type", "Text"] },
      { tab: "Communities", items: ["Yours", "Suggested", "Community page"] },
      { tab: "Saved", items: ["Read later"] },
    ],
    postTitle: "Anatomy of a post",
    pins: [
      { title: "Community always visible", body: "The community's name and color open the post. One tap goes to its page." },
      { title: "Post type", body: "Conversation, question, poll or link. Readers know what to expect before opening." },
      { title: "Useful instead of like", body: "The reaction measures whether it helped. It's what sorts the replies." },
      { title: "Why am I seeing this?", body: "Explains the source: the topic you picked and the post's community." },
    ],
    sample: {
      community: "Tipografia BR",
      when: "2h ago",
      kind: "Question",
      title: "Serif or sans serif for long reading on mobile?",
      body: "I ran two tests. The serif feels calmer, but the sans looked sharper…",
      useful: "Useful · 48",
      replies: "2 replies",
    },
  },
  decisions: {
    eyebrow: "Design decisions",
    title: "What I chose and what I left out",
    intro: "Each decision came with the alternatives I considered and the cost of choosing.",
    labels: { problem: "Problem", choice: "Choice", discarded: "Discarded", tradeoff: "Trade-off" },
    items: [
      {
        title: "Pick topics at first launch",
        problem: "With no signals, the app doesn't know what to show and the first feed is generic.",
        choice: "One screen with 8 topics. With 3 picked, the feed is useful from the start and shows how many communities match.",
        discarded: "A follow-suggested-profiles onboarding and a long interests quiz.",
        tradeoff: "Broad topics at first. People refine later in Discover.",
      },
      {
        title: "Community before text",
        problem: "Loose posts don't reach the right people and become noise for everyone else.",
        choice: "Creating a post starts with choosing the community. Its agreement shows while you write.",
        discarded: "Free hashtags at the end of the text.",
        tradeoff: "One extra step to post. Offset by listing the communities you already joined first.",
      },
      {
        title: "Useful instead of like",
        problem: "Like counters reward hot takes and bury good answers.",
        choice: "A single reaction, \"Useful\", that sorts replies. The author can mark the best answer.",
        discarded: "Public likes and up/down votes.",
        tradeoff: "Less expressiveness. Funny posts get less prominence, on purpose.",
      },
      {
        title: "A feed that ends",
        problem: "Infinite scroll hooks people but tires them and pushes away those who just want to catch up.",
        choice: "When new posts in your topics run out, the feed says \"You're all caught up\" and suggests exploring another topic.",
        discarded: "Filling the feed with popular posts from any topic.",
        tradeoff: "Less screen time per session. The bet is on more returns during the week.",
      },
      {
        title: "Explain why a post appears",
        problem: "Opaque algorithms breed distrust and a feeling the feed is out of control.",
        choice: "A \"Why am I seeing this?\" button on each post, with the source topic and community.",
        discarded: "A separate algorithm settings page.",
        tradeoff: "One more icon on the card. Kept subtle, next to save.",
      },
    ],
  },
  prototype: {
    eyebrow: "Prototype",
    title: "Try Pulse",
    intro: "Working React prototype. Tap the phone or use the scenarios beside it to jump to a moment of the journey.",
    tryTitle: "Quick script",
    tries: [
      "Pick 3 topics and build the feed",
      "Tap a post's ⓘ to see why it appears",
      "Scroll to the end of the feed",
      "Open a question and reply",
      "Create a post: pick the community first",
    ],
  },
  states: {
    eyebrow: "States",
    title: "When the network breaks the pattern",
    intro: "States become acceptance criteria for whoever builds it.",
    cols: { state: "State", when: "When it happens", response: "App's response" },
    items: [
      { state: "Topic with no conversations", when: "The chosen topic has no posts yet.", response: "Says there's nothing yet and invites starting one, already in the right community." },
      { state: "End of feed", when: "New posts in your topics ran out.", response: "\"You're all caught up\" and an invitation to explore another topic." },
      { state: "Offline", when: "Connection drops while using the app.", response: "A banner warns, loaded content stays readable and posts are queued to publish later." },
      { state: "Post with no replies", when: "Nobody replied yet.", response: "Invites being the first reply, with the field already open." },
      { state: "Incomplete post", when: "No community or no title.", response: "Button disabled with the reason right below it." },
    ],
  },
  metrics: {
    eyebrow: "How to measure",
    title: "Targets to know if it worked",
    intro: "Targets for a pilot with a few communities, not results.",
    targetLabel: "Target",
    note: "Baseline: the same group using a follow-profiles onboarding.",
    items: [
      { metric: "Day-1 activation", target: "≥ 60%", how: "People who save or reply to a post on day one." },
      { metric: "Weekly return", target: "≥ 40%", how: "Come back without relying on notifications in the next 7 days." },
      { metric: "Useful replies", target: "≥ 1 per post", how: "Average replies marked useful on questions." },
      { metric: "Off-topic posts", target: "−50%", how: "Posts moved or removed by moderators." },
    ],
  },
  learnings: {
    eyebrow: "Learnings",
    title: "What this study reinforced",
    items: [
      "On a social network, day one decides everything. A useful feed in one minute beats any advanced feature.",
      "Organization doesn't have to be heavy: a community with a purpose and three agreements already changes the tone.",
      "Prototyping in code revealed what static screens hid: empty states, the offline queue and the end of the feed.",
    ],
    nextTitle: "Next steps",
    next: [
      "Test the first launch with 8 people",
      "Design the moderator side: post queue and agreements",
      "Evaluate notifications that respect each person's pace",
    ],
  },
  back: "All projects",
};

export const PULSE_CONTENT: Record<Locale, PulseContent> = { pt, en };
