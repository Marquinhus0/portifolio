"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Compass,
  Users,
  Bookmark,
  MessageSquare,
  Repeat2,
  Search,
  Layers,
  Sparkles,
  Maximize2,
  Minimize2,
  Bell,
  User,
  Smartphone,
  Grid,
  ShieldCheck,
  X,
  ArrowRight,
  ArrowLeft,
  Zap,
  Radio,
} from "lucide-react";

interface ScreenMeta {
  id: string;
  number: string;
  name: string;
  category: string;
  image: string;
  summary: string;
  highlights: string[];
}

const SCREENS: ScreenMeta[] = [
  {
    id: "home_feed",
    number: "01",
    name: "Feed Principal",
    category: "Leitura",
    image: "/projects/pulse/pulse_home_feed.png",
    summary:
      "Feed limpo com filtros rápidos no topo para alternar entre comunidades, debates e enquetes sem sair da tela.",
    highlights: [
      "Filtros horizontais de 1 toque por tema",
      "Cabeçalho claro mostrando comunidade e assunto",
      "Enquetes votáveis direto no card",
    ],
  },
  {
    id: "discover_search",
    number: "02",
    name: "Busca & Temas",
    category: "Descoberta",
    image: "/projects/pulse/pulse_discover_search.png",
    summary:
      "Ajuda a encontrar conversas por assunto de interesse, sem depender de tópicos apelativos ou perfis famosos.",
    highlights: [
      "Busca rápida de temas e comunidades",
      "Coleções organizadas por assunto",
      "Sugestões ligadas ao que o usuário curte ler",
    ],
  },
  {
    id: "community_page",
    number: "03",
    name: "Página de Comunidade",
    category: "Comunidade",
    image: "/projects/pulse/pulse_community_page.png",
    summary:
      "Espaço dedicado a cada tema com propósito claro, regras simples de convivência e subcanais organizados.",
    highlights: [
      "Resumo do objetivo da comunidade no topo",
      "Regras visíveis para evitar spam",
      "Divisão simples entre conversas, críticas e links",
    ],
  },
  {
    id: "post_detail",
    number: "04",
    name: "Leitura & Conversa",
    category: "Debate",
    image: "/projects/pulse/pulse_post_detail.png",
    summary:
      "Tela focada em leitura confortável e respostas encadeadas, sem banners ou placares gigantes de curtidas.",
    highlights: [
      "Texto espaçado para leitura tranquila no celular",
      "Respostas organizadas com linhas-guia claras",
      "Botão rápido para salvar na pasta pessoal",
    ],
  },
  {
    id: "create_post",
    number: "05",
    name: "Novo Post",
    category: "Publicação",
    image: "/projects/pulse/pulse_create_post.png",
    summary:
      "Ao escrever, a pessoa escolhe a comunidade e o assunto para o texto chegar a quem tem interesse.",
    highlights: [
      "Escolha simples da comunidade de destino",
      "Seleção de formato (Texto, Pergunta, Enquete ou Link)",
      "Marcação direta de tema (#Assunto)",
    ],
  },
  {
    id: "onboarding_experience",
    number: "06",
    name: "Primeiro Acesso",
    category: "Entrada",
    image: "/projects/pulse/pulse_onboarding_experience.png",
    summary:
      "Em menos de 1 minuto, quem acabou de entrar escolhe 3 temas e já recebe um feed útil, mesmo sem seguir ninguém.",
    highlights: [
      "Botões rápidos para marcar interesses",
      "Sugestão imediata de comunidades do tema",
      "Resolve o problema do feed vazio no primeiro dia",
    ],
  },
  {
    id: "notifications_hub",
    number: "07",
    name: "Notificações",
    category: "Avisos",
    image: "/projects/pulse/pulse_notifications_hub.png",
    summary:
      "Mostra apenas o que importa: respostas às suas conversas e avisos das comunidades que você acompanha.",
    highlights: [
      "Filtro rápido entre menções e comunidades",
      "Prévia da resposta direto no aviso",
      "Sem alertas insistentes para prender atenção",
    ],
  },
  {
    id: "saved_library",
    number: "08",
    name: "Itens Salvos",
    category: "Biblioteca",
    image: "/projects/pulse/pulse_saved_library.png",
    summary:
      "Guarda textos e discussões favoritas em pastas por assunto, mostrando o tempo estimado de leitura.",
    highlights: [
      "Pastas simples organizadas por tema",
      "Indicação rápida de tempo de leitura",
      "Fácil de retomar textos mais longos depois",
    ],
  },
  {
    id: "user_profile",
    number: "09",
    name: "Perfil",
    category: "Perfil",
    image: "/projects/pulse/pulse_user_profile.png",
    summary:
      "Destaca sobre quais temas a pessoa escreve e participa, em vez de focar apenas no número de seguidores.",
    highlights: [
      "Bio direta com principais assuntos de interesse",
      "Histórico de textos, respostas e pastas públicas",
      "Comunidades em que participa ativamente",
    ],
  },
  {
    id: "empty_error_states",
    number: "10",
    name: "Vazio & Sem Rede",
    category: "Estados",
    image: "/projects/pulse/pulse_empty_error_states.png",
    summary:
      "Telas claras para quando um filtro ainda não tem publicações ou a conexão do celular cai.",
    highlights: [
      "Mensagem simples explicando o que aconteceu",
      "Sugestão de temas próximos quando vazio",
      "Botão visível para tentar reconectar em 1 toque",
    ],
  },
];

export default function PulseMobileShowcase() {
  const [selectedScreenId, setSelectedScreenId] = useState<string>("home_feed");
  const [viewMode, setViewMode] = useState<"render" | "simulator" | "grid">(
    "render"
  );
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  // Inspector Overlays
  const [showGridOverlay, setShowGridOverlay] = useState(false);
  const [showContrastAudit, setShowContrastAudit] = useState(false);

  // Simulator Interactive State
  const [feedFilter, setFeedFilter] = useState("Todos");
  const [pollVoted, setPollVoted] = useState<number | null>(null);
  const [pollVotes, setPollVotes] = useState([54, 31, 15]);
  const [bookmarked, setBookmarked] = useState(false);
  const [reposted, setReposted] = useState(false);
  const [pulsedCount, setPulsedCount] = useState(142);
  const [isPulsed, setIsPulsed] = useState(false);

  const [onboardingSelectedTopics, setOnboardingSelectedTopics] = useState<
    string[]
  >(["Design Systems", "Arquitetura", "Tipografia", "Inteligência Artificial"]);
  const [joinedCommunities, setJoinedCommunities] = useState<string[]>([
    "c/BrutalistForm",
  ]);
  const [composerTitle, setComposerTitle] = useState("");
  const [composerBody, setComposerBody] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const selectedScreen =
    SCREENS.find((s) => s.id === selectedScreenId) || SCREENS[0];

  const handlePollVote = (optionIndex: number) => {
    if (pollVoted !== null) return;
    setPollVoted(optionIndex);
    const updated = [...pollVotes];
    updated[optionIndex] += 1;
    setPollVotes(updated);
    showToast("Voto registrado na enquete.");
  };

  const handlePulseToggle = () => {
    if (!isPulsed) {
      setPulsedCount(pulsedCount + 1);
      setIsPulsed(true);
      showToast("Recomendação adicionada.");
    } else {
      setPulsedCount(pulsedCount - 1);
      setIsPulsed(false);
      showToast("Recomendação removida.");
    }
  };

  const handleToggleTopic = (topic: string) => {
    if (onboardingSelectedTopics.includes(topic)) {
      setOnboardingSelectedTopics(
        onboardingSelectedTopics.filter((t) => t !== topic)
      );
    } else {
      setOnboardingSelectedTopics([...onboardingSelectedTopics, topic]);
    }
  };

  const handleToggleCommunity = (name: string) => {
    if (joinedCommunities.includes(name)) {
      setJoinedCommunities(joinedCommunities.filter((c) => c !== name));
      showToast(`Você saiu de ${name}`);
    } else {
      setJoinedCommunities([...joinedCommunities, name]);
      showToast(`Você entrou em ${name}`);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("✓ Publicação enviada para c/DesignEthics");
    setComposerTitle("");
    setComposerBody("");
    setSelectedScreenId("home_feed");
  };

  const jumpToSimulatorScreen = (screenId: string) => {
    setSelectedScreenId(screenId);
    setViewMode("simulator");
  };

  return (
    <div className="border border-neutral-800 bg-[#0A0A0B] rounded-lg p-5 sm:p-8 space-y-8 text-white shadow-xl">
      {/* Top Bar Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#13E1BC]" />
            <span className="font-mono text-xs uppercase tracking-wider text-white font-semibold">
              PULSE Mobile • 10 Telas Interativas
            </span>
          </div>
          <p className="text-xs text-neutral-400">
            Alterne entre as telas prontas em alta definição, o simulador clicável ou a grade completa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-neutral-900 p-1 border border-neutral-800 rounded-md">
            <button
              onClick={() => setViewMode("render")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded transition-all cursor-pointer ${
                viewMode === "render"
                  ? "bg-white text-black font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Telas HD</span>
            </button>

            <button
              onClick={() => setViewMode("simulator")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded transition-all cursor-pointer ${
                viewMode === "simulator"
                  ? "bg-white text-black font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulador</span>
            </button>

            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white text-black font-semibold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Ver as 10</span>
            </button>
          </div>

          <div className="flex items-center gap-1 bg-neutral-900 p-1 border border-neutral-800 rounded-md text-xs font-mono">
            <button
              onClick={() => setShowGridOverlay(!showGridOverlay)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded transition-colors cursor-pointer ${
                showGridOverlay
                  ? "bg-neutral-800 text-white font-semibold"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
              title="Mostrar guia de espaçamento 8pt"
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Grid 8pt</span>
            </button>

            <button
              onClick={() => setShowContrastAudit(!showContrastAudit)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded transition-colors cursor-pointer ${
                showContrastAudit
                  ? "bg-neutral-800 text-white font-semibold"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
              title="Mostrar contraste WCAG AAA"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Contraste</span>
            </button>
          </div>
        </div>
      </div>

      {/* 10-Screen Selector Strip */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
          <span>Escolha uma tela:</span>
          <span className="text-white font-semibold">
            {selectedScreen.number}/10: {selectedScreen.name}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
          {SCREENS.map((screen) => {
            const isSelected = screen.id === selectedScreenId;
            return (
              <button
                key={screen.id}
                onClick={() => setSelectedScreenId(screen.id)}
                className={`p-2.5 text-left border rounded-md transition-all flex flex-col justify-between gap-1 cursor-pointer ${
                  isSelected
                    ? "border-white bg-neutral-900 text-white"
                    : "border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-[10px] text-neutral-500">
                    {screen.number}
                  </span>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#13E1BC]" />
                  )}
                </div>
                <div className="text-[11px] font-medium truncate leading-tight">
                  {screen.name}
                </div>
                <span className="text-[9px] font-mono text-neutral-500 uppercase truncate">
                  {screen.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Stage: Phone + Concise Screen Card OR 10-Screen Grid */}
      {viewMode !== "grid" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Mobile Phone Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[360px] rounded-[44px] border-[7px] border-neutral-800 bg-black p-3 shadow-2xl ring-1 ring-neutral-700 relative overflow-hidden">
              <div className="w-24 h-3.5 bg-neutral-900 rounded-full mx-auto mb-2.5" />

              {viewMode === "render" && (
                <div className="relative aspect-[9/19.5] w-full rounded-[28px] overflow-hidden bg-neutral-950 border border-neutral-900 group">
                  <Image
                    src={selectedScreen.image}
                    alt={selectedScreen.name}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, 360px"
                    priority
                  />

                  {showGridOverlay && (
                    <div className="absolute inset-0 pointer-events-none z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:8px_8px]">
                      <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/80 border border-neutral-700 text-[9px] font-mono text-neutral-300 rounded">
                        Grid 8pt
                      </div>
                    </div>
                  )}

                  {showContrastAudit && (
                    <div className="absolute inset-0 pointer-events-none z-20 p-4 flex flex-col justify-between">
                      <span className="self-end px-2 py-0.5 bg-white text-black font-mono text-[9px] font-bold rounded shadow">
                        21:1 (AAA)
                      </span>
                      <span className="self-start px-2 py-0.5 bg-neutral-900 border border-neutral-700 text-neutral-200 font-mono text-[9px] rounded shadow">
                        14.6:1 (AAA)
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => setFullscreenImage(selectedScreen.image)}
                      className="px-4 py-2 bg-white text-black text-xs font-mono font-semibold rounded-full shadow-lg flex items-center gap-2 hover:bg-neutral-200 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Ampliar Tela</span>
                    </button>
                  </div>
                </div>
              )}

              {viewMode === "simulator" && (
                <div className="relative aspect-[9/19.5] w-full rounded-[28px] overflow-hidden bg-[#0e0e0e] text-[#e5e2e1] border border-neutral-800 flex flex-col font-sans select-none">
                  {showGridOverlay && (
                    <div className="absolute inset-0 pointer-events-none z-30 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:8px_8px]" />
                  )}

                  {toastMessage && (
                    <div className="absolute top-12 inset-x-3 z-40 bg-neutral-900 border border-white/30 text-white text-[10px] font-mono p-2 rounded shadow-xl flex items-center justify-between">
                      <span className="truncate pr-2">{toastMessage}</span>
                      <button
                        onClick={() => setToastMessage(null)}
                        className="text-neutral-400 hover:text-white cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col">
                    {/* 01: FEED */}
                    {selectedScreenId === "home_feed" && (
                      <div className="flex-1 flex flex-col">
                        <div className="px-4 py-3 border-b border-[#2C2C2E] bg-[#131313] flex items-center justify-between shrink-0">
                          <button
                            onClick={() => setSelectedScreenId("discover_search")}
                            className="text-neutral-400 hover:text-white cursor-pointer"
                          >
                            <Search className="w-4 h-4" />
                          </button>
                          <span className="font-bold tracking-tight text-white font-mono text-sm">
                            PULSE
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedScreenId("notifications_hub")}
                              className="relative text-neutral-400 hover:text-white cursor-pointer"
                            >
                              <Bell className="w-4 h-4" />
                              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#13E1BC]" />
                            </button>
                            <button
                              onClick={() => setSelectedScreenId("user_profile")}
                              className="w-5 h-5 rounded-full bg-neutral-800 border border-neutral-700 text-[9px] text-white font-mono font-bold cursor-pointer"
                            >
                              KV
                            </button>
                          </div>
                        </div>

                        <div className="p-3 space-y-3 flex-1">
                          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 text-[11px] font-mono">
                            {["Todos", "Comunidades", "Debates", "Enquetes"].map(
                              (cat) => (
                                <button
                                  key={cat}
                                  onClick={() => setFeedFilter(cat)}
                                  className={`px-2.5 py-1 rounded whitespace-nowrap transition-colors cursor-pointer ${
                                    feedFilter === cat
                                      ? "bg-white text-black font-semibold"
                                      : "bg-[#1c1b1b] border border-[#2C2C2E] text-neutral-400 hover:text-white"
                                  }`}
                                >
                                  {cat}
                                </button>
                              )
                            )}
                          </div>

                          {(feedFilter === "Todos" ||
                            feedFilter === "Comunidades" ||
                            feedFilter === "Debates") && (
                            <div className="p-3 bg-[#161618] border border-[#2C2C2E] rounded-xl space-y-2.5">
                              <div className="flex items-start justify-between">
                                <div>
                                  <div className="text-[11px] font-semibold text-white">
                                    Marcus Vance
                                  </div>
                                  <div className="text-[10px] font-mono text-neutral-400">
                                    c/DesignEthics · #DesignSystems
                                  </div>
                                </div>
                                <span className="text-[10px] font-mono text-neutral-500">
                                  24m
                                </span>
                              </div>

                              <h4
                                onClick={() => setSelectedScreenId("post_detail")}
                                className="text-xs font-semibold text-white leading-snug hover:underline cursor-pointer"
                              >
                                Como manter consistência visual sem engessar o time?
                              </h4>

                              <p className="text-[11px] text-neutral-300 leading-relaxed">
                                Um bom Design System acelera decisões repetitivas e deixa tempo livre para resolver problemas reais do usuário.
                              </p>

                              <div className="pt-2 border-t border-[#2C2C2E] flex items-center justify-between text-neutral-400 text-[10px] font-mono">
                                <div className="flex items-center gap-3">
                                  <button
                                    onClick={() => setReposted(!reposted)}
                                    className={`flex items-center gap-1 cursor-pointer ${
                                      reposted ? "text-white font-bold" : "hover:text-white"
                                    }`}
                                  >
                                    <Repeat2 className="w-3.5 h-3.5" />
                                    <span>{reposted ? "Compartilhado" : "Compartilhar"}</span>
                                  </button>
                                  <button
                                    onClick={() => setSelectedScreenId("post_detail")}
                                    className="flex items-center gap-1 hover:text-white cursor-pointer"
                                  >
                                    <MessageSquare className="w-3.5 h-3.5" />
                                    <span>38 respostas</span>
                                  </button>
                                </div>
                                <button
                                  onClick={() => setBookmarked(!bookmarked)}
                                  className="cursor-pointer"
                                  aria-label="Salvar post"
                                >
                                  <Bookmark
                                    className={`w-3.5 h-3.5 ${
                                      bookmarked ? "fill-white text-white" : ""
                                    }`}
                                  />
                                </button>
                              </div>
                            </div>
                          )}

                          {(feedFilter === "Todos" || feedFilter === "Enquetes") && (
                            <div className="p-3 bg-[#161618] border border-[#2C2C2E] rounded-xl space-y-2">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-semibold text-white">
                                  Elena · c/ProductOps
                                </span>
                                <span className="text-[9px] font-mono px-1.5 py-0.5 bg-neutral-900 border border-neutral-700 text-neutral-300 rounded">
                                  ENQUETE
                                </span>
                              </div>
                              <p className="text-xs text-white font-medium">
                                O que mais ajuda no alinhamento com engenharia?
                              </p>
                              <div className="space-y-1.5 text-[11px] font-mono">
                                {[
                                  "Protótipo navegável",
                                  "Critérios de aceite claros",
                                  "Revisão rápida juntos",
                                ].map((opt, idx) => {
                                  const total = pollVotes.reduce((a, b) => a + b, 0);
                                  const pct = Math.round((pollVotes[idx] / total) * 100);
                                  const isChosen = pollVoted === idx;
                                  return (
                                    <button
                                      key={idx}
                                      onClick={() => handlePollVote(idx)}
                                      className={`w-full text-left p-2 rounded border relative overflow-hidden transition-all cursor-pointer ${
                                        isChosen
                                          ? "border-white bg-neutral-900 text-white font-bold"
                                          : "border-[#2C2C2E] bg-neutral-900/40 text-neutral-300"
                                      }`}
                                    >
                                      <div className="relative z-10 flex items-center justify-between">
                                        <span className="truncate pr-2">{opt}</span>
                                        <span className="text-[10px] text-white">{pct}%</span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* 02: DISCOVER */}
                    {selectedScreenId === "discover_search" && (
                      <div className="flex-1 flex flex-col p-3 space-y-3 font-mono">
                        <h4 className="font-bold text-white text-sm border-b border-neutral-800 pb-2 font-sans">
                          Explorar Assuntos
                        </h4>
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-neutral-500" />
                          <input
                            type="text"
                            placeholder="Buscar temas ou comunidades..."
                            className="w-full bg-[#161618] border border-neutral-800 rounded-lg pl-8 pr-4 py-2 text-[11px] text-white focus:outline-none"
                          />
                        </div>
                        <div className="divide-y divide-neutral-800 border border-neutral-800 rounded-lg bg-[#161618] text-[11px]">
                          {[
                            { num: "01", tag: "#DesignSystems", disc: "420 conversas" },
                            { num: "02", tag: "#PesquisaUX", disc: "310 conversas" },
                            { num: "03", tag: "#ArquiteturaWeb", disc: "195 conversas" },
                          ].map((t) => (
                            <div
                              key={t.num}
                              onClick={() => setSelectedScreenId("community_page")}
                              className="p-2.5 flex items-center justify-between hover:bg-neutral-900 cursor-pointer"
                            >
                              <div>
                                <div className="text-white font-medium">{t.tag}</div>
                                <div className="text-[10px] text-neutral-500 font-sans">
                                  {t.disc}
                                </div>
                              </div>
                              <ArrowRight className="w-3 h-3 text-neutral-500" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 03: COMMUNITY */}
                    {selectedScreenId === "community_page" && (
                      <div className="flex-1 flex flex-col font-mono text-xs">
                        <div className="h-20 bg-neutral-900 border-b border-neutral-800 p-3 flex flex-col justify-end">
                          <h4 className="text-sm font-bold text-white font-sans">
                            c/BrutalistForm
                          </h4>
                          <span className="text-[10px] text-neutral-400">
                            Comunidade de Arquitetura &amp; Forma
                          </span>
                        </div>
                        <div className="p-3 space-y-2.5">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-white font-bold">12.4k membros</span>
                            <button
                              onClick={() => handleToggleCommunity("c/BrutalistForm")}
                              className="px-2.5 py-1 bg-white text-black font-bold rounded cursor-pointer"
                            >
                              {joinedCommunities.includes("c/BrutalistForm")
                                ? "Participando"
                                : "Participar"}
                            </button>
                          </div>
                          <div className="p-2.5 bg-[#161618] border border-neutral-800 rounded space-y-1">
                            <span className="text-[9px] text-neutral-400 font-bold block">
                              PROPÓSITO DO GRUPO
                            </span>
                            <p className="text-xs text-white font-sans">
                              Espaço para trocar referências visuais, livros e análises sem autopromoção.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 04: POST DETAIL */}
                    {selectedScreenId === "post_detail" && (
                      <div className="flex-1 flex flex-col p-3 space-y-3 font-sans">
                        <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                          <button
                            onClick={() => setSelectedScreenId("home_feed")}
                            className="text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-1 cursor-pointer"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" /> Voltar
                          </button>
                          <span className="font-mono text-[10px] text-neutral-400">
                            c/DesignEthics
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-white">
                          Como manter consistência visual sem engessar o time?
                        </h3>
                        <p className="text-[11px] text-neutral-300 leading-relaxed">
                          Padronizar botões, tabelas e estados de erro economiza horas da engenharia e deixa mais tempo para ouvir o usuário.
                        </p>
                        <div className="flex items-center justify-between pt-2 border-t border-neutral-800 text-[10px] font-mono">
                          <button
                            onClick={handlePulseToggle}
                            className={`flex items-center gap-1 cursor-pointer ${
                              isPulsed ? "text-white font-bold" : "text-neutral-400"
                            }`}
                          >
                            <Zap className="w-3.5 h-3.5" />
                            <span>{pulsedCount} recomendações</span>
                          </button>
                          <span className="text-neutral-400">38 respostas</span>
                        </div>
                      </div>
                    )}

                    {/* 05: CREATE POST */}
                    {selectedScreenId === "create_post" && (
                      <form
                        onSubmit={handlePublish}
                        className="flex-1 flex flex-col p-3 space-y-3 font-mono text-xs"
                      >
                        <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                          <button
                            type="button"
                            onClick={() => setSelectedScreenId("home_feed")}
                            className="text-neutral-400 hover:text-white cursor-pointer"
                          >
                            Cancelar
                          </button>
                          <span className="font-bold text-white text-xs">Novo Post</span>
                          <button
                            type="submit"
                            className="px-3 py-1 bg-white text-black font-bold rounded-full text-[10px] cursor-pointer"
                          >
                            Publicar
                          </button>
                        </div>
                        <div className="text-[10px] text-neutral-400">
                          Comunidade: <strong className="text-white">c/DesignEthics</strong>
                        </div>
                        <input
                          type="text"
                          placeholder="Título do post"
                          value={composerTitle}
                          onChange={(e) => setComposerTitle(e.target.value)}
                          className="w-full bg-transparent border-b border-neutral-800 py-1 text-white font-bold focus:outline-none text-xs font-sans"
                        />
                        <textarea
                          rows={4}
                          placeholder="Escreva sua ideia ou pergunta..."
                          value={composerBody}
                          onChange={(e) => setComposerBody(e.target.value)}
                          className="w-full bg-transparent text-[11px] text-neutral-200 focus:outline-none resize-none font-sans"
                        />
                      </form>
                    )}

                    {/* 06: ONBOARDING */}
                    {selectedScreenId === "onboarding_experience" && (
                      <div className="flex-1 flex flex-col p-3 space-y-3 font-sans">
                        <span className="font-mono text-[10px] text-neutral-400">
                          PASSO 1 DE 2
                        </span>
                        <h4 className="text-sm font-bold text-white">
                          Sobre o que você gosta de ler?
                        </h4>
                        <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                          {[
                            "Design Systems",
                            "Arquitetura",
                            "Tipografia",
                            "Inteligência Artificial",
                            "Pesquisa UX",
                          ].map((t) => (
                            <button
                              key={t}
                              onClick={() => handleToggleTopic(t)}
                              className={`px-2.5 py-1 rounded-full border cursor-pointer ${
                                onboardingSelectedTopics.includes(t)
                                  ? "bg-white text-black font-bold border-white"
                                  : "bg-[#161618] border-neutral-800 text-neutral-400"
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedScreenId("home_feed");
                            showToast("Feed montado com seus temas!");
                          }}
                          className="w-full py-2 bg-white text-black font-mono font-bold text-xs rounded mt-auto cursor-pointer"
                        >
                          Abrir meu feed →
                        </button>
                      </div>
                    )}

                    {/* 07: NOTIFICATIONS */}
                    {selectedScreenId === "notifications_hub" && (
                      <div className="flex-1 flex flex-col p-3 space-y-2 font-mono text-xs">
                        <h4 className="font-bold text-white text-xs border-b border-neutral-800 pb-1.5">
                          AVISOS RECENTES
                        </h4>
                        <div className="p-2.5 bg-[#161618] border border-neutral-800 rounded font-sans text-[11px]">
                          Lara respondeu ao seu tópico em <strong>c/DesignEthics</strong>.
                        </div>
                        <div className="p-2.5 bg-[#161618] border border-neutral-800 rounded font-sans text-[11px]">
                          Novo guia fixado na comunidade <strong>c/BrutalistForm</strong>.
                        </div>
                      </div>
                    )}

                    {/* 08: SAVED */}
                    {selectedScreenId === "saved_library" && (
                      <div className="flex-1 flex flex-col p-3 space-y-2 font-mono text-xs">
                        <h4 className="font-bold text-white text-xs border-b border-neutral-800 pb-1.5">
                          SALVOS PARA LER DEPOIS
                        </h4>
                        <div className="p-2.5 bg-[#161618] border border-neutral-800 rounded font-sans text-[11px]">
                          Boas práticas em tabelas B2B · 4 min de leitura
                        </div>
                        <div className="p-2.5 bg-[#161618] border border-neutral-800 rounded font-sans text-[11px]">
                          Tipografia legível no mobile · 6 min de leitura
                        </div>
                      </div>
                    )}

                    {/* 09: PROFILE */}
                    {selectedScreenId === "user_profile" && (
                      <div className="flex-1 flex flex-col p-3 space-y-2.5 font-sans text-xs">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full bg-neutral-800 border border-white flex items-center justify-center font-mono font-bold text-white">
                            KV
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-sm">Kaelen Vance</h4>
                            <p className="text-[10px] text-neutral-400 font-mono">
                              @kaelen · Product &amp; Systems
                            </p>
                          </div>
                        </div>
                        <p className="text-[11px] text-neutral-300">
                          Escrevendo sobre interfaces limpas, comunidades e arquitetura da informação.
                        </p>
                      </div>
                    )}

                    {/* 10: EMPTY / OFFLINE */}
                    {selectedScreenId === "empty_error_states" && (
                      <div className="flex-1 flex flex-col p-4 items-center justify-center text-center space-y-2.5 font-mono">
                        <Radio className="w-6 h-6 text-neutral-400" />
                        <h4 className="text-xs font-bold text-white">
                          Ainda sem posts neste tema hoje
                        </h4>
                        <p className="text-[10px] text-neutral-400 font-sans">
                          Que tal puxar a primeira conversa nesta comunidade?
                        </p>
                        <button
                          onClick={() => setSelectedScreenId("create_post")}
                          className="px-3 py-1.5 bg-white text-black font-bold text-[10px] rounded cursor-pointer"
                        >
                          Criar primeiro post
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Bottom Tab Bar */}
                  <div className="px-4 py-2 border-t border-[#2C2C2E] bg-[#131313] flex items-center justify-between text-neutral-400 shrink-0">
                    <button
                      onClick={() => setSelectedScreenId("home_feed")}
                      className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                        selectedScreenId === "home_feed" ? "text-white font-bold" : ""
                      }`}
                    >
                      <Compass className="w-4 h-4" />
                      <span className="text-[8px] font-mono">Início</span>
                    </button>
                    <button
                      onClick={() => setSelectedScreenId("discover_search")}
                      className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                        selectedScreenId === "discover_search" ? "text-white font-bold" : ""
                      }`}
                    >
                      <Search className="w-4 h-4" />
                      <span className="text-[8px] font-mono">Buscar</span>
                    </button>
                    <button
                      onClick={() => setSelectedScreenId("create_post")}
                      className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center font-bold text-sm cursor-pointer"
                      title="Novo Post"
                    >
                      +
                    </button>
                    <button
                      onClick={() => setSelectedScreenId("community_page")}
                      className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                        selectedScreenId === "community_page" ? "text-white font-bold" : ""
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      <span className="text-[8px] font-mono">Grupos</span>
                    </button>
                    <button
                      onClick={() => setSelectedScreenId("user_profile")}
                      className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                        selectedScreenId === "user_profile" ? "text-white font-bold" : ""
                      }`}
                    >
                      <User className="w-4 h-4" />
                      <span className="text-[8px] font-mono">Perfil</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="w-28 h-1 bg-neutral-700 rounded-full mx-auto mt-2.5" />
            </div>
          </div>

          {/* Right Column: Short, Direct Summary of Selected Screen */}
          <div className="lg:col-span-7 space-y-5">
            <div className="p-6 border border-neutral-800 bg-neutral-900/50 rounded-lg space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-xs font-mono bg-white text-black font-semibold rounded">
                    TELA {selectedScreen.number}
                  </span>
                  <span className="text-xs font-mono text-neutral-400 uppercase">
                    {selectedScreen.category}
                  </span>
                </div>
                <button
                  onClick={() => setFullscreenImage(selectedScreen.image)}
                  className="text-xs font-mono text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Ampliar imagem</span>
                </button>
              </div>

              <h4 className="text-xl sm:text-2xl font-semibold text-white">
                {selectedScreen.name}
              </h4>

              <p className="text-sm text-neutral-300 leading-relaxed">
                {selectedScreen.summary}
              </p>

              <ul className="space-y-2 pt-2 border-t border-neutral-800 text-xs text-neutral-300">
                {selectedScreen.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#13E1BC] font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-2">
                {viewMode !== "simulator" ? (
                  <button
                    onClick={() => setViewMode("simulator")}
                    className="px-4 py-2 bg-white text-black text-xs font-mono font-semibold rounded hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Testar esta tela no Simulador →
                  </button>
                ) : (
                  <button
                    onClick={() => setViewMode("render")}
                    className="px-4 py-2 bg-neutral-800 text-white text-xs font-mono font-semibold rounded hover:bg-neutral-700 transition-colors cursor-pointer"
                  >
                    Ver arte em Alta Resolução
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* MODE 3: 10-SCREEN CLEAN GRID */
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <h4 className="text-base sm:text-lg font-medium text-white">
              Visão Geral das 10 Telas do Aplicativo
            </h4>
            <button
              onClick={() => setViewMode("simulator")}
              className="px-3 py-1.5 bg-white text-black font-mono text-xs font-semibold rounded hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              Voltar ao Simulador
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SCREENS.map((screen) => (
              <div
                key={screen.id}
                className="p-3 bg-neutral-900/50 border border-neutral-800 rounded-lg space-y-2.5 flex flex-col justify-between hover:border-neutral-600 transition-all group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-white font-bold">{screen.number}</span>
                    <span className="text-neutral-500 uppercase">{screen.category}</span>
                  </div>

                  <div
                    onClick={() => setFullscreenImage(screen.image)}
                    className="relative aspect-[9/19] w-full rounded overflow-hidden border border-neutral-800 bg-black cursor-zoom-in"
                  >
                    <Image
                      src={screen.image}
                      alt={screen.name}
                      fill
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      sizes="220px"
                    />
                  </div>

                  <h5 className="font-medium text-white text-xs truncate">
                    {screen.name}
                  </h5>
                </div>

                <button
                  onClick={() => jumpToSimulatorScreen(screen.id)}
                  className="w-full py-1.5 bg-neutral-950 border border-neutral-800 hover:border-white text-neutral-300 hover:text-white font-mono text-[10px] rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Abrir</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Image Zoom Modal */}
      {fullscreenImage && (
        <div
          onClick={() => setFullscreenImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <div className="relative max-w-md w-full h-[88vh] flex flex-col items-center">
            <button
              onClick={() => setFullscreenImage(null)}
              className="absolute -top-9 right-0 text-white font-mono text-xs flex items-center gap-1.5 hover:text-neutral-300 cursor-pointer"
            >
              <Minimize2 className="w-4 h-4" />
              <span>Fechar [ESC]</span>
            </button>
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
              <Image
                src={fullscreenImage}
                alt="Tela ampliada"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
