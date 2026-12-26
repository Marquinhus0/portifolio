"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BarChart3,
  Bell,
  Bookmark,
  Check,
  Compass,
  HelpCircle,
  Home,
  Info,
  Lightbulb,
  Link2,
  MessageCircle,
  MessagesSquare,
  Plus,
  RotateCcw,
  Search,
  Send,
  Users,
  WifiOff,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMMUNITIES, ME, POSTS, TOPICS, community, topic, topicOf, type Post } from "./pulseData";

const ACCENT = "#6D5DF5";
const INK = "#FFFFFF";
const ACCENT_TEXT = "#A79BFF";
const CARD = "#141416";
const PAPER = "#000000";

type Screen = "onboarding" | "feed" | "post" | "community" | "compose" | "discover" | "communities" | "saved";
type Kind = Post["kind"];

const UI = {
  pt: {
    obTitle: "Do que você gosta de conversar?",
    obSub: "Escolha 3 assuntos ou mais. Seu feed começa por eles, e você muda quando quiser.",
    obCount: (n: number) => (n >= 3 ? `${n} assuntos escolhidos` : 3 - n === 1 ? "Falta 1" : `Faltam ${3 - n}`),
    obCommunities: (n: number) => `${n} comunidades combinam com você`,
    obCta: "Montar meu feed",
    yourTopics: "Seus assuntos",
    communities: "Comunidades",
    all: "Todos",
    whyTitle: "Por que vejo isso?",
    why: (t: string, c: string) => `Porque você escolheu ${t}. O post é da comunidade ${c}.`,
    useful: "Útil",
    replies: (n: number) => (n === 1 ? "1 resposta" : `${n} respostas`),
    upToDate: "Você está em dia",
    upToDateSub: "Viu tudo de hoje nos seus assuntos. Nada de rolagem infinita.",
    explore: "Explorar outro assunto",
    emptyTopic: (t: string) => `Ainda não tem conversa sobre ${t} por aqui.`,
    startOne: "Começar uma conversa",
    repliesTitle: "Respostas · mais úteis primeiro",
    best: "Melhor resposta",
    noReplies: "Ninguém respondeu ainda. Que tal ser a primeira resposta?",
    replyPh: "Responder com calma…",
    now: "agora",
    votes: (n: number) => `${n} votos`,
    voted: "Você votou",
    members: "membros",
    join: "Participar",
    joined: "Participando",
    purpose: "Para que serve",
    rules: "Combinados",
    tabs: { conversas: "Conversas", criticas: "Críticas", links: "Links" },
    noCritiques: "Ninguém pediu crítica ainda. Quando pedir, ela aparece aqui.",
    composeTitle: "Novo post",
    step1: "1. Onde vai publicar?",
    step2: "2. O que é?",
    step3: "3. Escreva",
    kinds: { conversa: "Conversa", pergunta: "Pergunta", enquete: "Enquete", link: "Link" } as Record<Kind, string>,
    titlePh: "Título",
    bodyPh: "Conte com suas palavras",
    reminder: "Combinado da comunidade",
    publish: "Publicar",
    publishHint: "Escolha a comunidade e escreva um título",
    published: (c: string) => `Publicado em ${c}`,
    queued: "Sem conexão: vai publicar quando a internet voltar",
    discoverPh: "Buscar assuntos e comunidades",
    topicsTitle: "Assuntos",
    communitiesTitle: "Comunidades",
    noMatch: "Nada encontrado. Tente outra palavra.",
    savedTitle: "Salvos",
    savedEmpty: "Nada salvo ainda. Toque no marcador de um post para guardar e ler depois.",
    savedToast: "Salvo para ler depois",
    offline: "Sem conexão. Mostrando o que já estava carregado.",
    nav: { feed: "Início", discover: "Descobrir", communities: "Comunidades", saved: "Salvos" },
    myCommunities: "Suas comunidades",
    suggested: "Sugeridas para você",
    you: "Você",
  },
  en: {
    obTitle: "What do you like to talk about?",
    obSub: "Pick 3 or more topics. Your feed starts with them, and you can change them anytime.",
    obCount: (n: number) => (n >= 3 ? `${n} topics picked` : `${3 - n} more to go`),
    obCommunities: (n: number) => `${n} communities match you`,
    obCta: "Build my feed",
    yourTopics: "Your topics",
    communities: "Communities",
    all: "All",
    whyTitle: "Why am I seeing this?",
    why: (t: string, c: string) => `Because you picked ${t}. This post is from the ${c} community.`,
    useful: "Useful",
    replies: (n: number) => (n === 1 ? "1 reply" : `${n} replies`),
    upToDate: "You're all caught up",
    upToDateSub: "You've seen today's posts in your topics. No infinite scroll.",
    explore: "Explore another topic",
    emptyTopic: (t: string) => `No conversations about ${t} here yet.`,
    startOne: "Start a conversation",
    repliesTitle: "Replies · most useful first",
    best: "Best answer",
    noReplies: "No replies yet. Want to be the first?",
    replyPh: "Reply calmly…",
    now: "now",
    votes: (n: number) => `${n} votes`,
    voted: "You voted",
    members: "members",
    join: "Join",
    joined: "Joined",
    purpose: "What it's for",
    rules: "Agreements",
    tabs: { conversas: "Conversations", criticas: "Critiques", links: "Links" },
    noCritiques: "Nobody has asked for critique yet. When they do, it shows up here.",
    composeTitle: "New post",
    step1: "1. Where will you post?",
    step2: "2. What is it?",
    step3: "3. Write",
    kinds: { conversa: "Conversation", pergunta: "Question", enquete: "Poll", link: "Link" } as Record<Kind, string>,
    titlePh: "Title",
    bodyPh: "Say it in your own words",
    reminder: "Community agreement",
    publish: "Post",
    publishHint: "Pick a community and write a title",
    published: (c: string) => `Posted in ${c}`,
    queued: "Offline: it will post when you're back online",
    discoverPh: "Search topics and communities",
    topicsTitle: "Topics",
    communitiesTitle: "Communities",
    noMatch: "Nothing found. Try another word.",
    savedTitle: "Saved",
    savedEmpty: "Nothing saved yet. Tap a post's bookmark to keep it for later.",
    savedToast: "Saved for later",
    offline: "Offline. Showing what was already loaded.",
    nav: { feed: "Home", discover: "Discover", communities: "Communities", saved: "Saved" },
    myCommunities: "Your communities",
    suggested: "Suggested for you",
    you: "You",
  },
};

const PANEL = {
  pt: {
    title: "Cenários",
    sub: "Pule para um momento da jornada ou use o celular livremente.",
    scenarios: [
      { id: "first", label: "Primeiro acesso", desc: "Escolha de assuntos" },
      { id: "feed", label: "Feed do dia", desc: "Assuntos, por que vejo isso, fim do feed" },
      { id: "post", label: "Post com respostas", desc: "Melhor resposta e resposta útil" },
      { id: "compose", label: "Criar post", desc: "Comunidade antes do texto" },
    ],
    offline: "Simular sem conexão",
    reset: "Recomeçar",
    observe: "O que observar nesta tela",
    notes: {
      onboarding: "O feed só nasce depois de 3 assuntos. A contagem de comunidades mostra o que a pessoa vai ganhar antes de continuar.",
      feed: "Cada post mostra a comunidade. \"Por que vejo isso?\" explica a origem. O feed termina: \"Você está em dia\".",
      post: "As respostas são ordenadas por utilidade, não por curtidas. A melhor resposta fica no topo.",
      community: "Propósito e combinados aparecem antes dos posts. As abas separam conversas, críticas e links.",
      compose: "Primeiro a comunidade, depois o texto. O combinado da comunidade aparece enquanto a pessoa escreve.",
      discover: "A busca encontra assuntos e comunidades juntos. Um toque adiciona o assunto ao feed.",
      communities: "Suas comunidades primeiro; sugestões vêm dos assuntos escolhidos.",
      saved: "Posts salvos para ler depois, sem notificação cobrando.",
    } as Record<Screen, string>,
  },
  en: {
    title: "Scenarios",
    sub: "Jump to a moment of the journey or use the phone freely.",
    scenarios: [
      { id: "first", label: "First launch", desc: "Picking topics" },
      { id: "feed", label: "Today's feed", desc: "Topics, why am I seeing this, end of feed" },
      { id: "post", label: "Post with replies", desc: "Best answer and useful replies" },
      { id: "compose", label: "Create a post", desc: "Community before the text" },
    ],
    offline: "Simulate offline",
    reset: "Start over",
    observe: "What to notice on this screen",
    notes: {
      onboarding: "The feed only appears after 3 topics. The community count shows what people get before moving on.",
      feed: "Every post shows its community. \"Why am I seeing this?\" explains where it comes from. The feed ends: \"You're all caught up\".",
      post: "Replies are sorted by usefulness, not likes. The best answer sits on top.",
      community: "Purpose and agreements come before posts. Tabs split conversations, critiques and links.",
      compose: "Community first, then text. The community's agreement shows while you write.",
      discover: "Search finds topics and communities together. One tap adds a topic to the feed.",
      communities: "Your communities first; suggestions come from the topics you picked.",
      saved: "Posts saved to read later, with no nagging notifications.",
    } as Record<Screen, string>,
  },
};

const kindIcon: Record<Kind, typeof MessagesSquare> = {
  conversa: MessagesSquare,
  pergunta: HelpCircle,
  enquete: BarChart3,
  link: Link2,
};

export default function PulsePhone() {
  const { locale } = useLanguage();
  const t = UI[locale];
  const P = PANEL[locale];

  const [screen, setScreen] = useState<Screen>("onboarding");
  const [topics, setTopics] = useState<string[]>(["design", "arquitetura"]);
  const [joined, setJoined] = useState<string[]>(["tipografia"]);
  const [filter, setFilter] = useState<string>("all");
  const [feedTab, setFeedTab] = useState<"topics" | "communities">("topics");
  const [posts, setPosts] = useState<Post[]>(POSTS);
  const [openPost, setOpenPost] = useState<string>("p1");
  const [openCommunity, setOpenCommunity] = useState<string>("tipografia");
  const [communityTab, setCommunityTab] = useState<"conversas" | "criticas" | "links">("conversas");
  const [useful, setUseful] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [why, setWhy] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [myReplies, setMyReplies] = useState<Record<string, string[]>>({});
  const [reply, setReply] = useState("");
  const [offline, setOffline] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<{ community: string | null; kind: Kind; title: string; body: string }>({
    community: null,
    kind: "pergunta",
    title: "",
    body: "",
  });

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  const feedPosts = useMemo(
    () =>
      posts.filter((p) => {
        const tp = topicOf(p.community);
        return topics.includes(tp) && (filter === "all" || filter === tp);
      }),
    [posts, topics, filter]
  );

  const go = (s: Screen) => {
    setWhy(null);
    setScreen(s);
  };
  const openP = (id: string) => {
    setOpenPost(id);
    go("post");
  };
  const openC = (id: string) => {
    setOpenCommunity(id);
    setCommunityTab("conversas");
    go("community");
  };
  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const runScenario = (id: string) => {
    setWhy(null);
    if (id === "first") {
      setTopics([]);
      setFilter("all");
      go("onboarding");
    } else if (id === "feed") {
      if (topics.length < 3) setTopics(["design", "arquitetura", "musica"]);
      setFilter("all");
      setFeedTab("topics");
      go("feed");
    } else if (id === "post") {
      openP("p1");
    } else if (id === "compose") {
      setDraft({ community: null, kind: "pergunta", title: "", body: "" });
      go("compose");
    }
  };

  const reset = () => {
    setTopics([]);
    setJoined(["tipografia"]);
    setPosts(POSTS);
    setUseful([]);
    setSaved([]);
    setVotes({});
    setMyReplies({});
    setOffline(false);
    setFilter("all");
    go("onboarding");
  };

  const publish = () => {
    if (!draft.community || !draft.title.trim()) return;
    const c = community(draft.community);
    const post: Post = {
      id: `me-${Date.now()}`,
      community: c.id,
      author: ME.name,
      handle: "@marina",
      initial: ME.initial,
      color: "#3DDBB0",
      when: { pt: "agora", en: "now" },
      kind: draft.kind,
      title: { pt: draft.title, en: draft.title },
      body: { pt: draft.body, en: draft.body },
      useful: 0,
      replies: [],
    };
    setPosts((p) => [post, ...p]);
    if (!topics.includes(c.topic)) setTopics((tp) => [...tp, c.topic]);
    if (!joined.includes(c.id)) setJoined((j) => [...j, c.id]);
    setFilter("all");
    setFeedTab("topics");
    setDraft({ community: null, kind: "pergunta", title: "", body: "" });
    setToast(offline ? t.queued : t.published(c.name));
    go("feed");
  };

  // ---------- peças ----------

  const PostCard = ({ p, full = false }: { p: Post; full?: boolean }) => {
    const c = community(p.community);
    const tp = topic(c.topic);
    const KindIcon = kindIcon[p.kind];
    const isUseful = useful.includes(p.id);
    const isSaved = saved.includes(p.id);
    const total = p.replies.length + (myReplies[p.id]?.length ?? 0);
    return (
      <article className={`${full ? "" : "rounded-2xl bg-[#141416] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)] ring-1 ring-white/[0.06]"}`}>
        <div className="flex items-center gap-2 text-[12px]">
          <button type="button" onClick={() => openC(c.id)} className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-2 py-0.5 font-semibold" style={{ color: c.color }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
            {c.name}
          </button>
          <span className="text-white/40">· {p.when[locale]}</span>
          <span className="ml-auto inline-flex items-center gap-1 text-white/45">
            <KindIcon className="h-3.5 w-3.5" />
            {t.kinds[p.kind]}
          </span>
        </div>
        <button type="button" onClick={() => !full && openP(p.id)} className="mt-2.5 block w-full text-left" disabled={full}>
          <h4 className={`font-semibold leading-snug tracking-tight ${full ? "text-[19px]" : "text-[15.5px]"}`} style={{ color: INK }}>
            {p.title[locale]}
          </h4>
          {p.body[locale] && (
            <p className={`mt-1.5 text-[14px] leading-relaxed text-white/65 ${full ? "" : "line-clamp-3"}`}>{p.body[locale]}</p>
          )}
        </button>

        {p.poll && (
          <div className="mt-3 space-y-1.5">
            {p.poll.options.map((o, i) => {
              const my = votes[p.id];
              const counts = p.poll!.votes.map((v, k) => v + (my === k ? 1 : 0));
              const sum = counts.reduce((a, b) => a + b, 0);
              const pct = Math.round((counts[i] / sum) * 100);
              return (
                <button
                  key={i}
                  type="button"
                  disabled={my !== undefined}
                  onClick={() => setVotes((v) => ({ ...v, [p.id]: i }))}
                  className="relative flex w-full items-center justify-between overflow-hidden rounded-xl px-3 py-2 text-left text-[13px] ring-1 ring-white/10 disabled:cursor-default"
                >
                  {my !== undefined && (
                    <span className="absolute inset-y-0 left-0" style={{ width: `${pct}%`, background: my === i ? `${ACCENT}26` : "rgba(255,255,255,0.08)" }} />
                  )}
                  <span className="relative flex items-center gap-1.5 font-medium">
                    {my === i && <Check className="h-3.5 w-3.5" style={{ color: ACCENT_TEXT }} />}
                    {o[locale]}
                  </span>
                  {my !== undefined && <span className="relative font-semibold tabular-nums">{pct}%</span>}
                </button>
              );
            })}
            <p className="text-[11px] text-white/40">
              {t.votes(p.poll.votes.reduce((a, b) => a + b, 0) + (votes[p.id] !== undefined ? 1 : 0))}
              {votes[p.id] !== undefined && ` · ${t.voted}`}
            </p>
          </div>
        )}

        <div className="mt-3 flex items-center gap-1 text-[12.5px] text-white/55">
          <button
            type="button"
            onClick={() => setUseful((u) => toggle(u, p.id))}
            aria-pressed={isUseful}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition-colors hover:bg-white/[0.07]"
            style={isUseful ? { background: `${ACCENT}1A`, color: ACCENT_TEXT } : undefined}
          >
            <Lightbulb className="h-4 w-4" fill={isUseful ? "currentColor" : "none"} />
            {t.useful} · {p.useful + (isUseful ? 1 : 0)}
          </button>
          <button type="button" onClick={() => openP(p.id)} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 hover:bg-white/[0.07]">
            <MessageCircle className="h-4 w-4" />
            {t.replies(total)}
          </button>
          <span className="ml-auto" />
          <button
            type="button"
            aria-label={t.whyTitle}
            onClick={() => setWhy(why === p.id ? null : p.id)}
            className="rounded-full p-1.5 hover:bg-white/[0.07]"
            style={why === p.id ? { color: ACCENT_TEXT } : undefined}
          >
            <Info className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={t.savedTitle}
            aria-pressed={isSaved}
            onClick={() => {
              setSaved((s) => toggle(s, p.id));
              if (!isSaved) setToast(t.savedToast);
            }}
            className="rounded-full p-1.5 hover:bg-white/[0.07]"
            style={isSaved ? { color: ACCENT_TEXT } : undefined}
          >
            <Bookmark className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>
        {why === p.id && (
          <p className="mt-2 rounded-xl px-3 py-2 text-[12px] leading-relaxed" style={{ background: `${ACCENT}2E`, color: "#D6D0FF" }}>
            <span className="font-semibold">{t.whyTitle}</span> {t.why(`${tp.emoji} ${tp.label[locale]}`, c.name)}
          </p>
        )}
      </article>
    );
  };

  const Header = ({ title, back }: { title?: ReactNode; back?: () => void }) => (
    <div className="sticky top-0 z-20 flex items-center gap-2 bg-[#000000]/95 px-4 pb-2 pt-1 backdrop-blur">
      {back ? (
        <button type="button" aria-label="Voltar" onClick={back} className="-ml-1.5 rounded-full p-1.5 hover:bg-white/10">
          <ArrowLeft className="h-5 w-5" />
        </button>
      ) : (
        <span className="flex items-center gap-1.5 text-[19px] font-bold tracking-tight">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg text-white" style={{ background: ACCENT }}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12h4l2-5 4 10 2-5h6" />
            </svg>
          </span>
          Pulse
        </span>
      )}
      {title && <span className="truncate text-[15px] font-semibold">{title}</span>}
      {!back && (
        <button type="button" aria-label="Notificações" className="relative ml-auto rounded-full p-1.5 hover:bg-white/10">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full ring-2 ring-[#000000]" style={{ background: ACCENT }} />
        </button>
      )}
    </div>
  );

  const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) => (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
        active ? "text-white" : "bg-[#141416] text-white/70 ring-1 ring-white/10 hover:bg-white/[0.06]"
      }`}
      style={active ? { background: INK, color: "#000" } : undefined}
    >
      {children}
    </button>
  );

  const JoinBtn = ({ id }: { id: string }) => {
    const on = joined.includes(id);
    return (
      <button
        type="button"
        onClick={() => setJoined((j) => toggle(j, id))}
        className={`shrink-0 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${on ? "bg-white/[0.09] text-white/70" : "text-white"}`}
        style={on ? undefined : { background: ACCENT }}
      >
        {on ? (
          <span className="inline-flex items-center gap-1">
            <Check className="h-3.5 w-3.5" />
            {t.joined}
          </span>
        ) : (
          t.join
        )}
      </button>
    );
  };

  const CommunityRow = ({ id }: { id: string }) => {
    const c = community(id);
    return (
      <li className="flex items-center gap-3 rounded-2xl bg-[#141416] p-3 ring-1 ring-white/[0.06]">
        <button type="button" onClick={() => openC(id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[15px] font-bold text-white" style={{ background: c.color }}>
            {c.name[0]}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[14px] font-semibold">{c.name}</span>
            <span className="block truncate text-[12px] text-white/50">
              {topic(c.topic).label[locale]} · {c.members} {t.members}
            </span>
          </span>
        </button>
        <JoinBtn id={id} />
      </li>
    );
  };

  // ---------- telas ----------

  const screens: Record<Screen, ReactNode> = {
    onboarding: (
      <div className="flex min-h-full flex-col px-5 pb-6 pt-6">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl text-white" style={{ background: ACCENT }}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12h4l2-5 4 10 2-5h6" />
          </svg>
        </span>
        <h3 className="mt-5 text-[26px] font-bold leading-[1.1] tracking-tight">{t.obTitle}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-white/60">{t.obSub}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {TOPICS.map((tp) => {
            const on = topics.includes(tp.id);
            return (
              <button
                key={tp.id}
                type="button"
                aria-pressed={on}
                onClick={() => setTopics((x) => toggle(x, tp.id))}
                className={`inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2.5 text-[14px] font-medium transition-all ${
                  on ? "text-white shadow-md" : "bg-[#141416] ring-1 ring-white/10 hover:ring-white/25"
                }`}
                style={on ? { background: ACCENT } : undefined}
              >
                <span aria-hidden>{tp.emoji}</span>
                {tp.label[locale]}
                {on && <Check className="h-4 w-4" />}
              </button>
            );
          })}
        </div>
        <div className="mt-auto space-y-3 pt-8">
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-semibold" style={{ color: topics.length >= 3 ? ACCENT_TEXT : "rgba(255,255,255,0.5)" }}>
              {t.obCount(topics.length)}
            </span>
            {topics.length > 0 && (
              <span className="text-white/50">{t.obCommunities(COMMUNITIES.filter((c) => topics.includes(c.topic)).length)}</span>
            )}
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.1]">
            <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(1, topics.length / 3) * 100}%`, background: ACCENT }} />
          </div>
          <button
            type="button"
            disabled={topics.length < 3}
            onClick={() => {
              setFilter("all");
              setFeedTab("topics");
              go("feed");
            }}
            className="w-full rounded-2xl py-3.5 text-[15px] font-semibold text-white transition-opacity disabled:opacity-30"
            style={{ background: INK, color: "#000" }}
          >
            {t.obCta}
          </button>
        </div>
      </div>
    ),

    feed: (
      <div>
        <Header />
        <div className="sticky top-[44px] z-10 space-y-2.5 bg-[#000000]/95 px-4 pb-3 backdrop-blur">
          <div className="grid grid-cols-2 rounded-xl bg-white/[0.08] p-1 text-[13px] font-semibold">
            {(["topics", "communities"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setFeedTab(k)}
                className={`rounded-lg py-1.5 transition-colors ${feedTab === k ? "bg-[#141416] shadow-sm" : "text-white/50"}`}
              >
                {k === "topics" ? t.yourTopics : t.communities}
              </button>
            ))}
          </div>
          {feedTab === "topics" && (
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 scrollbar-none">
              <Chip active={filter === "all"} onClick={() => setFilter("all")}>
                {t.all}
              </Chip>
              {topics.map((id) => (
                <Chip key={id} active={filter === id} onClick={() => setFilter(id)}>
                  {topic(id).emoji} {topic(id).label[locale]}
                </Chip>
              ))}
              <button
                type="button"
                aria-label={t.nav.discover}
                onClick={() => go("discover")}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#141416] ring-1 ring-white/10"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
        {feedTab === "topics" ? (
          <div className="space-y-3 px-4 pb-28">
            {feedPosts.map((p) => (
              <PostCard key={p.id} p={p} />
            ))}
            {feedPosts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 p-6 text-center">
                <p className="text-[14px] text-white/60">{t.emptyTopic(filter === "all" ? topics.map((id) => topic(id).label[locale]).join(", ") : topic(filter).label[locale])}</p>
                <button type="button" onClick={() => go("compose")} className="mt-3 rounded-full px-4 py-2 text-[13px] font-semibold text-white" style={{ background: ACCENT }}>
                  {t.startOne}
                </button>
              </div>
            ) : (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full" style={{ background: `${ACCENT}1A`, color: ACCENT_TEXT }}>
                  <Check className="h-5 w-5" />
                </span>
                <p className="mt-3 text-[15px] font-semibold">{t.upToDate}</p>
                <p className="mx-auto mt-1 max-w-[16rem] text-[13px] leading-relaxed text-white/55">{t.upToDateSub}</p>
                <button type="button" onClick={() => go("discover")} className="mt-4 rounded-full bg-[#141416] px-4 py-2 text-[13px] font-semibold ring-1 ring-white/10">
                  {t.explore}
                </button>
              </div>
            )}
          </div>
        ) : (
          <ul className="space-y-2.5 px-4 pb-28">
            {COMMUNITIES.filter((c) => topics.includes(c.topic) || joined.includes(c.id)).map((c) => (
              <CommunityRow key={c.id} id={c.id} />
            ))}
          </ul>
        )}
      </div>
    ),

    post: (() => {
      const p = posts.find((x) => x.id === openPost) ?? posts[0];
      const mine = myReplies[p.id] ?? [];
      const sorted = [...p.replies].sort((a, b) => Number(!!b.best) - Number(!!a.best) || b.useful - a.useful);
      return (
        <div className="flex min-h-full flex-col">
          <Header back={() => go("feed")} title={community(p.community).name} />
          <div className="px-4 pt-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-bold text-white" style={{ background: p.color }}>
                {p.initial}
              </span>
              <div className="text-[13px] leading-tight">
                <p className="font-semibold">{p.author}</p>
                <p className="text-white/45">{p.handle}</p>
              </div>
            </div>
            <div className="mt-3">
              <PostCard p={p} full />
            </div>
          </div>
          <div className="mt-4 flex-1 border-t border-white/[0.07] bg-[#0A0A0B] px-4 pb-6 pt-4">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-white/45">{t.repliesTitle}</p>
            {sorted.length + mine.length === 0 && <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">{t.noReplies}</p>}
            <ul className="mt-3 space-y-3">
              {sorted.map((r) => (
                <li
                  key={r.author}
                  className="rounded-2xl bg-[#141416] p-3.5"
                  style={{ boxShadow: r.best ? `inset 3px 0 0 ${ACCENT}, 0 0 0 1px ${ACCENT}40` : "0 0 0 1px rgba(255,255,255,0.08)" }}
                >
                  <div className="flex items-center gap-2 text-[12.5px]">
                    <span className="font-semibold">{r.author}</span>
                    {r.best && (
                      <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ background: `${ACCENT}1A`, color: ACCENT_TEXT }}>
                        <Check className="h-3 w-3" />
                        {t.best}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/75">{r.text[locale]}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-white/45">
                    <Lightbulb className="h-3.5 w-3.5" /> {t.useful} · {r.useful}
                  </p>
                </li>
              ))}
              {mine.map((txt, i) => (
                <li key={i} className="rounded-2xl bg-[#141416] p-3.5 ring-1 ring-white/[0.06]">
                  <p className="text-[12.5px]">
                    <span className="font-semibold">{t.you}</span> <span className="text-white/40">· {t.now}</span>
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/75">{txt}</p>
                </li>
              ))}
            </ul>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!reply.trim()) return;
              setMyReplies((m) => ({ ...m, [p.id]: [...(m[p.id] ?? []), reply.trim()] }));
              setReply("");
            }}
            className="sticky bottom-0 z-30 flex items-center gap-2 border-t border-white/[0.07] bg-[#000000] px-3 pb-6 pt-2.5"
          >
            <input
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder={t.replyPh}
              className="min-w-0 flex-1 rounded-full bg-[#141416] px-4 py-2.5 text-[14px] outline-none ring-1 ring-white/10 focus:ring-2 focus-visible:outline-none"
            />
            <button type="submit" aria-label="Enviar" disabled={!reply.trim()} className="flex h-10 w-10 items-center justify-center rounded-full text-white disabled:opacity-30" style={{ background: ACCENT }}>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      );
    })(),

    community: (() => {
      const c = community(openCommunity);
      const list = posts.filter(
        (p) => p.community === c.id && (communityTab === "links" ? p.kind === "link" : communityTab === "conversas" ? p.kind !== "link" : false)
      );
      return (
        <div>
          <div className="relative h-24" style={{ background: `linear-gradient(135deg, ${c.color}, ${c.color}99)` }}>
            <button type="button" aria-label="Voltar" onClick={() => go("feed")} className="absolute left-3 top-2 rounded-full bg-black/20 p-1.5 text-white backdrop-blur">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </div>
          <div className="-mt-7 px-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-[22px] font-bold text-white ring-4 ring-[#000000]" style={{ background: c.color }}>
              {c.name[0]}
            </span>
            <div className="mt-2 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-bold tracking-tight">{c.name}</h3>
                <p className="text-[12.5px] text-white/50">
                  {topic(c.topic).emoji} {topic(c.topic).label[locale]} · {c.members} {t.members}
                </p>
              </div>
              <JoinBtn id={c.id} />
            </div>
            <div className="mt-4 space-y-3 rounded-2xl bg-[#141416] p-4 ring-1 ring-white/[0.06]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">{t.purpose}</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-white/75">{c.purpose[locale]}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">{t.rules}</p>
                <ol className="mt-1.5 space-y-1">
                  {c.rules.map((r, i) => (
                    <li key={i} className="flex gap-2 text-[13px] text-white/75">
                      <span className="font-semibold" style={{ color: c.color }}>
                        {i + 1}
                      </span>
                      {r[locale]}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="mt-4 flex gap-1 border-b border-white/[0.07]">
              {(["conversas", "criticas", "links"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setCommunityTab(k)}
                  className={`-mb-px border-b-2 px-3 py-2 text-[13px] font-semibold ${communityTab === k ? "" : "border-transparent text-white/45"}`}
                  style={communityTab === k ? { borderColor: c.color, color: INK } : undefined}
                >
                  {t.tabs[k]}
                </button>
              ))}
            </div>
            <div className="space-y-3 pb-28 pt-3">
              {list.map((p) => (
                <PostCard key={p.id} p={p} />
              ))}
              {list.length === 0 && (
                <p className="rounded-2xl border border-dashed border-white/15 p-5 text-center text-[13px] leading-relaxed text-white/55">
                  {communityTab === "criticas" ? t.noCritiques : t.emptyTopic(c.name)}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    })(),

    compose: (() => {
      const chosen = draft.community ? community(draft.community) : null;
      const ready = !!chosen && draft.title.trim().length > 0;
      const ordered = [...COMMUNITIES].sort((a, b) => Number(joined.includes(b.id)) - Number(joined.includes(a.id)));
      return (
        <div className="flex min-h-full flex-col">
          <Header back={() => go("feed")} title={t.composeTitle} />
          <div className="flex-1 space-y-5 px-4 pb-6 pt-2">
            <section>
              <p className="text-[13px] font-semibold">{t.step1}</p>
              <div className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none">
                {ordered.map((c) => {
                  const on = draft.community === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setDraft((d) => ({ ...d, community: c.id }))}
                      aria-pressed={on}
                      className={`flex shrink-0 items-center gap-2 rounded-2xl px-3 py-2 text-[13px] font-medium ring-1 transition-colors ${on ? "bg-[#141416]" : "bg-[#0A0A0B] ring-white/10"}`}
                      style={on ? { boxShadow: `0 0 0 2px ${c.color}` } : undefined}
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg text-[11px] font-bold text-white" style={{ background: c.color }}>
                        {c.name[0]}
                      </span>
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </section>
            <section className={chosen ? "" : "pointer-events-none opacity-40"}>
              <p className="text-[13px] font-semibold">{t.step2}</p>
              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {(Object.keys(t.kinds) as Kind[]).map((k) => {
                  const Icon = kindIcon[k];
                  const on = draft.kind === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setDraft((d) => ({ ...d, kind: k }))}
                      className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[11.5px] font-medium ${on ? "text-white" : "bg-[#141416] ring-1 ring-white/10"}`}
                      style={on ? { background: INK, color: "#000" } : undefined}
                    >
                      <Icon className="h-4 w-4" />
                      {t.kinds[k]}
                    </button>
                  );
                })}
              </div>
            </section>
            <section className={chosen ? "space-y-2" : "pointer-events-none space-y-2 opacity-40"}>
              <p className="text-[13px] font-semibold">{t.step3}</p>
              <input
                value={draft.title}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                placeholder={t.titlePh}
                className="w-full rounded-xl bg-[#141416] px-3.5 py-2.5 text-[15px] font-semibold outline-none ring-1 ring-white/10 focus-visible:outline-none"
              />
              <textarea
                value={draft.body}
                onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))}
                placeholder={t.bodyPh}
                rows={4}
                className="w-full resize-none rounded-xl bg-[#141416] px-3.5 py-2.5 text-[14px] leading-relaxed outline-none ring-1 ring-white/10 focus-visible:outline-none"
              />
              {chosen && (
                <p className="rounded-xl px-3 py-2 text-[12.5px] leading-relaxed" style={{ background: `${chosen.color}14`, color: INK }}>
                  <span className="font-semibold" style={{ color: chosen.color }}>
                    {t.reminder}:
                  </span>{" "}
                  {chosen.rules[0][locale]}
                </p>
              )}
            </section>
          </div>
          <div className="sticky bottom-0 z-30 border-t border-white/[0.07] bg-[#000000] px-4 pb-6 pt-3">
            <button
              type="button"
              disabled={!ready}
              onClick={publish}
              className="w-full rounded-2xl py-3 text-[15px] font-semibold text-white disabled:opacity-30"
              style={{ background: ACCENT }}
            >
              {t.publish}
              {chosen ? ` · ${chosen.name}` : ""}
            </button>
            {!ready && <p className="mt-1.5 text-center text-[11.5px] text-white/45">{t.publishHint}</p>}
          </div>
        </div>
      );
    })(),

    discover: (() => {
      const q = query.trim().toLowerCase();
      const tps = TOPICS.filter((tp) => !q || tp.label[locale].toLowerCase().includes(q));
      const cms = COMMUNITIES.filter(
        (c) => !q || c.name.toLowerCase().includes(q) || topic(c.topic).label[locale].toLowerCase().includes(q)
      );
      return (
        <div>
          <Header />
          <div className="space-y-5 px-4 pb-28">
            <label className="flex items-center gap-2 rounded-2xl bg-[#141416] px-3.5 py-2.5 ring-1 ring-white/10">
              <Search className="h-4 w-4 text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.discoverPh}
                className="w-full bg-transparent text-[14px] outline-none focus-visible:outline-none"
              />
            </label>
            {tps.length > 0 && (
              <section>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-white/45">{t.topicsTitle}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {tps.map((tp) => {
                    const on = topics.includes(tp.id);
                    return (
                      <button
                        key={tp.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setTopics((x) => toggle(x, tp.id))}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium ${on ? "text-white" : "bg-[#141416] ring-1 ring-white/10"}`}
                        style={on ? { background: ACCENT } : undefined}
                      >
                        {tp.emoji} {tp.label[locale]}
                        {on ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
            {cms.length > 0 && (
              <section>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-white/45">{t.communitiesTitle}</p>
                <ul className="mt-2 space-y-2.5">
                  {cms.map((c) => (
                    <CommunityRow key={c.id} id={c.id} />
                  ))}
                </ul>
              </section>
            )}
            {tps.length + cms.length === 0 && <p className="text-[13.5px] text-white/55">{t.noMatch}</p>}
          </div>
        </div>
      );
    })(),

    communities: (
      <div>
        <Header />
        <div className="space-y-5 px-4 pb-28">
          <section>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-white/45">{t.myCommunities}</p>
            <ul className="mt-2 space-y-2.5">
              {joined.map((id) => (
                <CommunityRow key={id} id={id} />
              ))}
            </ul>
          </section>
          <section>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-white/45">{t.suggested}</p>
            <ul className="mt-2 space-y-2.5">
              {COMMUNITIES.filter((c) => !joined.includes(c.id) && topics.includes(c.topic)).map((c) => (
                <CommunityRow key={c.id} id={c.id} />
              ))}
            </ul>
          </section>
        </div>
      </div>
    ),

    saved: (
      <div>
        <Header title={undefined} />
        <div className="space-y-3 px-4 pb-28">
          <h3 className="text-[20px] font-bold tracking-tight">{t.savedTitle}</h3>
          {saved.length === 0 && (
            <p className="rounded-2xl border border-dashed border-white/15 p-5 text-[13.5px] leading-relaxed text-white/55">{t.savedEmpty}</p>
          )}
          {posts
            .filter((p) => saved.includes(p.id))
            .map((p) => (
              <PostCard key={p.id} p={p} />
            ))}
        </div>
      </div>
    ),
  };

  const navItems: { id: Screen; icon: typeof Home; label: string }[] = [
    { id: "feed", icon: Home, label: t.nav.feed },
    { id: "discover", icon: Compass, label: t.nav.discover },
    { id: "communities", icon: Users, label: t.nav.communities },
    { id: "saved", icon: Bookmark, label: t.nav.saved },
  ];
  const showNav = screen !== "onboarding" && screen !== "compose" && screen !== "post";

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-12">
      {/* CELULAR */}
      <div className="mx-auto w-full max-w-[380px]">
        <div className="rounded-[52px] bg-[#1C1C20] p-3 shadow-[0_40px_120px_-30px_rgba(109,93,245,0.45)] ring-1 ring-white/15">
          <div
            className="relative h-[760px] overflow-hidden rounded-[42px]"
            style={{ background: PAPER, color: INK, fontFeatureSettings: '"ss01"' }}
          >
            {/* barra de status */}
            <div className="relative z-40 flex h-11 items-center justify-between bg-[#000000] px-7 text-[13px] font-semibold">
              <span>9:41</span>
              <span className="absolute left-1/2 top-2 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
              <span className="flex items-center gap-1">
                {offline ? <WifiOff className="h-3.5 w-3.5" /> : <span className="h-2.5 w-4 rounded-sm bg-[#141416]" />}
              </span>
            </div>
            {offline && (
              <div className="relative z-40 flex items-center gap-2 bg-[#1F1F23] px-4 py-2 text-[12px] text-white">
                <WifiOff className="h-3.5 w-3.5 shrink-0" />
                {t.offline}
              </div>
            )}
            <div key={screen} className={`absolute inset-x-0 bottom-0 overflow-y-auto scrollbar-none ${offline ? "top-[76px]" : "top-11"}`}>
              {screens[screen]}
            </div>

            {showNav && (
              <nav className="absolute inset-x-0 bottom-0 z-30 border-t border-white/[0.07] bg-[#000000]/95 px-2 pb-5 pt-2 backdrop-blur">
                <div className="grid grid-cols-5 items-center">
                  {navItems.slice(0, 2).map((n) => (
                    <NavBtn key={n.id} active={screen === n.id} label={n.label} icon={n.icon} onClick={() => go(n.id)} />
                  ))}
                  <button
                    type="button"
                    aria-label={t.composeTitle}
                    onClick={() => {
                      setDraft({ community: null, kind: "pergunta", title: "", body: "" });
                      go("compose");
                    }}
                    className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
                    style={{ background: ACCENT }}
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                  {navItems.slice(2).map((n) => (
                    <NavBtn key={n.id} active={screen === n.id} label={n.label} icon={n.icon} onClick={() => go(n.id)} />
                  ))}
                </div>
              </nav>
            )}
            <span className="pointer-events-none absolute bottom-1.5 left-1/2 z-40 h-1 w-28 -translate-x-1/2 rounded-full bg-white/80" />

            {toast && (
              <div role="status" className="absolute inset-x-4 bottom-24 z-50 rounded-2xl bg-white px-4 py-3 text-center text-[13px] font-medium text-black shadow-xl">
                {toast}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PAINEL */}
      <div className="space-y-5 lg:sticky lg:top-36">
        <div className="rounded-3xl bg-[#121A17] p-6 ring-1 ring-[#24302B]">
          <p className="font-semibold text-[#F2F5F3]">{P.title}</p>
          <p className="mt-1 text-sm text-[#8C9C95]">{P.sub}</p>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {P.scenarios.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => runScenario(s.id)}
                className="group flex items-start gap-3 rounded-2xl bg-[#0B100E] p-3.5 text-left ring-1 ring-[#24302B] transition-colors hover:ring-[#8B7CF6]"
              >
                <span className="font-mono text-xs text-[#B4A9FF]">0{i + 1}</span>
                <span>
                  <span className="block text-sm font-semibold text-[#F2F5F3]">{s.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#8C9C95]">{s.desc}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#24302B] pt-4">
            <button
              type="button"
              role="switch"
              aria-checked={offline}
              onClick={() => setOffline((o) => !o)}
              className="inline-flex items-center gap-2.5 py-2 text-sm text-[#BCC8C2]"
            >
              <span className={`relative h-5 w-9 rounded-full transition-colors ${offline ? "bg-[#8B7CF6]" : "bg-[#2C3833]"}`}>
                <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${offline ? "left-[1.125rem]" : "left-0.5"}`} />
              </span>
              <WifiOff className="h-4 w-4" />
              {P.offline}
            </button>
            <button type="button" onClick={reset} className="ml-auto inline-flex items-center gap-1.5 py-2 text-sm text-[#8C9C95] hover:text-[#F2F5F3]">
              <RotateCcw className="h-4 w-4" />
              {P.reset}
            </button>
          </div>
        </div>
        <div className="rounded-3xl p-6 ring-1 ring-[#8B7CF6]/30" style={{ background: "rgba(139,124,246,0.08)" }}>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B4A9FF]">{P.observe}</p>
          <p className="mt-2 leading-relaxed text-[#F2F5F3]">{P.notes[screen]}</p>
        </div>
      </div>
    </div>
  );
}

function NavBtn({ active, label, icon: Icon, onClick }: { active: boolean; label: string; icon: typeof Home; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex flex-col items-center gap-0.5 py-1 text-[10.5px] font-medium ${active ? "" : "text-white/40"}`}
      style={active ? { color: ACCENT_TEXT } : undefined}
    >
      <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
      {label}
    </button>
  );
}
