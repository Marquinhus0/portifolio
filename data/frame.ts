import type { Locale } from "@/context/LanguageContext";

/**
 * Frame: estudo autoral de player de vídeo para estudo.
 * As aulas do protótipo são conteúdo de demonstração. Os números em
 * "Como medir" são METAS de teste, não resultados.
 */

export interface FrameContent {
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
    pauseTitle: string;
    pause: { step: string; cost?: string }[];
    pauseNote: string;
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
    personas: { name: string; role: string; moment: string; need: string; pain: string }[];
    labels: { moment: string; need: string; pain: string };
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
  anatomy: {
    eyebrow: string;
    title: string;
    intro: string;
    pins: { title: string; body: string }[];
    mobileTitle: string;
    mobileBody: string;
    tabs: string[];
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
    shortcutsTitle: string;
    shortcuts: { keys: string[]; action: string }[];
    note: string;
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

const pt: FrameContent = {
  kicker: "Web · Vídeo e educação",
  title: "Frame",
  subtitle:
    "Um player de aulas em que material de apoio, transcrição e notas acompanham o vídeo, para estudar sem pausar nem abrir outras abas.",
  meta: [
    { label: "Papel", value: "Product Designer (end-to-end)" },
    { label: "Plataforma", value: "Web · desktop e mobile" },
    { label: "Tipo", value: "Estudo autoral · 2024" },
    { label: "Entregas", value: "Benchmark, arquitetura da tela, UI, protótipo em React" },
  ],
  badge: "Exploração · Conteúdo de demonstração",
  transparency:
    "Estudo autoral. As aulas do protótipo (Tadao Ando, Stanley Kubrick e Lina Bo Bardi) são conteúdo de demonstração escrito para o player, não aulas reais. Os números em \"Como medir\" são metas de teste, não resultados.",
  nav: [
    { id: "resumo", label: "Resumo" },
    { id: "problema", label: "Problema" },
    { id: "benchmark", label: "Benchmark" },
    { id: "pessoas", label: "Pessoas" },
    { id: "enquadramento", label: "Enquadramento" },
    { id: "anatomia", label: "Anatomia da tela" },
    { id: "decisoes", label: "Decisões" },
    { id: "prototipo", label: "Protótipo" },
    { id: "estados", label: "Estados" },
    { id: "medir", label: "Como medir" },
    { id: "aprendizados", label: "Aprendizados" },
  ],
  tldr: [
    {
      label: "Problema",
      text: "Em aulas longas, cada referência citada vira uma pausa: sair da tela cheia, procurar na descrição, abrir outra aba, anotar em outro app. A cada ida e volta, a pessoa perde o fio da explicação.",
    },
    {
      label: "Solução",
      text: "O vídeo fica limpo à esquerda e um painel ao lado acompanha o minuto atual, com destaques, planta, capítulos, transcrição e notas. A barra de tempo vira um índice com marcadores.",
    },
    {
      label: "Meu papel",
      text: "Benchmark de players, enquadramento do problema, arquitetura da tela, sistema visual e protótipo funcional em React, com atalhos de teclado e exportação das notas.",
    },
    {
      label: "Como saberia que deu certo",
      text: "Mais consultas feitas sem pausar, menos tempo para achar um trecho na revisão e mais aulas terminadas com notas exportadas.",
    },
  ],
  problem: {
    eyebrow: "Problema",
    title: "Toda referência citada vira uma pausa",
    intro:
      "Players de vídeo foram feitos para assistir, não para estudar. Quando o professor cita uma planta, um link ou um dado, o caminho para consultar tira a pessoa da aula.",
    pauseTitle: "Anatomia de uma pausa",
    pause: [
      { step: "Professor cita uma planta ou um link" },
      { step: "Aluno pausa o vídeo", cost: "Pausa" },
      { step: "Sai da tela cheia para ver a descrição", cost: "Troca de contexto" },
      { step: "Abre o material em outra aba", cost: "Nova aba" },
      { step: "Anota num app separado, sem o minuto", cost: "Nota sem contexto" },
      { step: "Volta e procura onde parou", cost: "Perde o fio" },
    ],
    pauseNote: "Sequência montada a partir do benchmark e da minha própria rotina de estudo por vídeo, não de dados medidos.",
    insights: [
      { title: "Sair da tela cheia quebra o foco", body: "Cada vez que o aluno minimiza a aula para buscar um arquivo, cresce a chance de se perder em outras abas." },
      { title: "A barra de tempo esconde o conteúdo", body: "Sem marcações, achar uma explicação num vídeo de 1 hora vira tentativa e erro." },
      { title: "Nada deve cobrir a imagem", body: "Gráficos, links e textos funcionam melhor numa coluna ao lado do que por cima de quem fala." },
    ],
  },
  benchmark: {
    eyebrow: "Benchmark",
    title: "O que players conhecidos fazem bem, e onde o estudo quebra",
    intro: "Comparei quatro produtos de vídeo pelo mesmo critério: dá para consultar e anotar sem sair da aula?",
    cols: { product: "Produto", strong: "Ponto forte", breaks: "Onde o estudo quebra" },
    rows: [
      { product: "YouTube", strong: "Player rápido e familiar, com capítulos e transcrição.", breaks: "Links e materiais ficam na descrição, longe do vídeo, e a transcrição disputa espaço com o player." },
      { product: "Coursera", strong: "Transcrição sincronizada e estrutura de curso.", breaks: "Notas e materiais ficam numa área separada do vídeo." },
      { product: "Loom", strong: "Gravação rápida e comentários presos ao minuto.", breaks: "Feito para recados de trabalho, não para organizar material de estudo." },
      { product: "Masterclass", strong: "Produção de cinema e imersão.", breaks: "Experiência pensada para assistir, com pouco espaço para pesquisar e anotar." },
    ],
    takeaway: "Proposta do Frame: vídeo limpo à esquerda, painel vivo à direita e uma barra de tempo que funciona como índice.",
  },
  users: {
    eyebrow: "Pessoas",
    title: "Três jeitos de estudar com vídeo",
    intro: "Personas de proposta, construídas para cobrir os três usos que o player precisa atender: acompanhar, pesquisar e resumir.",
    labels: { moment: "Momento", need: "Precisa", pain: "Trava em" },
    personas: [
      { name: "Felipe, 24", role: "Estudante de cursos online", moment: "Aula de 40 minutos à noite, com caderno aberto.", need: "Consultar slides e links sem perder o raciocínio.", pain: "Pausar a cada referência e caçar links na descrição." },
      { name: "Marina, 36", role: "Arquiteta e pesquisadora", moment: "Revisão de uma palestra para um projeto.", need: "Achar o minuto exato em que o assunto aparece.", pain: "Barra de tempo que não mostra onde começa cada tema." },
      { name: "Kenzo, 52", role: "Professor e criador de conteúdo", moment: "Preparando resumo para os alunos.", need: "Marcar trechos com o minuto e exportar um resumo limpo.", pain: "Voltar o vídeo várias vezes para copiar trechos." },
    ],
  },
  framing: {
    eyebrow: "Enquadramento",
    title: "A pergunta e os princípios",
    hmw: "Como permitir que alguém consulte materiais e anote durante uma aula sem interromper o vídeo nem sair da tela?",
    principlesTitle: "Princípios de design",
    principles: [
      { title: "O vídeo nunca é coberto", body: "Material de apoio aparece ao lado. Sobre a imagem, só legenda e controles." },
      { title: "A barra de tempo é um índice", body: "Cada marcador tem nome e prévia. Navegar por assunto é mais rápido do que arrastar." },
      { title: "Anotar não custa uma pausa", body: "A nota guarda o minuto sozinha e pode ser feita sem tirar a mão do teclado." },
    ],
    hypothesesTitle: "Hipóteses e como eu testaria",
    hypotheses: [
      { hypothesis: "Um painel ao lado do vídeo reduz pausas para consultar material.", test: "Teste com 6 estudantes numa aula de 15 minutos: contar pausas no player comum e no Frame." },
      { hypothesis: "Marcadores com nome reduzem o tempo para achar um trecho.", test: "Tarefa de revisão: encontrar 3 explicações específicas, cronometrando barra comum vs. marcadores e busca na fala." },
      { hypothesis: "Notas com minuto automático aumentam a revisão depois da aula.", test: "Diário de uso de 1 semana: quantas aulas terminam com notas exportadas e consultadas depois." },
    ],
  },
  anatomy: {
    eyebrow: "Anatomia da tela",
    title: "Vídeo limpo, painel vivo, barra que indexa",
    intro: "A tela divide o trabalho: o vídeo continua sendo o protagonista e tudo o que é consulta mora no painel, sincronizado com o minuto atual.",
    pins: [
      { title: "Vídeo sem sobreposições", body: "Ocupa a maior área. Só legenda e controles ficam por cima." },
      { title: "Barra de tempo com marcadores", body: "Pontos com nome e prévia no hover. [ e ] pulam entre assuntos." },
      { title: "Painel sincronizado", body: "Abas Destaques, Planta, Capítulos, Fala, Opiniões e Notas. Muda sozinho com o minuto." },
      { title: "Nota com minuto", body: "B salva o momento atual. Exporta tudo em .md ao fim da aula." },
      { title: "Modo cinema", body: "C recolhe o painel quando a pessoa só quer assistir." },
    ],
    mobileTitle: "No celular",
    mobileBody: "O painel vira uma área abaixo do vídeo com as mesmas abas. O vídeo fica fixo no topo enquanto a pessoa rola o conteúdo.",
    tabs: ["Destaques", "Planta", "Capítulos", "Fala", "Opiniões", "Notas"],
  },
  decisions: {
    eyebrow: "Decisões de design",
    title: "O que escolhi e o que deixei de lado",
    intro: "Cada decisão veio com as alternativas que considerei e o custo de escolher.",
    labels: { problem: "Problema", choice: "Escolha", discarded: "Descartado", tradeoff: "Custo da escolha" },
    items: [
      {
        title: "Painel ao lado, não por cima",
        problem: "Pop-ups e cards sobre o vídeo cobrem a imagem e quase sempre levam a uma pausa.",
        choice: "Coluna lateral sincronizada com o minuto atual. O vídeo continua inteiro e o áudio não para.",
        discarded: "Cards sobrepostos (estilo anotação) e materiais só abaixo do player.",
        tradeoff: "O vídeo perde largura no desktop. Compensei com o modo cinema (C), que recolhe o painel.",
      },
      {
        title: "Marcadores com nome na barra de tempo",
        problem: "Num vídeo longo, achar uma explicação específica vira arrastar e torcer.",
        choice: "Cada momento importante vira um ponto na barra, com título e prévia. [ e ] navegam entre eles.",
        discarded: "Só uma lista de capítulos separada do player.",
        tradeoff: "Exige que alguém marque os momentos. No produto real, um rascunho automático pela transcrição, revisado pelo autor.",
      },
      {
        title: "Transcrição que leva ao minuto",
        problem: "A pessoa lembra de uma palavra, não do minuto em que ela foi dita.",
        choice: "Busca na fala com destaque do trecho. Clicou na frase, o vídeo vai para lá.",
        discarded: "Transcrição estática para leitura, sem ligação com o tempo.",
        tradeoff: "Depende de uma transcrição com marcação de tempo confiável.",
      },
      {
        title: "Nota que guarda o minuto sozinha",
        problem: "Alternar entre player e bloco de notas quebra a concentração e a nota perde o contexto.",
        choice: "Bloco de notas dentro do painel. Cada nota leva o minuto e vira um link de volta. Exporta em .md.",
        discarded: "Integração com apps de notas externos como primeira versão.",
        tradeoff: "As notas ficam presas ao Frame até a exportação. O .md resolve o básico sem integrações.",
      },
      {
        title: "Atalhos de teclado em primeiro plano",
        problem: "Quem estuda está com as mãos no teclado, anotando.",
        choice: "Atalhos para tocar, voltar 10 s, trocar de aba, marcar momento e modo cinema, com guia aberto pelo ?.",
        discarded: "Controles só por mouse, como na maioria dos players.",
        tradeoff: "Atalhos precisam ser descobertos. Por isso o guia ? e as dicas nos tooltips.",
      },
    ],
  },
  prototype: {
    eyebrow: "Protótipo",
    title: "Teste o player",
    intro: "Protótipo funcional em React com três aulas de demonstração. Use o mouse ou o teclado.",
    tryTitle: "Roteiro rápido",
    tries: [
      "Clique num marcador da barra de tempo e veja o painel mudar",
      "Abra a aba Fala e busque uma palavra para pular até ela",
      "Abra a planta e explore os pontos marcados",
      "Escreva uma nota e baixe o arquivo .md",
      "Troque para a vista Mobile ou Capítulos no topo do player",
    ],
    shortcutsTitle: "Atalhos",
    shortcuts: [
      { keys: ["Espaço"], action: "Tocar / pausar" },
      { keys: ["J", "L"], action: "Voltar / avançar 10 s" },
      { keys: ["[", "]"], action: "Marcador anterior / próximo" },
      { keys: ["1–6"], action: "Trocar aba do painel" },
      { keys: ["B"], action: "Marcar o momento" },
      { keys: ["C"], action: "Modo cinema" },
      { keys: ["?"], action: "Todos os atalhos" },
    ],
    note: "Clique no player antes de usar o teclado. O protótipo está em português.",
  },
  states: {
    eyebrow: "Estados",
    title: "Quando a aula foge do padrão",
    intro: "Os estados viram critérios de aceite para quem for construir.",
    cols: { state: "Estado", when: "Quando acontece", response: "Resposta do player" },
    items: [
      { state: "Aula sem material extra", when: "Vídeo sem plantas, links ou marcadores cadastrados.", response: "O painel recolhe e o vídeo ocupa a largura toda. Notas continuam disponíveis." },
      { state: "Modo cinema", when: "A pessoa só quer assistir.", response: "C ou o botão recolhem o painel. Marcadores continuam na barra." },
      { state: "Busca sem resultado", when: "A palavra não aparece na fala.", response: "Mostra que não encontrou, mantém o termo e sugere os capítulos mais próximos." },
      { state: "Nota vazia", when: "B pressionado sem texto.", response: "Salva o marcador com o título do momento atual, para completar depois." },
      { state: "Tela pequena", when: "Celular ou janela estreita.", response: "Painel desce para baixo do vídeo, com as mesmas abas e o vídeo fixo no topo." },
    ],
  },
  metrics: {
    eyebrow: "Como medir",
    title: "Metas para saber se funcionou",
    intro: "Metas para um teste comparativo com estudantes, não resultados.",
    targetLabel: "Meta",
    note: "Linha de base: as mesmas tarefas feitas num player comum.",
    items: [
      { metric: "Consultas sem pausar", target: "≥ 70%", how: "Parte das consultas a material feitas com o vídeo rodando." },
      { metric: "Tempo para achar um trecho", target: "−50%", how: "Tarefa de revisão com marcadores e busca, contra a barra comum." },
      { metric: "Aulas com notas exportadas", target: "≥ 40%", how: "Aulas concluídas em que a pessoa baixou o .md." },
      { metric: "Conclusão da aula", target: "+15 p.p.", how: "Aulas assistidas até o fim, comparado à linha de base." },
    ],
  },
  learnings: {
    eyebrow: "Aprendizados",
    title: "O que este estudo reforçou",
    items: [
      "Em produto de vídeo, o recurso extra serve a quem assiste em silêncio. Se disputa atenção com a imagem, atrapalha.",
      "Uma barra de tempo bem marcada vale mais do que qualquer recurso novo na hora de revisar.",
      "Prototipar em código foi o que mostrou os detalhes: sincronia do painel, foco do teclado e o que acontece em tela pequena.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Testar as três hipóteses com 6 estudantes",
      "Desenhar a visão do autor: como marcar momentos e anexar material",
      "Avaliar marcadores gerados automaticamente a partir da transcrição",
    ],
  },
  back: "Todos os projetos",
};

const en: FrameContent = {
  kicker: "Web · Video & learning",
  title: "Frame",
  subtitle:
    "A lesson player where reference material, transcript and notes follow the video, so people can study without pausing or opening other tabs.",
  meta: [
    { label: "Role", value: "Product Designer (end-to-end)" },
    { label: "Platform", value: "Web · desktop & mobile" },
    { label: "Type", value: "Independent study · 2024" },
    { label: "Deliverables", value: "Benchmark, screen architecture, UI, React prototype" },
  ],
  badge: "Exploration · Demo content",
  transparency:
    "Independent study. The prototype lessons (Tadao Ando, Stanley Kubrick and Lina Bo Bardi) are demo content written for the player, not real classes. Numbers under \"How to measure\" are test targets, not results.",
  nav: [
    { id: "resumo", label: "Summary" },
    { id: "problema", label: "Problem" },
    { id: "benchmark", label: "Benchmark" },
    { id: "pessoas", label: "People" },
    { id: "enquadramento", label: "Framing" },
    { id: "anatomia", label: "Screen anatomy" },
    { id: "decisoes", label: "Decisions" },
    { id: "prototipo", label: "Prototype" },
    { id: "estados", label: "States" },
    { id: "medir", label: "Measuring" },
    { id: "aprendizados", label: "Learnings" },
  ],
  tldr: [
    {
      label: "Problem",
      text: "In long lessons, every cited reference becomes a pause: leave fullscreen, dig through the description, open another tab, take notes elsewhere. Each round trip breaks the thread of the explanation.",
    },
    {
      label: "Solution",
      text: "The video stays clean on the left while a side panel follows the current minute with highlights, floor plan, chapters, transcript and notes. The timeline becomes an index of markers.",
    },
    {
      label: "My role",
      text: "Player benchmark, problem framing, screen architecture, visual system and a working React prototype with keyboard shortcuts and note export.",
    },
    {
      label: "How I'd know it worked",
      text: "More lookups made without pausing, less time to find a passage when reviewing and more lessons finished with exported notes.",
    },
  ],
  problem: {
    eyebrow: "Problem",
    title: "Every cited reference becomes a pause",
    intro:
      "Video players were built for watching, not studying. When the teacher mentions a floor plan, a link or a figure, the path to check it pulls people out of the lesson.",
    pauseTitle: "Anatomy of a pause",
    pause: [
      { step: "Teacher mentions a floor plan or a link" },
      { step: "Student pauses the video", cost: "Pause" },
      { step: "Leaves fullscreen to check the description", cost: "Context switch" },
      { step: "Opens the material in another tab", cost: "New tab" },
      { step: "Takes a note in a separate app, without the timestamp", cost: "Note without context" },
      { step: "Comes back and looks for where they stopped", cost: "Loses the thread" },
    ],
    pauseNote: "Sequence based on the benchmark and my own video study routine, not on measured data.",
    insights: [
      { title: "Leaving fullscreen breaks focus", body: "Every time a student minimizes the lesson to find a file, the odds of drifting into other tabs grow." },
      { title: "The timeline hides the content", body: "Without markers, finding an explanation in a 1-hour video is trial and error." },
      { title: "Nothing should cover the image", body: "Charts, links and text work better in a side column than on top of the speaker." },
    ],
  },
  benchmark: {
    eyebrow: "Benchmark",
    title: "What well-known players do well, and where studying breaks",
    intro: "I compared four video products against one question: can you look things up and take notes without leaving the lesson?",
    cols: { product: "Product", strong: "Strength", breaks: "Where studying breaks" },
    rows: [
      { product: "YouTube", strong: "Fast, familiar player with chapters and transcript.", breaks: "Links and materials live in the description, far from the video, and the transcript competes for space with the player." },
      { product: "Coursera", strong: "Synced transcript and course structure.", breaks: "Notes and materials sit in an area separate from the video." },
      { product: "Loom", strong: "Quick recording and timestamped comments.", breaks: "Built for work updates, not for organizing study material." },
      { product: "Masterclass", strong: "Cinematic production and immersion.", breaks: "Designed for watching, with little room to search and take notes." },
    ],
    takeaway: "Frame's proposal: a clean video on the left, a live panel on the right and a timeline that works as an index.",
  },
  users: {
    eyebrow: "People",
    title: "Three ways of studying with video",
    intro: "Proto-personas built to cover the three uses the player has to support: following along, searching and summarizing.",
    labels: { moment: "Moment", need: "Needs", pain: "Gets stuck on" },
    personas: [
      { name: "Felipe, 24", role: "Online course student", moment: "A 40-minute lesson at night, notebook open.", need: "Check slides and links without losing the train of thought.", pain: "Pausing at every reference and hunting links in the description." },
      { name: "Marina, 36", role: "Architect and researcher", moment: "Reviewing a talk for a project.", need: "Find the exact minute a topic comes up.", pain: "A timeline that doesn't show where each topic starts." },
      { name: "Kenzo, 52", role: "Teacher and content creator", moment: "Preparing a summary for students.", need: "Mark passages with timestamps and export a clean summary.", pain: "Rewinding over and over to copy passages." },
    ],
  },
  framing: {
    eyebrow: "Framing",
    title: "The question and the principles",
    hmw: "How might we let people check materials and take notes during a lesson without interrupting the video or leaving the screen?",
    principlesTitle: "Design principles",
    principles: [
      { title: "The video is never covered", body: "Reference material appears beside it. On top of the image, only captions and controls." },
      { title: "The timeline is an index", body: "Each marker has a name and a preview. Navigating by topic beats scrubbing." },
      { title: "Taking notes doesn't cost a pause", body: "Notes keep the timestamp on their own and can be taken without leaving the keyboard." },
    ],
    hypothesesTitle: "Hypotheses and how I'd test them",
    hypotheses: [
      { hypothesis: "A panel beside the video reduces pauses to check material.", test: "Test with 6 students on a 15-minute lesson: count pauses in a regular player vs. Frame." },
      { hypothesis: "Named markers cut the time to find a passage.", test: "Review task: find 3 specific explanations, timing the regular timeline vs. markers and transcript search." },
      { hypothesis: "Auto-timestamped notes increase review after the lesson.", test: "One-week usage diary: how many lessons end with exported notes that are opened later." },
    ],
  },
  anatomy: {
    eyebrow: "Screen anatomy",
    title: "Clean video, live panel, indexing timeline",
    intro: "The screen splits the work: the video stays the protagonist and everything you look up lives in the panel, synced with the current minute.",
    pins: [
      { title: "Video without overlays", body: "Takes the largest area. Only captions and controls sit on top." },
      { title: "Timeline with markers", body: "Named points with a preview on hover. [ and ] jump between topics." },
      { title: "Synced panel", body: "Highlights, Plan, Chapters, Transcript, Opinions and Notes tabs. It changes with the minute." },
      { title: "Timestamped notes", body: "B saves the current moment. Export everything as .md at the end." },
      { title: "Cinema mode", body: "C collapses the panel when people just want to watch." },
    ],
    mobileTitle: "On mobile",
    mobileBody: "The panel moves below the video with the same tabs. The video stays pinned to the top while people scroll the content.",
    tabs: ["Highlights", "Plan", "Chapters", "Transcript", "Opinions", "Notes"],
  },
  decisions: {
    eyebrow: "Design decisions",
    title: "What I chose and what I left out",
    intro: "Each decision came with the alternatives I considered and the cost of choosing.",
    labels: { problem: "Problem", choice: "Choice", discarded: "Discarded", tradeoff: "Trade-off" },
    items: [
      {
        title: "Panel beside, not on top",
        problem: "Pop-ups and cards over the video cover the image and almost always lead to a pause.",
        choice: "A side column synced with the current minute. The video stays whole and the audio keeps going.",
        discarded: "Overlaid cards (annotation style) and materials only below the player.",
        tradeoff: "The video loses width on desktop. Cinema mode (C) collapses the panel to compensate.",
      },
      {
        title: "Named markers on the timeline",
        problem: "In a long video, finding a specific explanation means scrubbing and hoping.",
        choice: "Each key moment becomes a point on the timeline with a title and preview. [ and ] move between them.",
        discarded: "Only a chapter list separate from the player.",
        tradeoff: "Someone has to mark the moments. In a real product, an automatic draft from the transcript, reviewed by the author.",
      },
      {
        title: "A transcript that jumps to the minute",
        problem: "People remember a word, not the minute it was said.",
        choice: "Transcript search with highlighted matches. Click a sentence and the video jumps there.",
        discarded: "A static transcript for reading, not linked to time.",
        tradeoff: "Depends on a reliable time-coded transcript.",
      },
      {
        title: "Notes that keep the timestamp",
        problem: "Switching between player and notepad breaks focus, and the note loses its context.",
        choice: "A notepad inside the panel. Each note carries the minute and links back to it. Exports as .md.",
        discarded: "Integrations with external note apps as a first version.",
        tradeoff: "Notes stay in Frame until exported. The .md covers the basics without integrations.",
      },
      {
        title: "Keyboard shortcuts up front",
        problem: "People studying have their hands on the keyboard, taking notes.",
        choice: "Shortcuts to play, rewind 10 s, switch tabs, mark a moment and toggle cinema mode, with a guide opened by ?.",
        discarded: "Mouse-only controls, like most players.",
        tradeoff: "Shortcuts must be discovered. Hence the ? guide and hints in tooltips.",
      },
    ],
  },
  prototype: {
    eyebrow: "Prototype",
    title: "Try the player",
    intro: "A working React prototype with three demo lessons. Use the mouse or the keyboard.",
    tryTitle: "Quick script",
    tries: [
      "Click a marker on the timeline and watch the panel change",
      "Open the Transcript tab and search for a word to jump to it",
      "Open the floor plan and explore the marked points",
      "Write a note and download the .md file",
      "Switch to the Mobile or Chapters view at the top of the player",
    ],
    shortcutsTitle: "Shortcuts",
    shortcuts: [
      { keys: ["Space"], action: "Play / pause" },
      { keys: ["J", "L"], action: "Back / forward 10 s" },
      { keys: ["[", "]"], action: "Previous / next marker" },
      { keys: ["1–6"], action: "Switch panel tab" },
      { keys: ["B"], action: "Mark the moment" },
      { keys: ["C"], action: "Cinema mode" },
      { keys: ["?"], action: "All shortcuts" },
    ],
    note: "Click the player before using the keyboard. The prototype UI is in Portuguese.",
  },
  states: {
    eyebrow: "States",
    title: "When a lesson breaks the pattern",
    intro: "These states become acceptance criteria for whoever builds it.",
    cols: { state: "State", when: "When it happens", response: "Player response" },
    items: [
      { state: "Lesson without extra material", when: "Video with no plans, links or markers.", response: "The panel collapses and the video takes the full width. Notes are still available." },
      { state: "Cinema mode", when: "People just want to watch.", response: "C or the button collapses the panel. Markers stay on the timeline." },
      { state: "Search with no results", when: "The word isn't in the transcript.", response: "Says nothing was found, keeps the term and suggests the closest chapters." },
      { state: "Empty note", when: "B pressed with no text.", response: "Saves the marker with the current moment's title, to complete later." },
      { state: "Small screen", when: "Phone or narrow window.", response: "The panel moves below the video, same tabs, with the video pinned on top." },
    ],
  },
  metrics: {
    eyebrow: "How to measure",
    title: "Targets to know if it worked",
    intro: "Targets for a comparative test with students, not results.",
    targetLabel: "Target",
    note: "Baseline: the same tasks done in a regular player.",
    items: [
      { metric: "Lookups without pausing", target: "≥ 70%", how: "Share of material lookups made with the video playing." },
      { metric: "Time to find a passage", target: "−50%", how: "Review task with markers and search, against a regular timeline." },
      { metric: "Lessons with exported notes", target: "≥ 40%", how: "Finished lessons where the person downloaded the .md." },
      { metric: "Lesson completion", target: "+15 pp", how: "Lessons watched to the end, compared to the baseline." },
    ],
  },
  learnings: {
    eyebrow: "Learnings",
    title: "What this study reinforced",
    items: [
      "In video products, extra features serve people watching in silence. If they compete with the image, they get in the way.",
      "A well-marked timeline is worth more than any new feature when it's time to review.",
      "Prototyping in code revealed the details: panel sync, keyboard focus and what happens on small screens.",
    ],
    nextTitle: "Next steps",
    next: [
      "Test the three hypotheses with 6 students",
      "Design the author view: how to mark moments and attach material",
      "Evaluate markers generated automatically from the transcript",
    ],
  },
  back: "All projects",
};

export const FRAME_CONTENT: Record<Locale, FrameContent> = { pt, en };
