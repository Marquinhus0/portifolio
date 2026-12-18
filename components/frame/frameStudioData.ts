import type { Locale } from "@/context/LanguageContext";

/**
 * Vídeo simulado do protótipo Frame. Imagens, transcrição, canal e
 * comentários foram escritos para a demonstração.
 */

type L = Record<Locale, string>;

export interface StudioChapter {
  start: number;
  title: L;
  image: string;
}

export interface StudioLine {
  start: number;
  text: L;
}

export const STUDIO_VIDEO = {
  duration: 720,
  title: {
    pt: "Como a luz desenha um espaço: 3 exemplos para levar para casa",
    en: "How light shapes a space: 3 examples to take home",
  } as L,
  channel: "Estúdio Vão",
  subscribers: { pt: "182 mil inscritos", en: "182K subscribers" } as L,
  views: { pt: "48 mil visualizações · há 3 dias", en: "48K views · 3 days ago" } as L,
  likes: { pt: "2,4 mil", en: "2.4K" } as L,
  description: {
    pt: "Luz natural não serve só para enxergar. Neste vídeo vemos como ela guia o caminho, como cada material muda o clima de um cômodo e o que dá para aplicar em casa sem obra.",
    en: "Daylight is not just for seeing. In this video we look at how it guides movement, how each material changes the mood of a room, and what you can apply at home without renovating.",
  } as L,
};

export const STUDIO_CHAPTERS: StudioChapter[] = [
  { start: 0, title: { pt: "Abertura", en: "Intro" }, image: "/cases/frame-ch-1.jpg" },
  { start: 90, title: { pt: "O que a luz faz num espaço", en: "What light does to a space" }, image: "/cases/frame-ch-2.jpg" },
  { start: 200, title: { pt: "A cruz de luz de Tadao Ando", en: "Tadao Ando's cross of light" }, image: "/cases/frame-ch-3.jpg" },
  { start: 340, title: { pt: "Luz e material", en: "Light and material" }, image: "/cases/frame-ch-4.jpg" },
  { start: 490, title: { pt: "Como levar para casa", en: "Bringing it home" }, image: "/cases/frame-ch-5.jpg" },
  { start: 630, title: { pt: "Resumo", en: "Recap" }, image: "/cases/frame-ch-6.jpg" },
];

export const STUDIO_TRANSCRIPT: StudioLine[] = [
  { start: 0, text: { pt: "Oi, aqui é a Ana, do Estúdio Vão.", en: "Hi, this is Ana from Estúdio Vão." } },
  { start: 12, text: { pt: "Hoje a conversa é sobre como a luz desenha um espaço.", en: "Today we're talking about how light shapes a space." } },
  { start: 40, text: { pt: "Vamos ver três exemplos e o que dá para levar para a sua casa.", en: "We'll look at three examples and what you can take home." } },
  { start: 90, text: { pt: "Luz natural não serve só para enxergar: ela organiza o caminho de quem entra.", en: "Daylight is not just for seeing: it organizes the path of whoever walks in." } },
  { start: 125, text: { pt: "Uma janela alta puxa o olhar para cima; uma janela baixa convida a sentar.", en: "A high window pulls your gaze up; a low window invites you to sit." } },
  { start: 160, text: { pt: "Repare como a sombra também é parte do projeto.", en: "Notice how shadow is part of the design too." } },
  { start: 200, text: { pt: "Em 1989, Tadao Ando abriu uma fenda em cruz numa parede de concreto.", en: "In 1989, Tadao Ando cut a cross-shaped slit into a concrete wall." } },
  { start: 235, text: { pt: "A igreja não tem nenhum enfeite: a cruz é feita só de luz.", en: "The church has no ornament at all: the cross is made of light alone." } },
  { start: 275, text: { pt: "Ao longo do dia, a cruz muda de intensidade e de posição no piso.", en: "Throughout the day, the cross changes intensity and moves across the floor." } },
  { start: 340, text: { pt: "O material decide como a luz se comporta.", en: "The material decides how light behaves." } },
  { start: 370, text: { pt: "Concreto liso espalha a luz devagar; madeira deixa tudo mais quente.", en: "Smooth concrete spreads light slowly; wood makes everything warmer." } },
  { start: 420, text: { pt: "Vidro fosco transforma o sol direto numa luz difusa e calma.", en: "Frosted glass turns direct sun into soft, calm light." } },
  { start: 490, text: { pt: "Na sua casa, comece observando onde o sol bate em cada horário.", en: "At home, start by noticing where the sun lands at each time of day." } },
  { start: 525, text: { pt: "Cortinas leves e superfícies claras multiplicam a luz que você já tem.", en: "Sheer curtains and light surfaces multiply the light you already have." } },
  { start: 570, text: { pt: "Um espelho na parede oposta à janela pode dobrar a claridade de um cômodo.", en: "A mirror opposite the window can double the brightness of a room." } },
  { start: 630, text: { pt: "Resumindo: a luz guia, o material dá o tom e a sombra cria profundidade.", en: "To sum up: light guides, material sets the tone and shadow creates depth." } },
  { start: 680, text: { pt: "Se ajudou, salve o vídeo e me conte nos comentários qual exemplo você quer ver.", en: "If this helped, save the video and tell me in the comments which example you want next." } },
];

export const STUDIO_SUMMARY: StudioLine[] = [
  { start: 90, text: { pt: "A luz organiza o caminho e a postura de quem usa o espaço.", en: "Light organizes movement and posture in a space." } },
  { start: 200, text: { pt: "Na Igreja da Luz, a cruz é só ausência de concreto.", en: "In the Church of the Light, the cross is simply missing concrete." } },
  { start: 340, text: { pt: "Cada material espalha a luz de um jeito: concreto, madeira, vidro fosco.", en: "Each material spreads light differently: concrete, wood, frosted glass." } },
  { start: 490, text: { pt: "Em casa: observe o sol, use superfícies claras e espelhos.", en: "At home: watch the sun, use light surfaces and mirrors." } },
];

export const STUDIO_COMMENTS = [
  { author: "Marina Lopes", initial: "M", color: "#3DDBB0", when: { pt: "há 2 dias", en: "2 days ago" } as L, likes: 128, text: { pt: "Em 03:20 a explicação da cruz ficou perfeita. Já salvei nas minhas notas.", en: "At 03:20 the cross explanation is perfect. Already saved it to my notes." } as L },
  { author: "Felipe R.", initial: "F", color: "#FF5352", when: { pt: "há 1 dia", en: "1 day ago" } as L, likes: 41, text: { pt: "Alguém sabe qual vidro ela comenta em 07:00?", en: "Does anyone know which glass she mentions at 07:00?" } as L },
  { author: "Kenzo Ito", initial: "K", color: "#8B7CF6", when: { pt: "há 5 horas", en: "5 hours ago" } as L, likes: 17, text: { pt: "Usei o resumo para montar minha aula de sexta. Economizou um tempo enorme.", en: "Used the summary to build my Friday class. Saved me a ton of time." } as L },
];

export const STUDIO_RECOMMENDED = [
  { title: { pt: "O vão livre do MASP explicado em 8 minutos", en: "MASP's free span explained in 8 minutes" } as L, channel: "Estúdio Vão", meta: { pt: "21 mil · há 2 semanas", en: "21K · 2 weeks ago" } as L, duration: "8:14", image: "/cases/frame-lesson-bobardi.jpg" },
  { title: { pt: "Simetria no cinema: o corredor perfeito", en: "Symmetry in film: the perfect corridor" } as L, channel: "Plano Geral", meta: { pt: "96 mil · há 1 mês", en: "96K · 1 month ago" } as L, duration: "11:02", image: "/cases/frame-lesson-kubrick.jpg" },
  { title: { pt: "Madeira, concreto ou vidro? Como escolher", en: "Wood, concrete or glass? How to choose" } as L, channel: "Casa Clara", meta: { pt: "33 mil · há 5 dias", en: "33K · 5 days ago" } as L, duration: "14:37", image: "/cases/frame-ch-4.jpg" },
];

export const fmt = (s: number) => {
  const t = Math.max(0, Math.floor(s));
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
