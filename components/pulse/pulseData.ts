import type { Locale } from "@/context/LanguageContext";

/**
 * Conteúdo simulado do protótipo Pulse. Pessoas, comunidades e posts
 * foram escritos para a demonstração.
 */

type L = Record<Locale, string>;

export interface Topic {
  id: string;
  label: L;
  emoji: string;
}

export interface Community {
  id: string;
  topic: string;
  name: string;
  members: string;
  purpose: L;
  rules: L[];
  color: string;
}

export interface Reply {
  author: string;
  text: L;
  useful: number;
  best?: boolean;
}

export interface Post {
  id: string;
  community: string;
  author: string;
  handle: string;
  initial: string;
  color: string;
  when: L;
  kind: "conversa" | "pergunta" | "enquete" | "link";
  title: L;
  body: L;
  useful: number;
  replies: Reply[];
  poll?: { options: L[]; votes: number[] };
}

export const TOPICS: Topic[] = [
  { id: "design", label: { pt: "Design", en: "Design" }, emoji: "✏️" },
  { id: "arquitetura", label: { pt: "Arquitetura", en: "Architecture" }, emoji: "🏛️" },
  { id: "fotografia", label: { pt: "Fotografia", en: "Photography" }, emoji: "📷" },
  { id: "musica", label: { pt: "Música", en: "Music" }, emoji: "🎧" },
  { id: "tecnologia", label: { pt: "Tecnologia", en: "Technology" }, emoji: "💻" },
  { id: "cinema", label: { pt: "Cinema", en: "Film" }, emoji: "🎬" },
  { id: "livros", label: { pt: "Livros", en: "Books" }, emoji: "📚" },
  { id: "culinaria", label: { pt: "Culinária", en: "Cooking" }, emoji: "🍳" },
];

export const COMMUNITIES: Community[] = [
  {
    id: "tipografia",
    topic: "design",
    name: "Tipografia BR",
    members: "12,4 mil",
    color: "#6D5DF5",
    purpose: {
      pt: "Conversas sobre fontes, leitura e composição de texto. Mostre o trabalho e explique a escolha.",
      en: "Conversations about typefaces, reading and text layout. Show the work and explain the choice.",
    },
    rules: [
      { pt: "Mostre o contexto: onde a fonte vai ser usada", en: "Show the context: where the type will be used" },
      { pt: "Crítica ao trabalho, nunca à pessoa", en: "Critique the work, never the person" },
      { pt: "Links sempre com uma frase explicando", en: "Links always with a sentence explaining them" },
    ],
  },
  {
    id: "rua",
    topic: "fotografia",
    name: "Fotografia de rua",
    members: "8,1 mil",
    color: "#E8590C",
    purpose: {
      pt: "Fotos de rua com a história por trás. Equipamento importa menos que o olhar.",
      en: "Street photos with the story behind them. Gear matters less than the eye.",
    },
    rules: [
      { pt: "Uma foto por post, com legenda", en: "One photo per post, with a caption" },
      { pt: "Respeite quem aparece na foto", en: "Respect the people in the photo" },
      { pt: "Peça crítica só se quiser receber", en: "Ask for critique only if you want it" },
    ],
  },
  {
    id: "arq-br",
    topic: "arquitetura",
    name: "Arquitetura brasileira",
    members: "15,7 mil",
    color: "#0E8F73",
    purpose: {
      pt: "Obras, histórias e visitas a projetos brasileiros, do modernismo ao contemporâneo.",
      en: "Buildings, stories and visits to Brazilian projects, from modernism to today.",
    },
    rules: [
      { pt: "Cite o autor e o ano da obra", en: "Credit the architect and the year" },
      { pt: "Fotos próprias ou com fonte", en: "Your own photos or with a source" },
      { pt: "Sem anúncios de imóveis", en: "No real-estate ads" },
    ],
  },
  {
    id: "synth",
    topic: "musica",
    name: "Sintetizadores",
    members: "5,3 mil",
    color: "#D6336C",
    purpose: {
      pt: "Timbres, patches e gravações caseiras. Iniciantes são bem-vindos.",
      en: "Sounds, patches and home recordings. Beginners welcome.",
    },
    rules: [
      { pt: "Compartilhe o patch quando puder", en: "Share the patch when you can" },
      { pt: "Pergunta básica também é pergunta", en: "Basic questions are welcome" },
      { pt: "Venda só no canal de classificados", en: "Selling only in the classifieds channel" },
    ],
  },
  {
    id: "leitores",
    topic: "livros",
    name: "Leitores lentos",
    members: "9,9 mil",
    color: "#1683E8",
    purpose: {
      pt: "Um livro por mês, lido devagar e conversado com calma.",
      en: "One book a month, read slowly and discussed calmly.",
    },
    rules: [
      { pt: "Avise antes de spoilers", en: "Warn before spoilers" },
      { pt: "Opiniões com trechos do livro", en: "Opinions backed by passages" },
      { pt: "Sem pressa para responder", en: "No rush to reply" },
    ],
  },
];

export const POSTS: Post[] = [
  {
    id: "p1",
    community: "tipografia",
    author: "Lia Moreira",
    handle: "@liamoreira",
    initial: "L",
    color: "#6D5DF5",
    when: { pt: "há 2 h", en: "2h ago" },
    kind: "pergunta",
    title: {
      pt: "Serifa ou sem serifa para textos longos no celular?",
      en: "Serif or sans serif for long reading on mobile?",
    },
    body: {
      pt: "Estou desenhando um app de leitura e fiz dois testes. A serifada parece mais calma, mas a sem serifa ficou mais nítida em telas pequenas. Como vocês decidem?",
      en: "I'm designing a reading app and ran two tests. The serif feels calmer, but the sans looked sharper on small screens. How do you decide?",
    },
    useful: 48,
    replies: [
      {
        author: "Caio Nunes",
        best: true,
        useful: 31,
        text: {
          pt: "Teste com o texto real, no tamanho real. Em 17px com entrelinha 1.5 as duas funcionam; o que decide é o peso e a altura-x.",
          en: "Test with the real text at the real size. At 17px with 1.5 line height both work; weight and x-height decide it.",
        },
      },
      {
        author: "Bia Torres",
        useful: 12,
        text: {
          pt: "Eu iria de serifada com altura-x generosa. Leitura longa pede ritmo.",
          en: "I'd go with a serif with a generous x-height. Long reading needs rhythm.",
        },
      },
    ],
  },
  {
    id: "p2",
    community: "arq-br",
    author: "Rafael Prado",
    handle: "@rafaprado",
    initial: "R",
    color: "#0E8F73",
    when: { pt: "há 4 h", en: "4h ago" },
    kind: "conversa",
    title: {
      pt: "Visitei o Sesc Pompeia pela primeira vez",
      en: "I visited Sesc Pompeia for the first time",
    },
    body: {
      pt: "As passarelas de concreto entre as torres são ainda mais bonitas ao vivo. O que mais me marcou foi como a fábrica antiga virou praça.",
      en: "The concrete walkways between the towers are even better in person. What struck me most was how the old factory became a public square.",
    },
    useful: 92,
    replies: [
      {
        author: "Ana Souza",
        best: true,
        useful: 40,
        text: {
          pt: "Vale voltar num sábado: a rua interna cheia de gente mostra o projeto funcionando.",
          en: "Go back on a Saturday: the inner street full of people shows the project at work.",
        },
      },
    ],
  },
  {
    id: "p3",
    community: "synth",
    author: "Theo Lima",
    handle: "@theolima",
    initial: "T",
    color: "#D6336C",
    when: { pt: "há 6 h", en: "6h ago" },
    kind: "enquete",
    title: {
      pt: "Primeiro sintetizador: o que vocês recomendam?",
      en: "First synth: what do you recommend?",
    },
    body: {
      pt: "Orçamento curto, quero aprender síntese do zero.",
      en: "Tight budget, I want to learn synthesis from scratch.",
    },
    useful: 27,
    replies: [],
    poll: {
      options: [
        { pt: "Um analógico simples", en: "A simple analog" },
        { pt: "Um app no celular primeiro", en: "A phone app first" },
        { pt: "Um modular pequeno", en: "A small modular" },
      ],
      votes: [54, 31, 15],
    },
  },
  {
    id: "p4",
    community: "rua",
    author: "Joana Reis",
    handle: "@joanareis",
    initial: "J",
    color: "#E8590C",
    when: { pt: "ontem", en: "yesterday" },
    kind: "conversa",
    title: {
      pt: "A luz das 17h no centro de São Paulo",
      en: "The 5pm light in downtown São Paulo",
    },
    body: {
      pt: "Fiquei uma hora na mesma esquina esperando a sombra do prédio cruzar a faixa. Valeu cada minuto.",
      en: "I spent an hour on the same corner waiting for the building's shadow to cross the crosswalk. Worth every minute.",
    },
    useful: 64,
    replies: [
      {
        author: "Miguel Alves",
        useful: 9,
        text: {
          pt: "Paciência é metade da foto de rua. Mostra o resultado!",
          en: "Patience is half of street photography. Show us the result!",
        },
      },
    ],
  },
  {
    id: "p5",
    community: "leitores",
    author: "Clara Dias",
    handle: "@claradias",
    initial: "C",
    color: "#1683E8",
    when: { pt: "ontem", en: "yesterday" },
    kind: "conversa",
    title: {
      pt: "Livro de dezembro: \"A hora da estrela\"",
      en: "December book: \"The Hour of the Star\"",
    },
    body: {
      pt: "Começamos dia 5. Leitura de 20 páginas por semana e conversa aos domingos. Quem vem?",
      en: "We start on the 5th. 20 pages a week and a chat on Sundays. Who's in?",
    },
    useful: 51,
    replies: [],
  },
  {
    id: "p6",
    community: "tipografia",
    author: "Caio Nunes",
    handle: "@caionunes",
    initial: "C",
    color: "#6D5DF5",
    when: { pt: "há 2 dias", en: "2 days ago" },
    kind: "link",
    title: {
      pt: "Guia gratuito de pares tipográficos em português",
      en: "Free guide to type pairings in Portuguese",
    },
    body: {
      pt: "Montei uma lista com 20 combinações testadas com acentos e cedilha. Ainda faltam fontes variáveis.",
      en: "I put together 20 pairings tested with Portuguese accents. Variable fonts still missing.",
    },
    useful: 113,
    replies: [],
  },
];

export const ME = { name: "Marina", initial: "M" };

export const topicOf = (communityId: string) => COMMUNITIES.find((c) => c.id === communityId)?.topic ?? "";
export const community = (id: string) => COMMUNITIES.find((c) => c.id === id)!;
export const topic = (id: string) => TOPICS.find((t) => t.id === id)!;
