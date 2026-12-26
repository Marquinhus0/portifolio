import type { Locale } from "@/context/LanguageContext";

/**
 * Frame: estudo autoral de um player de vídeo com o layout familiar do
 * YouTube e o que nele falta ou fica escondido. Sem ligação com o YouTube.
 * O vídeo do protótipo é simulado. Os números em "Como medir" são METAS.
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
    cols: { task: string; youtube: string; frame: string };
    rows: { task: string; youtube: string; frame: string }[];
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
    labels: { search: string; upNext: string; focus: string; comments: string };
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
  kicker: "Web · Vídeo",
  title: "Frame",
  subtitle:
    "O layout que todo mundo já conhece do YouTube, com o que nele falta ou fica escondido: capítulos com prévia, busca no que foi dito, notas com minuto, resumo e modo foco.",
  meta: [
    { label: "Papel", value: "Product Designer (end-to-end)" },
    { label: "Plataforma", value: "Web · desktop e mobile" },
    { label: "Tipo", value: "Estudo autoral · 2024" },
    { label: "Entregas", value: "Benchmark, arquitetura da tela, UI, protótipo em React" },
  ],
  badge: "Exploração · Vídeo simulado",
  transparency:
    "Estudo autoral, sem ligação com o YouTube. O vídeo do protótipo é simulado: imagens, canal, transcrição e comentários foram escritos para a demonstração. Os números em “Como medir” são metas de teste, não resultados.",
  nav: [
    { id: "resumo", label: "Resumo" },
    { id: "problema", label: "Problema" },
    { id: "benchmark", label: "YouTube × Frame" },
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
      text: "O YouTube é ótimo para assistir, mas ruim para usar o vídeo: achar um trecho, lembrar o que foi dito e anotar exigem arrastar a barra, abrir menus escondidos e sair do player.",
    },
    {
      label: "Solução",
      text: "Manter o layout familiar (vídeo, canal, descrição, comentários) e trocar a coluna de recomendações por um painel com Capítulos, Transcrição com busca, Notas e Resumo. Um modo foco esconde o resto.",
    },
    {
      label: "Meu papel",
      text: "Benchmark do YouTube, enquadramento do problema, arquitetura da tela, sistema visual e protótipo funcional em React, com atalhos de teclado e exportação das notas.",
    },
    {
      label: "Como saberia que deu certo",
      text: "Menos tempo para achar um trecho, mais notas por vídeo, mais vídeos assistidos até o fim e uma nota alta de facilidade de uso.",
    },
  ],
  problem: {
    eyebrow: "Problema",
    title: "Achar, lembrar e anotar: tudo fora do player",
    intro:
      "Quem volta a um vídeo quase nunca quer assistir tudo de novo. Quer um trecho, uma frase, um dado. No YouTube, esse caminho é longo e cheio de desvios.",
    pauseTitle: "Anatomia de uma revisão no YouTube",
    pause: [
      { step: "Lembra que o vídeo explicou algo útil" },
      { step: "Arrasta a barra tentando adivinhar o minuto", cost: "Tentativa e erro" },
      { step: "Abre a transcrição escondida na descrição", cost: "3 cliques" },
      { step: "Procura a palavra e volta para a barra de tempo", cost: "Fora do player" },
      { step: "Anota em outro app, sem o minuto", cost: "Nota sem contexto" },
      { step: "Uma recomendação puxa para outro vídeo", cost: "Distração" },
    ],
    pauseNote: "Sequência montada a partir do benchmark e da minha própria rotina com vídeos, não de dados medidos.",
    insights: [
      { title: "O layout funciona, o uso não", body: "Ninguém precisa aprender o YouTube. O atrito aparece quando a pessoa quer fazer algo além de assistir." },
      { title: "A barra de tempo é muda", body: "Capítulos existem, mas são finos e sem prévia clara. Achar um assunto num vídeo longo ainda é arrastar e torcer." },
      { title: "A coluna da direita trabalha para a plataforma", body: "O espaço mais nobre ao lado do vídeo serve para levar a pessoa a outro vídeo, não para ajudá-la neste." },
    ],
  },
  benchmark: {
    eyebrow: "YouTube × Frame",
    title: "O que o YouTube já faz bem, e o que falta",
    intro: "Usei o YouTube como referência de base, tarefa por tarefa. O critério: dá para fazer sem sair do player e sem perder o minuto?",
    cols: { task: "Tarefa", youtube: "No YouTube (2024)", frame: "No Frame" },
    rows: [
      { task: "Navegar por assunto", youtube: "Capítulos finos na barra; a lista fica na descrição.", frame: "Barra dividida em capítulos com nome e prévia, e uma aba com a lista e o progresso." },
      { task: "Achar uma fala", youtube: "Transcrição aberta pela descrição; a busca não aparece na barra de tempo.", frame: "Busca no que foi dito: destaca a palavra e marca cada ocorrência na barra." },
      { task: "Anotar", youtube: "Não existe. A pessoa anota em outro app, sem o minuto.", frame: "Nota com minuto automático, sem pausar, com exportação em .md." },
      { task: "Revisar rápido", youtube: "Assistir de novo ou ler comentários.", frame: "Resumo em tópicos, cada um levando ao minuto do assunto." },
      { task: "Assistir sem distração", youtube: "Recomendações e comentários sempre visíveis.", frame: "Modo foco esconde recomendações e comentários com um clique ou com F." },
    ],
    takeaway: "O Frame mantém o que as pessoas já sabem usar e muda só o que atrapalha usar o vídeo.",
  },
  users: {
    eyebrow: "Pessoas",
    title: "Três jeitos de usar um vídeo",
    intro: "Personas de proposta, construídas para cobrir os três usos que vão além de assistir: aprender, consultar e reaproveitar.",
    labels: { moment: "Momento", need: "Precisa", pain: "Trava em" },
    personas: [
      { name: "Felipe, 24", role: "Aprende com tutoriais", moment: "Vídeo de 20 minutos à noite, com o projeto aberto ao lado.", need: "Voltar ao passo exato quando trava.", pain: "Arrastar a barra para achar o trecho certo." },
      { name: "Marina, 36", role: "Arquiteta, assiste palestras", moment: "Revendo uma palestra para citar num projeto.", need: "Achar a frase exata e o minuto em que foi dita.", pain: "Transcrição escondida e longe da barra de tempo." },
      { name: "Kenzo, 52", role: "Professor", moment: "Preparando a aula da semana a partir de vídeos.", need: "Guardar trechos com o minuto e montar um resumo.", pain: "Copiar minutos à mão e perder o foco com recomendações." },
    ],
  },
  framing: {
    eyebrow: "Enquadramento",
    title: "A pergunta e os princípios",
    hmw: "Como manter o YouTube tão fácil quanto ele já é, mas útil para quem precisa achar, entender e guardar o que viu?",
    principlesTitle: "Princípios de design",
    principles: [
      { title: "Familiar primeiro", body: "Vídeo, canal, descrição e comentários no lugar de sempre. Ninguém precisa reaprender a tela." },
      { title: "O vídeo nunca é coberto", body: "Tudo o que é novo mora ao lado. Sobre a imagem, só legenda e controles." },
      { title: "Um clique ou uma tecla", body: "Cada função nova está a um clique, e quem prefere o teclado tem atalho para tudo." },
    ],
    hypothesesTitle: "Hipóteses e como eu testaria",
    hypotheses: [
      { hypothesis: "Capítulos com prévia e busca na fala reduzem o tempo para achar um trecho.", test: "Teste com 6 pessoas: encontrar 3 trechos específicos num vídeo de 12 minutos, cronometrando o YouTube e o Frame." },
      { hypothesis: "Anotar sem pausar aumenta o número de notas por vídeo.", test: "Diário de uso de 1 semana: notas criadas por vídeo e quantas foram abertas de novo depois." },
      { hypothesis: "O modo foco aumenta a quantidade de vídeos assistidos até o fim.", test: "Comparar a conclusão de vídeos longos com e sem modo foco ligado." },
    ],
  },
  anatomy: {
    eyebrow: "Anatomia da tela",
    title: "O mesmo YouTube, com outra coluna da direita",
    intro: "A estrutura é a que as pessoas já conhecem. A mudança está na barra de tempo e na coluna lateral, que deixa de recomendar e passa a ajudar.",
    pins: [
      { title: "Barra com capítulos", body: "A barra se divide em capítulos com nome. Passar o mouse mostra a prévia; [ e ] pulam entre eles." },
      { title: "Busca no que foi dito", body: "Digite uma palavra e cada ocorrência aparece em amarelo na barra e na transcrição." },
      { title: "Painel com 4 abas", body: "Capítulos, Transcrição, Notas e Resumo, no lugar onde o YouTube põe recomendações." },
      { title: "Nota com minuto", body: "N abre a nota. O vídeo continua e o minuto entra sozinho. Exporta tudo em .md." },
      { title: "Modo foco", body: "Esconde recomendações e comentários. O painel continua, porque ele ajuda a assistir." },
    ],
    mobileTitle: "No celular",
    mobileBody: "O vídeo fica no topo e o painel vem logo abaixo, antes dos comentários, com as mesmas quatro abas.",
    tabs: ["Capítulos", "Transcrição", "Notas", "Resumo"],
    labels: { search: "Buscar no que foi dito", upNext: "A seguir", focus: "Foco", comments: "Comentários" },
  },
  decisions: {
    eyebrow: "Decisões de design",
    title: "O que escolhi e o que deixei de lado",
    intro: "Cada decisão veio com as alternativas que considerei e o custo de escolher.",
    labels: { problem: "Problema", choice: "Escolha", discarded: "Descartado", tradeoff: "Custo da escolha" },
    items: [
      {
        title: "Manter o layout do YouTube",
        problem: "Uma tela totalmente nova obriga a pessoa a aprender tudo de novo, e o objetivo era ser fácil desde o primeiro uso.",
        choice: "Mesma estrutura: vídeo grande, título, canal, ações, descrição e comentários. O novo entra em pontos que a pessoa já olha.",
        discarded: "Um layout de estudo em três colunas, com notas fixas e vídeo menor.",
        tradeoff: "Menos espaço para surpreender visualmente. A diferença aparece no uso, não no primeiro olhar.",
      },
      {
        title: "Painel no lugar das recomendações",
        problem: "A coluna ao lado do vídeo é o espaço mais visto da tela e hoje serve para levar a pessoa embora.",
        choice: "Painel com Capítulos, Transcrição, Notas e Resumo no topo da coluna. Recomendações descem para “A seguir”.",
        discarded: "Painel em gaveta que abre por cima do vídeo.",
        tradeoff: "Recomendações perdem destaque. Num produto real, isso precisa ser equilibrado com a descoberta de vídeos.",
      },
      {
        title: "Busca que marca a barra",
        problem: "A pessoa lembra de uma palavra, não do minuto em que ela foi dita.",
        choice: "A busca destaca a palavra na transcrição e marca cada ocorrência na barra de tempo. Um clique leva ao trecho.",
        discarded: "Busca só em lista, sem relação visual com a barra.",
        tradeoff: "Depende de uma transcrição com marcação de tempo confiável.",
      },
      {
        title: "Nota sem pausar",
        problem: "Pausar para anotar quebra o ritmo; anotar em outro app perde o minuto.",
        choice: "Campo de nota no painel que guarda o minuto sozinho. O vídeo continua. Cada nota vira um losango na barra.",
        discarded: "Pausar automaticamente ao começar a digitar.",
        tradeoff: "Quem digita devagar pode perder o que vem a seguir. O atalho J (voltar 10 s) resolve.",
      },
      {
        title: "Modo foco em vez de remover distrações",
        problem: "Recomendações e comentários ajudam a descobrir vídeos, mas atrapalham quem quer terminar este.",
        choice: "Um botão (ou F) esconde recomendações e comentários e destaca o vídeo. Desliga do mesmo jeito.",
        discarded: "Tirar recomendações e comentários de vez.",
        tradeoff: "Mais um controle na tela. Ficou junto das ações que a pessoa já usa (curtir, salvar).",
      },
    ],
  },
  prototype: {
    eyebrow: "Protótipo",
    title: "Teste o Frame",
    intro: "Protótipo funcional em React com um vídeo simulado de 12 minutos. Use o toque, o mouse ou o teclado.",
    tryTitle: "Roteiro rápido",
    tries: [
      "Passe o mouse na barra de tempo e veja a prévia de cada capítulo",
      "Na aba Transcrição, busque “luz” e veja as marcas amarelas na barra",
      "Dê play, aperte N, escreva uma nota e tecle Enter sem pausar",
      "Abra o Resumo e clique num ponto para ir ao minuto",
      "Ligue o modo foco e veja o que sai da tela",
    ],
    shortcutsTitle: "Atalhos",
    shortcuts: [
      { keys: ["Espaço"], action: "Tocar / pausar" },
      { keys: ["J", "L"], action: "Voltar / avançar 10 s" },
      { keys: ["[", "]"], action: "Capítulo anterior / próximo" },
      { keys: ["N"], action: "Nova nota" },
      { keys: ["/"], action: "Buscar na fala" },
      { keys: ["F"], action: "Modo foco" },
      { keys: ["C"], action: "Legendas" },
    ],
    note: "Clique no player antes de usar o teclado. O vídeo é uma simulação com imagens por capítulo.",
  },
  states: {
    eyebrow: "Estados",
    title: "Quando o vídeo foge do padrão",
    intro: "Os estados viram critérios de aceite para quem for construir.",
    cols: { state: "Estado", when: "Quando acontece", response: "Resposta do Frame" },
    items: [
      { state: "Vídeo sem capítulos", when: "O autor não marcou capítulos.", response: "A barra fica inteira e a aba Capítulos sugere blocos a partir da transcrição, marcados como sugestão." },
      { state: "Vídeo sem transcrição", when: "Sem legenda nem transcrição disponível.", response: "Transcrição e busca ficam desativadas com o motivo. Notas e capítulos continuam." },
      { state: "Busca sem resultado", when: "A palavra não aparece na fala.", response: "Diz que não encontrou, mantém o termo e sugere procurar pelos capítulos." },
      { state: "Nota vazia", when: "Enter sem texto.", response: "Salva o minuto com o nome do capítulo atual, para completar depois." },
      { state: "Tela pequena", when: "Celular ou janela estreita.", response: "Painel logo abaixo do vídeo, antes dos comentários, com as mesmas abas." },
    ],
  },
  metrics: {
    eyebrow: "Como medir",
    title: "Metas para saber se funcionou",
    intro: "Metas para um teste comparativo com o YouTube, não resultados.",
    targetLabel: "Meta",
    note: "Linha de base: as mesmas tarefas feitas no YouTube.",
    items: [
      { metric: "Tempo para achar um trecho", target: "−50%", how: "Tarefa com 3 trechos específicos, Frame contra YouTube." },
      { metric: "Notas por vídeo", target: "≥ 3", how: "Média de notas criadas em vídeos acima de 10 minutos." },
      { metric: "Vídeos até o fim", target: "+15 p.p.", how: "Conclusão de vídeos longos com o modo foco disponível." },
      { metric: "Facilidade de uso (SUS)", target: "≥ 80", how: "Questionário padrão aplicado depois do teste." },
    ],
  },
  learnings: {
    eyebrow: "Aprendizados",
    title: "O que este estudo reforçou",
    items: [
      "Melhorar um produto conhecido é mais difícil do que criar um novo: cada mudança precisa caber no hábito que a pessoa já tem.",
      "A barra de tempo é a peça mais subestimada de um player. Dar nome e prévia aos trechos muda a forma de navegar.",
      "Prototipar em código mostrou detalhes que o desenho escondia: foco do teclado, rolagem da transcrição e o que acontece em tela pequena.",
    ],
    nextTitle: "Próximos passos",
    next: [
      "Testar as três hipóteses com 6 pessoas, comparando com o YouTube",
      "Desenhar a visão do criador: como marcar capítulos e revisar o resumo",
      "Avaliar capítulos e resumo gerados automaticamente a partir da transcrição",
    ],
  },
  back: "Todos os projetos",
};

const en: FrameContent = {
  kicker: "Web · Video",
  title: "Frame",
  subtitle:
    "The layout everyone already knows from YouTube, plus what it lacks or hides: chapters with previews, search inside what was said, timestamped notes, a summary and focus mode.",
  meta: [
    { label: "Role", value: "Product Designer (end-to-end)" },
    { label: "Platform", value: "Web · desktop and mobile" },
    { label: "Type", value: "Self-initiated study · 2024" },
    { label: "Deliverables", value: "Benchmark, screen architecture, UI, React prototype" },
  ],
  badge: "Exploration · Simulated video",
  transparency:
    "Self-initiated study, not affiliated with YouTube. The prototype video is simulated: images, channel, transcript and comments were written for the demo. Numbers under “How to measure” are test targets, not results.",
  nav: [
    { id: "resumo", label: "Summary" },
    { id: "problema", label: "Problem" },
    { id: "benchmark", label: "YouTube × Frame" },
    { id: "pessoas", label: "People" },
    { id: "enquadramento", label: "Framing" },
    { id: "anatomia", label: "Screen anatomy" },
    { id: "decisoes", label: "Decisions" },
    { id: "prototipo", label: "Prototype" },
    { id: "estados", label: "States" },
    { id: "medir", label: "How to measure" },
    { id: "aprendizados", label: "Learnings" },
  ],
  tldr: [
    {
      label: "Problem",
      text: "YouTube is great for watching but poor for using a video: finding a passage, recalling what was said and taking notes all mean scrubbing, opening hidden menus and leaving the player.",
    },
    {
      label: "Solution",
      text: "Keep the familiar layout (video, channel, description, comments) and swap the recommendations column for a panel with Chapters, searchable Transcript, Notes and Summary. Focus mode hides the rest.",
    },
    {
      label: "My role",
      text: "YouTube benchmark, problem framing, screen architecture, visual system and a working React prototype with keyboard shortcuts and note export.",
    },
    {
      label: "How I'd know it worked",
      text: "Less time to find a passage, more notes per video, more videos watched to the end and a high ease-of-use score.",
    },
  ],
  problem: {
    eyebrow: "Problem",
    title: "Find, recall, take notes: all outside the player",
    intro:
      "People who come back to a video rarely want to rewatch it all. They want a passage, a sentence, a fact. On YouTube that path is long and full of detours.",
    pauseTitle: "Anatomy of a YouTube review",
    pause: [
      { step: "Remembers the video explained something useful" },
      { step: "Scrubs the timeline guessing the minute", cost: "Trial and error" },
      { step: "Opens the transcript hidden in the description", cost: "3 clicks" },
      { step: "Looks for the word, then goes back to the timeline", cost: "Outside the player" },
      { step: "Takes notes in another app, without the minute", cost: "Note without context" },
      { step: "A recommendation pulls them to another video", cost: "Distraction" },
    ],
    pauseNote: "Sequence built from the benchmark and my own routine with videos, not measured data.",
    insights: [
      { title: "The layout works, the use doesn't", body: "Nobody needs to learn YouTube. Friction appears when people want to do more than watch." },
      { title: "The timeline is mute", body: "Chapters exist, but they're thin and lack a clear preview. Finding a topic in a long video is still scrub and hope." },
      { title: "The right column works for the platform", body: "The prime space next to the video is used to send people elsewhere, not to help them with this video." },
    ],
  },
  benchmark: {
    eyebrow: "YouTube × Frame",
    title: "What YouTube already does well, and what's missing",
    intro: "I used YouTube as the baseline, task by task. The test: can you do it without leaving the player or losing the minute?",
    cols: { task: "Task", youtube: "On YouTube (2024)", frame: "On Frame" },
    rows: [
      { task: "Navigate by topic", youtube: "Thin chapters on the bar; the list lives in the description.", frame: "Timeline split into named chapters with preview, plus a tab with the list and progress." },
      { task: "Find a quote", youtube: "Transcript opened from the description; search doesn't show on the timeline.", frame: "Search what was said: highlights the word and marks each hit on the timeline." },
      { task: "Take notes", youtube: "Doesn't exist. People use another app, without the minute.", frame: "Note with automatic timestamp, no pausing, exported as .md." },
      { task: "Quick review", youtube: "Rewatch or read the comments.", frame: "Topic summary, each point jumping to its minute." },
      { task: "Watch without distraction", youtube: "Recommendations and comments always visible.", frame: "Focus mode hides recommendations and comments with one click or F." },
    ],
    takeaway: "Frame keeps what people already know how to use and changes only what gets in the way of using the video.",
  },
  users: {
    eyebrow: "People",
    title: "Three ways to use a video",
    intro: "Proposal personas, built to cover the three uses that go beyond watching: learning, looking things up and reusing.",
    labels: { moment: "Moment", need: "Needs", pain: "Stuck on" },
    personas: [
      { name: "Felipe, 24", role: "Learns from tutorials", moment: "A 20-minute video at night, with the project open beside it.", need: "Go back to the exact step when stuck.", pain: "Scrubbing the bar to find the right passage." },
      { name: "Marina, 36", role: "Architect, watches talks", moment: "Reviewing a talk to quote in a project.", need: "Find the exact sentence and the minute it was said.", pain: "Transcript hidden and far from the timeline." },
      { name: "Kenzo, 52", role: "Teacher", moment: "Preparing the week's class from videos.", need: "Save passages with the minute and build a summary.", pain: "Copying minutes by hand and losing focus to recommendations." },
    ],
  },
  framing: {
    eyebrow: "Framing",
    title: "The question and the principles",
    hmw: "How might we keep YouTube as easy as it already is, but useful for people who need to find, understand and keep what they watched?",
    principlesTitle: "Design principles",
    principles: [
      { title: "Familiar first", body: "Video, channel, description and comments where they always are. Nobody has to relearn the screen." },
      { title: "The video is never covered", body: "Everything new lives beside it. On top of the image, only captions and controls." },
      { title: "One click or one key", body: "Every new feature is one click away, and keyboard users have a shortcut for everything." },
    ],
    hypothesesTitle: "Hypotheses and how I'd test them",
    hypotheses: [
      { hypothesis: "Chapters with preview and transcript search cut the time to find a passage.", test: "Test with 6 people: find 3 specific passages in a 12-minute video, timing YouTube and Frame." },
      { hypothesis: "Taking notes without pausing increases notes per video.", test: "1-week diary study: notes created per video and how many were reopened later." },
      { hypothesis: "Focus mode increases videos watched to the end.", test: "Compare completion of long videos with and without focus mode on." },
    ],
  },
  anatomy: {
    eyebrow: "Screen anatomy",
    title: "The same YouTube, with a different right column",
    intro: "The structure is the one people already know. The change is in the timeline and the side column, which stops recommending and starts helping.",
    pins: [
      { title: "Chaptered timeline", body: "The bar splits into named chapters. Hover shows a preview; [ and ] jump between them." },
      { title: "Search what was said", body: "Type a word and every hit shows up in yellow on the bar and in the transcript." },
      { title: "4-tab panel", body: "Chapters, Transcript, Notes and Summary, where YouTube puts recommendations." },
      { title: "Timestamped note", body: "N opens a note. The video keeps going and the minute is added for you. Export everything as .md." },
      { title: "Focus mode", body: "Hides recommendations and comments. The panel stays, because it helps you watch." },
    ],
    mobileTitle: "On mobile",
    mobileBody: "The video stays on top and the panel comes right below it, before the comments, with the same four tabs.",
    tabs: ["Chapters", "Transcript", "Notes", "Summary"],
    labels: { search: "Search what was said", upNext: "Up next", focus: "Focus", comments: "Comments" },
  },
  decisions: {
    eyebrow: "Design decisions",
    title: "What I chose and what I left out",
    intro: "Each decision came with the alternatives I considered and the cost of choosing.",
    labels: { problem: "Problem", choice: "Choice", discarded: "Discarded", tradeoff: "Trade-off" },
    items: [
      {
        title: "Keep the YouTube layout",
        problem: "A brand-new screen forces people to relearn everything, and the goal was to be easy from the first use.",
        choice: "Same structure: big video, title, channel, actions, description and comments. What's new lands where people already look.",
        discarded: "A three-column study layout with fixed notes and a smaller video.",
        tradeoff: "Less room for visual surprise. The difference shows in use, not at first glance.",
      },
      {
        title: "Panel instead of recommendations",
        problem: "The column next to the video is the most viewed space on screen and today it's used to send people away.",
        choice: "A panel with Chapters, Transcript, Notes and Summary at the top of the column. Recommendations move down to “Up next”.",
        discarded: "A drawer panel opening over the video.",
        tradeoff: "Recommendations lose prominence. In a real product this must be balanced with video discovery.",
      },
      {
        title: "Search that marks the timeline",
        problem: "People remember a word, not the minute it was said.",
        choice: "Search highlights the word in the transcript and marks each hit on the timeline. One click goes there.",
        discarded: "List-only search with no visual link to the bar.",
        tradeoff: "Depends on a transcript with reliable timestamps.",
      },
      {
        title: "Notes without pausing",
        problem: "Pausing to write breaks the flow; writing in another app loses the minute.",
        choice: "A note field in the panel that saves the minute by itself. The video keeps going. Each note becomes a diamond on the bar.",
        discarded: "Auto-pausing when typing starts.",
        tradeoff: "Slow typists may miss what comes next. The J shortcut (back 10 s) covers it.",
      },
      {
        title: "Focus mode instead of removing distractions",
        problem: "Recommendations and comments help discovery but get in the way of finishing this video.",
        choice: "One button (or F) hides recommendations and comments and highlights the video. Turns off the same way.",
        discarded: "Removing recommendations and comments for good.",
        tradeoff: "One more control on screen. It sits with the actions people already use (like, save).",
      },
    ],
  },
  prototype: {
    eyebrow: "Prototype",
    title: "Try Frame",
    intro: "Working React prototype with a simulated 12-minute video. Use touch, mouse or keyboard.",
    tryTitle: "Quick script",
    tries: [
      "Hover the timeline and see each chapter's preview",
      "In the Transcript tab, search “light” and see the yellow marks on the bar",
      "Press play, hit N, write a note and press Enter without pausing",
      "Open the Summary and click a point to jump to its minute",
      "Turn on focus mode and see what leaves the screen",
    ],
    shortcutsTitle: "Shortcuts",
    shortcuts: [
      { keys: ["Space"], action: "Play / pause" },
      { keys: ["J", "L"], action: "Back / forward 10 s" },
      { keys: ["[", "]"], action: "Previous / next chapter" },
      { keys: ["N"], action: "New note" },
      { keys: ["/"], action: "Search the transcript" },
      { keys: ["F"], action: "Focus mode" },
      { keys: ["C"], action: "Captions" },
    ],
    note: "Click the player before using the keyboard. The video is a simulation with one image per chapter.",
  },
  states: {
    eyebrow: "States",
    title: "When the video breaks the pattern",
    intro: "States become acceptance criteria for whoever builds it.",
    cols: { state: "State", when: "When it happens", response: "Frame's response" },
    items: [
      { state: "Video without chapters", when: "The creator didn't add chapters.", response: "The bar stays whole and the Chapters tab suggests blocks from the transcript, labeled as suggestions." },
      { state: "Video without transcript", when: "No captions or transcript available.", response: "Transcript and search are disabled with the reason. Notes and chapters still work." },
      { state: "Search with no results", when: "The word isn't in the speech.", response: "Says nothing was found, keeps the term and suggests browsing the chapters." },
      { state: "Empty note", when: "Enter with no text.", response: "Saves the minute with the current chapter's name, to complete later." },
      { state: "Small screen", when: "Phone or narrow window.", response: "Panel right below the video, before the comments, with the same tabs." },
    ],
  },
  metrics: {
    eyebrow: "How to measure",
    title: "Targets to know if it worked",
    intro: "Targets for a comparative test against YouTube, not results.",
    targetLabel: "Target",
    note: "Baseline: the same tasks done on YouTube.",
    items: [
      { metric: "Time to find a passage", target: "−50%", how: "Task with 3 specific passages, Frame vs. YouTube." },
      { metric: "Notes per video", target: "≥ 3", how: "Average notes created on videos over 10 minutes." },
      { metric: "Videos finished", target: "+15 p.p.", how: "Completion of long videos with focus mode available." },
      { metric: "Ease of use (SUS)", target: "≥ 80", how: "Standard questionnaire after the test." },
    ],
  },
  learnings: {
    eyebrow: "Learnings",
    title: "What this study reinforced",
    items: [
      "Improving a known product is harder than creating a new one: every change has to fit a habit people already have.",
      "The timeline is the most underrated part of a player. Naming and previewing passages changes how people navigate.",
      "Prototyping in code revealed details the mockups hid: keyboard focus, transcript scrolling and what happens on small screens.",
    ],
    nextTitle: "Next steps",
    next: [
      "Test the three hypotheses with 6 people, compared with YouTube",
      "Design the creator side: adding chapters and reviewing the summary",
      "Evaluate chapters and summary generated automatically from the transcript",
    ],
  },
  back: "All projects",
};

export const FRAME_CONTENT: Record<Locale, FrameContent> = { pt, en };
