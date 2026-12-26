"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  Bookmark,
  Captions,
  Download,
  Focus,
  ListChecks,
  ListVideo,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Search,
  Share2,
  SkipBack,
  SkipForward,
  ThumbsUp,
  Trash2,
  Copy,
  FileText,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  STUDIO_CHAPTERS as CHAPTERS,
  STUDIO_COMMENTS as COMMENTS,
  STUDIO_RECOMMENDED as RECOMMENDED,
  STUDIO_SUMMARY as SUMMARY,
  STUDIO_TRANSCRIPT as TRANSCRIPT,
  STUDIO_VIDEO as VIDEO,
  fmt,
} from "./frameStudioData";

const CORAL = "#FF5352";
const MATCH = "#FACC15";
const SPEEDS = [1, 1.25, 1.5, 2];

type Tab = "chapters" | "transcript" | "notes" | "summary";
type Note = { id: number; t: number; text: string; seed?: boolean };

const SEED_NOTE = { pt: "Cruz = ausência de concreto. Luz como material.", en: "Cross = absence of concrete. Light as material." };

const UI = {
  pt: {
    search: "Buscar vídeos",
    simulated: "Vídeo simulado",
    chapter: "Capítulo",
    tabs: { chapters: "Capítulos", transcript: "Transcrição", notes: "Notas", summary: "Resumo" },
    subscribe: "Inscrever-se",
    like: "Curtir",
    save: "Salvar",
    share: "Compartilhar",
    focus: "Modo foco",
    focusOn: "Modo foco ligado: recomendações e comentários escondidos",
    focusOff: "Modo foco desligado",
    searchVideo: "Buscar no que foi dito",
    results: (n: number) => (n === 1 ? "1 trecho" : `${n} trechos`),
    noResults: (q: string) => `Nada com "${q}" na fala. Tente outra palavra ou procure pelos capítulos.`,
    notePh: (t: string) => `Anotar em ${t}`,
    noteHint: "Enter salva. O vídeo continua rodando.",
    notesEmpty: "Nenhuma nota ainda. Aperte N a qualquer momento para anotar.",
    export: "Baixar .md",
    exported: "Notas baixadas em .md",
    saved: (t: string) => `Nota salva em ${t}`,
    summaryTitle: "O vídeo em 4 pontos",
    summaryNote: "Cada ponto leva ao minuto em que o assunto começa.",
    copy: "Copiar resumo",
    copied: "Resumo copiado",
    comments: (n: number) => `${n} comentários`,
    upNext: "A seguir",
    hiddenByFocus: "Escondido pelo modo foco",
    shortcuts: "Clique no player e use o teclado: Espaço, J/L, [ ], N, /, F, C",
    showMore: "mostrar mais",
    duration: "duração",
    now: "agora",
  },
  en: {
    search: "Search videos",
    simulated: "Simulated video",
    chapter: "Chapter",
    tabs: { chapters: "Chapters", transcript: "Transcript", notes: "Notes", summary: "Summary" },
    subscribe: "Subscribe",
    like: "Like",
    save: "Save",
    share: "Share",
    focus: "Focus mode",
    focusOn: "Focus mode on: recommendations and comments hidden",
    focusOff: "Focus mode off",
    searchVideo: "Search what was said",
    results: (n: number) => (n === 1 ? "1 match" : `${n} matches`),
    noResults: (q: string) => `No "${q}" in the speech. Try another word or browse the chapters.`,
    notePh: (t: string) => `Note at ${t}`,
    noteHint: "Enter saves. The video keeps playing.",
    notesEmpty: "No notes yet. Press N anytime to take one.",
    export: "Download .md",
    exported: "Notes downloaded as .md",
    saved: (t: string) => `Note saved at ${t}`,
    summaryTitle: "The video in 4 points",
    summaryNote: "Each point jumps to the minute where the topic starts.",
    copy: "Copy summary",
    copied: "Summary copied",
    comments: (n: number) => `${n} comments`,
    upNext: "Up next",
    hiddenByFocus: "Hidden by focus mode",
    shortcuts: "Click the player and use the keyboard: Space, J/L, [ ], N, /, F, C",
    showMore: "show more",
    duration: "duration",
    now: "now",
  },
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

function Highlight({ text, query }: { text: string; query: string }) {
  const q = norm(query.trim());
  if (q.length < 2) return <>{text}</>;
  const n = norm(text);
  const parts: ReactNode[] = [];
  let i = 0;
  let idx = n.indexOf(q);
  while (idx !== -1) {
    if (idx > i) parts.push(text.slice(i, idx));
    parts.push(
      <mark key={idx} className="rounded bg-[#FACC15] px-0.5 text-black">
        {text.slice(idx, idx + q.length)}
      </mark>
    );
    i = idx + q.length;
    idx = n.indexOf(q, i);
  }
  parts.push(text.slice(i));
  return <>{parts}</>;
}

export default function FrameStudio() {
  const { locale } = useLanguage();
  const t = UI[locale];
  const D = VIDEO.duration;

  const [time, setTime] = useState(214);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tab, setTab] = useState<Tab>("chapters");
  const [query, setQuery] = useState("");
  const [notes, setNotes] = useState<Note[]>([
    { id: 1, t: 238, text: "", seed: true },
  ]);
  const [draft, setDraft] = useState("");
  const [focus, setFocus] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [hover, setHover] = useState<{ x: number; t: number } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // reprodução simulada
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setTime((prev) => {
        const next = prev + 0.25 * speed;
        if (next >= D) {
          setPlaying(false);
          return D;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing, speed, D]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  const chapterIdx = useMemo(() => {
    let i = 0;
    CHAPTERS.forEach((c, k) => {
      if (time >= c.start) i = k;
    });
    return i;
  }, [time]);
  const lineIdx = useMemo(() => {
    let i = 0;
    TRANSCRIPT.forEach((l, k) => {
      if (time >= l.start) i = k;
    });
    return i;
  }, [time]);

  const chapter = CHAPTERS[chapterIdx];
  const chapterEnd = CHAPTERS[chapterIdx + 1]?.start ?? D;
  const chapterProgress = (time - chapter.start) / (chapterEnd - chapter.start);

  const q = query.trim();
  const matches = useMemo(
    () => (q.length >= 2 ? TRANSCRIPT.filter((l) => norm(l.text[locale]).includes(norm(q))) : []),
    [q, locale]
  );

  const seek = useCallback((s: number) => setTime(Math.min(D, Math.max(0, s))), [D]);

  // a transcrição acompanha a fala sem rolar a página
  useEffect(() => {
    if (tab !== "transcript" || q.length >= 2) return;
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-line="${lineIdx}"]`);
    if (list && el) list.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
  }, [lineIdx, tab, q]);

  const addNote = () => {
    const text = draft.trim();
    if (!text) {
      setNotes((n) => [...n, { id: Date.now(), t: time, text: chapter.title[locale] }]);
    } else {
      setNotes((n) => [...n, { id: Date.now(), t: time, text }]);
    }
    setDraft("");
    setToast(t.saved(fmt(time)));
  };

  const exportNotes = () => {
    const sorted = [...notes].sort((a, b) => a.t - b.t);
    const md = `# ${VIDEO.title[locale]}\n${VIDEO.channel}\n\n${sorted.map((n) => `- [${fmt(n.t)}] ${n.seed ? SEED_NOTE[locale] : n.text}`).join("\n")}\n`;
    const url = URL.createObjectURL(new Blob([md], { type: "text/markdown" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "frame-notas.md";
    a.click();
    URL.revokeObjectURL(url);
    setToast(t.exported);
  };

  const copySummary = () => {
    const txt = SUMMARY.map((s) => `${fmt(s.start)} ${s.text[locale]}`).join("\n");
    navigator.clipboard?.writeText(txt).catch(() => undefined);
    setToast(t.copied);
  };

  const toggleFocus = () => {
    const next = !focus;
    setFocus(next);
    setToast(next ? t.focusOn : t.focusOff);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const typing = target.tagName === "INPUT" || target.tagName === "TEXTAREA";
    if (typing) {
      if (e.key === "Escape") {
        target.blur();
        rootRef.current?.focus();
      }
      return;
    }
    const k = e.key.toLowerCase();
    const map: Record<string, () => void> = {
      " ": () => setPlaying((p) => !p),
      k: () => setPlaying((p) => !p),
      j: () => seek(time - 10),
      l: () => seek(time + 10),
      arrowleft: () => seek(time - 5),
      arrowright: () => seek(time + 5),
      "[": () => seek(time - chapter.start > 3 ? chapter.start : CHAPTERS[Math.max(0, chapterIdx - 1)].start),
      "]": () => seek(CHAPTERS[Math.min(CHAPTERS.length - 1, chapterIdx + 1)].start),
      n: () => {
        setTab("notes");
        setTimeout(() => noteRef.current?.focus(), 0);
      },
      "/": () => {
        setTab("transcript");
        setTimeout(() => searchRef.current?.focus(), 0);
      },
      f: toggleFocus,
      c: () => setCaptions((c) => !c),
    };
    if (map[k]) {
      e.preventDefault();
      map[k]();
    }
  };

  const onBarMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = barRef.current?.getBoundingClientRect();
    if (!r) return;
    const x = Math.min(r.width, Math.max(0, e.clientX - r.left));
    setHover({ x, t: (x / r.width) * D });
  };
  const onBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = barRef.current?.getBoundingClientRect();
    if (!r) return;
    seek(((e.clientX - r.left) / r.width) * D);
  };
  const hoverChapter = hover ? [...CHAPTERS].reverse().find((c) => hover.t >= c.start) ?? CHAPTERS[0] : null;

  const TimeBtn = ({ s, className = "" }: { s: number; className?: string }) => (
    <button
      type="button"
      onClick={() => seek(s)}
      className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-xs tabular-nums transition-colors hover:bg-[#FF5352]/15 ${className}`}
      style={{ color: "#FF8A88" }}
    >
      {fmt(s)}
    </button>
  );

  const withTimes = (text: string) =>
    text.split(/(\d{2}:\d{2})/).map((part, i) =>
      /^\d{2}:\d{2}$/.test(part) ? (
        <TimeBtn key={i} s={Number(part.slice(0, 2)) * 60 + Number(part.slice(3))} className="inline px-1 py-0" />
      ) : (
        <span key={i}>{part}</span>
      )
    );

  const tabs: { id: Tab; icon: typeof ListVideo; badge?: number }[] = [
    { id: "chapters", icon: ListVideo },
    { id: "transcript", icon: FileText, badge: matches.length || undefined },
    { id: "notes", icon: NotebookPen, badge: notes.length || undefined },
    { id: "summary", icon: ListChecks },
  ];

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      onKeyDown={onKey}
      aria-label={locale === "en" ? "Frame prototype" : "Protótipo Frame"}
      className="relative overflow-hidden rounded-3xl bg-[#0E0F11] text-[#F4F4F5] outline-none ring-1 ring-white/10 focus-visible:ring-2 focus-visible:ring-[#FF5352]"
    >
      {/* barra do app */}
      <div className="flex items-center gap-4 border-b border-white/[0.06] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: CORAL }}>
            <Play className="h-3.5 w-3.5 text-white" fill="currentColor" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">Frame</span>
        </div>
        <div className="mx-auto hidden w-full max-w-md items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm text-white/40 ring-1 ring-white/[0.06] sm:flex">
          <Search className="h-4 w-4" />
          {t.search}
        </div>
        <span className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#3DDBB0] text-sm font-semibold text-[#0B100E] sm:ml-0">
          M
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* VÍDEO + INFO */}
        <div className="min-w-0 space-y-4 lg:col-start-1 lg:row-start-1">
          <div
            className={`group relative aspect-video overflow-hidden rounded-2xl bg-black transition-shadow ${
              focus ? "shadow-[0_0_0_2px_#FF5352,0_30px_80px_-20px_rgba(255,83,82,0.35)]" : ""
            }`}
          >
            {CHAPTERS.map((c, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={c.image}
                src={c.image}
                alt=""
                aria-hidden={i !== chapterIdx}
                className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out"
                style={{
                  opacity: i === chapterIdx ? 1 : 0,
                  transform: `scale(${i === chapterIdx ? 1 + 0.06 * chapterProgress : 1.02})`,
                }}
              />
            ))}
            <button
              type="button"
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying((p) => !p)}
              className="absolute inset-0 z-10"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden items-start justify-between sm:flex bg-gradient-to-b from-black/60 to-transparent p-3 sm:p-4">
              <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-medium backdrop-blur">
                {t.chapter} {chapterIdx + 1} · {chapter.title[locale]}
              </span>
              <span className="rounded-full bg-black/50 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/60 backdrop-blur">
                {t.simulated}
              </span>
            </div>
            {!playing && (
              <span className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 ring-1 ring-white/20 backdrop-blur">
                <Play className="ml-1 h-7 w-7 text-white" fill="currentColor" />
              </span>
            )}
            {captions && (
              <p className="pointer-events-none absolute inset-x-0 bottom-[4.5rem] z-20 mx-auto w-fit max-w-[90%] rounded-lg bg-black/75 px-2.5 py-1 text-center text-xs leading-snug sm:bottom-24 sm:px-3 sm:py-1.5 sm:text-base">
                {TRANSCRIPT[lineIdx].text[locale]}
              </p>
            )}

            {/* controles */}
            <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-3 pb-2.5 pt-8 sm:px-4">
              {/* barra com capítulos */}
              <div
                ref={barRef}
                role="slider"
                aria-label={locale === "en" ? "Timeline" : "Barra de tempo"}
                aria-valuemin={0}
                aria-valuemax={D}
                aria-valuenow={Math.round(time)}
                aria-valuetext={fmt(time)}
                tabIndex={-1}
                onMouseMove={onBarMove}
                onMouseLeave={() => setHover(null)}
                onClick={onBarClick}
                className="relative flex h-5 cursor-pointer items-center"
              >
                {CHAPTERS.map((c, i) => {
                  const end = CHAPTERS[i + 1]?.start ?? D;
                  const w = ((end - c.start) / D) * 100;
                  const fill = Math.min(1, Math.max(0, (time - c.start) / (end - c.start)));
                  const hovered = hoverChapter === c;
                  return (
                    <div
                      key={c.start}
                      className={`relative mr-[3px] overflow-hidden rounded-full bg-white/25 transition-all last:mr-0 ${
                        hovered ? "h-2" : "h-1"
                      }`}
                      style={{ width: `${w}%` }}
                    >
                      <div className="absolute inset-y-0 left-0" style={{ width: `${fill * 100}%`, background: CORAL }} />
                    </div>
                  );
                })}
                {matches.map((m) => (
                  <span
                    key={`m${m.start}`}
                    className="pointer-events-none absolute top-0 h-5 w-[3px] -translate-x-1/2 rounded-full"
                    style={{ left: `${(m.start / D) * 100}%`, background: MATCH }}
                  />
                ))}
                {notes.map((n) => (
                  <span
                    key={`n${n.id}`}
                    className="pointer-events-none absolute -top-1.5 h-2 w-2 -translate-x-1/2 rotate-45 rounded-[2px] bg-white"
                    style={{ left: `${(n.t / D) * 100}%` }}
                  />
                ))}
                <span
                  className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-black/40"
                  style={{ left: `${(time / D) * 100}%`, background: CORAL }}
                />
                {hover && hoverChapter && (
                  <div
                    className="pointer-events-none absolute bottom-7 z-40 w-40 -translate-x-1/2 overflow-hidden rounded-xl bg-[#18191C] shadow-2xl ring-1 ring-white/15"
                    style={{ left: `clamp(80px, ${hover.x}px, calc(100% - 80px))` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={hoverChapter.image} alt="" className="aspect-video w-full object-cover" />
                    <div className="space-y-0.5 px-2.5 py-2">
                      <p className="truncate text-xs font-semibold">{hoverChapter.title[locale]}</p>
                      <p className="font-mono text-[11px] text-white/60">{fmt(hover.t)}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-1.5 flex items-center gap-1 text-white sm:gap-2">
                <CtrlBtn label={playing ? "Pause (K)" : "Play (K)"} onClick={() => setPlaying((p) => !p)}>
                  {playing ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="h-5 w-5" fill="currentColor" />}
                </CtrlBtn>
                <CtrlBtn label="−10s (J)" onClick={() => seek(time - 10)}>
                  <RotateCcw className="h-4 w-4" />
                </CtrlBtn>
                <CtrlBtn label="+10s (L)" onClick={() => seek(time + 10)}>
                  <RotateCw className="h-4 w-4" />
                </CtrlBtn>
                <span className="ml-1 truncate text-xs tabular-nums text-white/80 sm:text-sm">
                  {fmt(time)} <span className="hidden text-white/40 sm:inline">/ {fmt(D)}</span>
                  <span className="hidden text-white/60 md:inline"> · {chapter.title[locale]}</span>
                </span>
                <span className="ml-auto" />
                <CtrlBtn label="[" onClick={() => seek(CHAPTERS[Math.max(0, chapterIdx - 1)].start)} className="hidden sm:flex">
                  <SkipBack className="h-4 w-4" />
                </CtrlBtn>
                <CtrlBtn label="]" onClick={() => seek(CHAPTERS[Math.min(CHAPTERS.length - 1, chapterIdx + 1)].start)} className="hidden sm:flex">
                  <SkipForward className="h-4 w-4" />
                </CtrlBtn>
                <CtrlBtn label="CC (C)" active={captions} onClick={() => setCaptions((c) => !c)}>
                  <Captions className="h-4 w-4" />
                </CtrlBtn>
                <button
                  type="button"
                  onClick={() => setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])}
                  className="rounded-md px-2 py-1 text-xs font-semibold tabular-nums hover:bg-white/10"
                >
                  {speed}x
                </button>
                <CtrlBtn label={`${t.focus} (F)`} active={focus} onClick={toggleFocus}>
                  <Focus className="h-4 w-4" />
                </CtrlBtn>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold leading-snug tracking-tight sm:text-xl">{VIDEO.title[locale]}</h3>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4C27A] text-sm font-bold text-[#3A2A10]">EV</span>
              <div className="mr-2">
                <p className="text-sm font-semibold">{VIDEO.channel}</p>
                <p className="text-xs text-white/50">{VIDEO.subscribers[locale]}</p>
              </div>
              <button type="button" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/90">
                {t.subscribe}
              </button>
              <div className="flex flex-wrap gap-2 sm:ml-auto">
                <Pill icon={ThumbsUp}>{VIDEO.likes[locale]}</Pill>
                <Pill icon={Bookmark}>{t.save}</Pill>
                <Pill icon={Share2} className="hidden sm:inline-flex">
                  {t.share}
                </Pill>
                <Pill icon={Focus} active={focus} onClick={toggleFocus}>
                  {t.focus}
                </Pill>
              </div>
            </div>
            {!focus && (
              <div className="rounded-2xl bg-white/[0.05] p-4 text-sm">
                <p className="font-medium text-white/80">{VIDEO.views[locale]}</p>
                <p className="mt-1.5 leading-relaxed text-white/70">{VIDEO.description[locale]}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHAPTERS.slice(1).map((c) => (
                    <button
                      key={c.start}
                      type="button"
                      onClick={() => seek(c.start)}
                      className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-white/70 hover:bg-white/10"
                    >
                      <span className="font-mono" style={{ color: "#FF8A88" }}>
                        {fmt(c.start)}
                      </span>{" "}
                      {c.title[locale]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* PAINEL + A SEGUIR */}
        <aside className="min-w-0 space-y-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="flex h-[440px] flex-col overflow-hidden rounded-2xl bg-[#16171A] ring-1 ring-white/[0.08] lg:h-[560px]">
            <div role="tablist" className="grid grid-cols-4 gap-1 border-b border-white/[0.06] p-1.5">
              {tabs.map(({ id, icon: Icon, badge }) => (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`relative flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[11px] font-medium transition-colors ${
                    tab === id ? "bg-white/[0.08] text-white" : "text-white/50 hover:bg-white/[0.04] hover:text-white/80"
                  }`}
                >
                  <Icon className="h-4 w-4" style={tab === id ? { color: CORAL } : undefined} />
                  {t.tabs[id]}
                  {badge !== undefined && (
                    <span
                      className="absolute right-1.5 top-1 min-w-[1.1rem] rounded-full px-1 text-[10px] font-semibold leading-4"
                      style={id === "transcript" ? { background: MATCH, color: "#000" } : { background: CORAL, color: "#fff" }}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {tab === "chapters" && (
              <ol className="flex-1 space-y-1 overflow-y-auto p-2">
                {CHAPTERS.map((c, i) => {
                  const end = CHAPTERS[i + 1]?.start ?? D;
                  const active = i === chapterIdx;
                  return (
                    <li key={c.start}>
                      <button
                        type="button"
                        onClick={() => seek(c.start)}
                        className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors ${
                          active ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"
                        }`}
                      >
                        <span className="relative w-24 shrink-0 overflow-hidden rounded-lg">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={c.image} alt="" className="aspect-video w-full object-cover" />
                          {active && (
                            <span className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                              <span className="block h-full" style={{ width: `${chapterProgress * 100}%`, background: CORAL }} />
                            </span>
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium leading-snug">{c.title[locale]}</span>
                          <span className="mt-0.5 block font-mono text-xs text-white/50">
                            {fmt(c.start)} · {Math.round((end - c.start) / 60)} min
                            {active && (
                              <span className="ml-1.5 font-sans font-semibold" style={{ color: CORAL }}>
                                · {t.now}
                              </span>
                            )}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}

            {tab === "transcript" && (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="border-b border-white/[0.06] p-3">
                  <label className="flex items-center gap-2 rounded-xl bg-black/30 px-3 py-2 ring-1 ring-white/10 focus-within:ring-[#FACC15]/70">
                    <Search className="h-4 w-4 text-white/40" />
                    <input
                      ref={searchRef}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={t.searchVideo}
                      className="w-full bg-transparent text-sm outline-none focus-visible:outline-none placeholder:text-white/35"
                    />
                    {query && (
                      <button type="button" aria-label="Limpar" onClick={() => setQuery("")} className="text-white/40 hover:text-white">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </label>
                  {q.length >= 2 && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-white/60">
                      <span className="h-2 w-2 rounded-full" style={{ background: MATCH }} />
                      {t.results(matches.length)}
                    </p>
                  )}
                </div>
                <div ref={listRef} key={q.length >= 2 ? "search" : "all"} className="relative flex-1 space-y-0.5 overflow-y-auto p-2">
                  {q.length >= 2 && matches.length === 0 && <p className="p-3 text-sm leading-relaxed text-white/60">{t.noResults(q)}</p>}
                  {(q.length >= 2 ? matches : TRANSCRIPT).map((l) => {
                    const i = TRANSCRIPT.indexOf(l);
                    const active = i === lineIdx;
                    return (
                      <button
                        key={l.start}
                        type="button"
                        data-line={i}
                        onClick={() => seek(l.start)}
                        className={`flex w-full gap-2 rounded-xl px-2 py-2 text-left text-sm leading-relaxed transition-colors ${
                          active ? "bg-white/[0.08] text-white" : "text-white/60 hover:bg-white/[0.04] hover:text-white/90"
                        }`}
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-xs tabular-nums" style={{ color: active ? CORAL : "#FF8A88" }}>
                          {fmt(l.start)}
                        </span>
                        <span>
                          <Highlight text={l.text[locale]} query={q} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {tab === "notes" && (
              <div className="flex min-h-0 flex-1 flex-col">
                <form
                  className="border-b border-white/[0.06] p-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    addNote();
                  }}
                >
                  <label className="flex items-center gap-2 rounded-xl bg-black/30 px-3 py-2 ring-1 ring-white/10 focus-within:ring-[#FF5352]/70">
                    <NotebookPen className="h-4 w-4 shrink-0" style={{ color: CORAL }} />
                    <input
                      ref={noteRef}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={t.notePh(fmt(time))}
                      className="w-full bg-transparent text-sm outline-none focus-visible:outline-none placeholder:text-white/40"
                    />
                  </label>
                  <p className="mt-2 text-xs text-white/45">{t.noteHint}</p>
                </form>
                <ul className="flex-1 space-y-1 overflow-y-auto p-2">
                  {notes.length === 0 && <li className="p-3 text-sm leading-relaxed text-white/55">{t.notesEmpty}</li>}
                  {[...notes]
                    .sort((a, b) => a.t - b.t)
                    .map((n) => (
                      <li key={n.id} className="group flex items-start gap-2 rounded-xl px-2 py-2 hover:bg-white/[0.04]">
                        <TimeBtn s={n.t} className="mt-0.5" />
                        <p className="flex-1 text-sm leading-relaxed text-white/85">{n.seed ? SEED_NOTE[locale] : n.text}</p>
                        <button
                          type="button"
                          aria-label="Apagar nota"
                          onClick={() => setNotes((all) => all.filter((x) => x.id !== n.id))}
                          className="rounded-md p-1 text-white/30 opacity-0 transition-opacity hover:text-white group-hover:opacity-100 focus:opacity-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                </ul>
                <div className="flex items-center justify-between border-t border-white/[0.06] px-3 py-2.5">
                  <span className="text-xs text-white/45">
                    {notes.length} {locale === "en" ? (notes.length === 1 ? "note" : "notes") : notes.length === 1 ? "nota" : "notas"}
                  </span>
                  <button
                    type="button"
                    disabled={!notes.length}
                    onClick={exportNotes}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1.5 text-xs font-semibold hover:bg-white/[0.14] disabled:opacity-40"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {t.export}
                  </button>
                </div>
              </div>
            )}

            {tab === "summary" && (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 space-y-4 overflow-y-auto p-4">
                  <div>
                    <p className="font-semibold">{t.summaryTitle}</p>
                    <p className="mt-1 text-xs text-white/50">{t.summaryNote}</p>
                  </div>
                  <ol className="space-y-2">
                    {SUMMARY.map((s, i) => (
                      <li key={s.start}>
                        <button
                          type="button"
                          onClick={() => seek(s.start)}
                          className="flex w-full gap-3 rounded-xl bg-white/[0.04] p-3 text-left hover:bg-white/[0.08]"
                        >
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                            style={{ background: CORAL }}
                          >
                            {i + 1}
                          </span>
                          <span className="text-sm leading-relaxed text-white/85">
                            {s.text[locale]}
                            <span className="ml-1.5 font-mono text-xs" style={{ color: "#FF8A88" }}>
                              {fmt(s.start)}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="border-t border-white/[0.06] px-3 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={copySummary}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1.5 text-xs font-semibold hover:bg-white/[0.14]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {t.copy}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold">{t.upNext}</p>
            {focus ? (
              <p className="rounded-xl border border-dashed border-white/10 p-4 text-center text-xs text-white/45">{t.hiddenByFocus}</p>
            ) : (
              <ul className="space-y-3">
                {RECOMMENDED.map((r) => (
                  <li key={r.image} className="flex gap-3">
                    <span className="relative w-36 shrink-0 overflow-hidden rounded-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.image} alt="" className="aspect-video w-full object-cover" />
                      <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 text-[10px] font-medium">{r.duration}</span>
                    </span>
                    <span className="min-w-0">
                      <span className="line-clamp-2 text-sm font-medium leading-snug">{r.title[locale]}</span>
                      <span className="mt-1 block text-xs text-white/50">{r.channel}</span>
                      <span className="block text-xs text-white/40">{r.meta[locale]}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* COMENTÁRIOS */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          {focus ? (
            <p className="rounded-xl border border-dashed border-white/10 p-4 text-center text-xs text-white/45">
              {t.comments(COMMENTS.length)} · {t.hiddenByFocus}
            </p>
          ) : (
            <div className="space-y-4">
              <p className="font-semibold">{t.comments(COMMENTS.length)}</p>
              <ul className="space-y-4">
                {COMMENTS.map((c) => (
                  <li key={c.author} className="flex gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                      style={{ background: c.color, color: c.color === "#3DDBB0" ? "#0B100E" : "#fff" }}
                    >
                      {c.initial}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs">
                        <span className="font-semibold">{c.author}</span>
                        <span className="ml-2 text-white/40">{c.when[locale]}</span>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-white/80">{withTimes(c.text[locale])}</p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/45">
                        <ThumbsUp className="h-3.5 w-3.5" /> {c.likes}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <p className="hidden border-t border-white/[0.06] px-6 py-3 md:block text-xs text-white/40">{t.shortcuts}</p>

      {toast && (
        <div
          role="status"
          className="pointer-events-none absolute bottom-14 left-1/2 z-50 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black shadow-2xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function CtrlBtn({
  children,
  label,
  onClick,
  active,
  className = "",
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-white/10 ${className}`}
      style={active ? { color: CORAL } : undefined}
    >
      {children}
    </button>
  );
}

function Pill({
  children,
  icon: Icon,
  onClick,
  active,
  className = "",
}: {
  children: ReactNode;
  icon: typeof ThumbsUp;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
        active ? "text-white" : "bg-white/[0.08] hover:bg-white/[0.14]"
      } ${className}`}
      style={active ? { background: CORAL } : undefined}
    >
      <Icon className="h-4 w-4" />
      {children}
    </button>
  );
}
