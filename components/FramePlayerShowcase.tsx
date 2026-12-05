"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  Play,
  Pause,
  Volume2,
  Volume1,
  VolumeX,
  Bookmark,
  Search,
  Box,
  Keyboard,
  Copy,
  SkipBack,
  SkipForward,
  MessageSquare,
  ListOrdered,
  Smartphone,
  Monitor,
  LayoutGrid,
  Film,
  Maximize2,
  Minimize2,
  FileText,
  HelpCircle,
  Send,
  Trash2,
  Eye,
  X,
  Compass,
  Tv,
  Subtitles,
  PictureInPicture2,
  Loader2,
  Sparkles,
  Share2,
} from "lucide-react";

import { MASTERCLASSES, TimelineBead } from "./frame/FrameMasterclassesData";
import FrameBlueprintViewer from "./frame/FrameBlueprintViewer";
import FrameAcousticSpectrum from "./frame/FrameAcousticSpectrum";
import FrameQuoteCardModal from "./frame/FrameQuoteCardModal";

interface StudyNote {
  id: string;
  time: string;
  seconds: number;
  text: string;
  tag?: string;
}

const DEFAULT_NOTES_BY_LESSON: Record<string, StudyNote[]> = {
  ando: [
    {
      id: "note-1",
      time: "03:42",
      seconds: 222,
      text: "Abertura voltada para o leste: a luz da manhã entra sem lâmpadas no altar.",
      tag: "#Luz",
    },
    {
      id: "note-2",
      time: "01:45",
      seconds: 105,
      text: "Painéis de madeira seguem medida de tatami (180x90cm) para equilibrar o concreto.",
      tag: "#Estrutura",
    },
  ],
  kubrick: [
    {
      id: "note-k1",
      time: "03:42",
      seconds: 222,
      text: "Simetria central fixa o olhar direto na lente de HAL 9000.",
      tag: "#Conceito",
    },
  ],
  "bo-bardi": [
    {
      id: "note-b1",
      time: "03:42",
      seconds: 222,
      text: "Vão livre de 74 metros deixa a praça aberta embaixo do museu.",
      tag: "#Estrutura",
    },
  ],
};

function formatTime(secs: number) {
  if (isNaN(secs) || !isFinite(secs)) return "00:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function FramePlayerShowcase() {
  const [selectedMasterclassId, setSelectedMasterclassId] = useState<
    "ando" | "kubrick" | "bo-bardi"
  >("ando");
  const currentMasterclass =
    MASTERCLASSES[selectedMasterclassId] || MASTERCLASSES.ando;

  const [deviceView, setDeviceView] = useState<"desktop" | "mobile" | "catalog">(
    "desktop"
  );
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const [cinemaAspect, setCinemaAspect] = useState<"16:9" | "21:9">("21:9");
  const [isAmbientGlow, setIsAmbientGlow] = useState(true);
  const [inspectionFilter, setInspectionFilter] = useState<
    "none" | "monochrome" | "grid"
  >("none");

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const [currentSeconds, setCurrentSeconds] = useState(
    currentMasterclass.initialTimeSec
  );
  const [totalDuration, setTotalDuration] = useState(
    currentMasterclass.fallbackDurationSec
  );
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState<number>(1.0);
  const [prevVolume, setPrevVolume] = useState<number>(1.0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCcActive, setIsCcActive] = useState(true);

  const [activeRailTab, setActiveRailTab] = useState<
    "nodes" | "blueprint" | "chapters" | "transcript" | "discourse" | "notes"
  >("nodes");
  const [mobileSheetTab, setMobileSheetTab] = useState<
    "nodes" | "blueprint" | "transcript" | "notes"
  >("nodes");

  // Modals & HUD
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportModalTab, setExportModalTab] = useState<"preview" | "markdown">(
    "preview"
  );
  const [keyboardToast, setKeyboardToast] = useState<string | null>(null);
  const [copiedNotes, setCopiedNotes] = useState(false);
  const [quoteCardModal, setQuoteCardModal] = useState<{
    isOpen: boolean;
    speaker: string;
    text: string;
    time: string;
  }>({ isOpen: false, speaker: "", text: "", time: "" });

  // Timeline Scrubber
  const [timelineHover, setTimelineHover] = useState<{
    pct: number;
    sec: number;
  } | null>(null);
  const [isDraggingScrubber, setIsDraggingScrubber] = useState(false);

  // Notes per lesson with localStorage persistence
  const [notesByLesson, setNotesByLesson] = useState<Record<string, StudyNote[]>>(
    DEFAULT_NOTES_BY_LESSON
  );
  const [newNoteText, setNewNoteText] = useState("");
  const [newNoteTag, setNewNoteTag] = useState("#Estrutura");
  const [dossierTagFilter, setDossierTagFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("frame_study_notes_v1");
      if (saved) {
        setNotesByLesson(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const updateLessonNotes = useCallback(
    (updater: (prev: StudyNote[]) => StudyNote[]) => {
      setNotesByLesson((prev) => {
        const nextList = updater(prev[selectedMasterclassId] || []);
        const nextMap = { ...prev, [selectedMasterclassId]: nextList };
        try {
          localStorage.setItem("frame_study_notes_v1", JSON.stringify(nextMap));
        } catch {
          // ignore storage errors
        }
        return nextMap;
      });
    },
    [selectedMasterclassId]
  );

  const userNotes = useMemo(
    () => notesByLesson[selectedMasterclassId] || [],
    [notesByLesson, selectedMasterclassId]
  );

  const triggerHudToast = useCallback((msg: string) => {
    setKeyboardToast(msg);
    setTimeout(() => {
      setKeyboardToast((curr) => (curr === msg ? null : curr));
    }, 1700);
  }, []);

  // Derive active bead directly from currentSeconds so seeking from any tab stays 100% synced
  const activeBead = useMemo(() => {
    const beads = currentMasterclass.beads;
    let matched = beads[0];
    for (const b of beads) {
      if (currentSeconds >= b.seconds - 12) {
        matched = b;
      }
    }
    return matched;
  }, [currentSeconds, currentMasterclass.beads]);

  const currentChapter = useMemo(() => {
    for (let i = currentMasterclass.chapters.length - 1; i >= 0; i--) {
      if (currentSeconds >= currentMasterclass.chapters[i].seconds) {
        return currentMasterclass.chapters[i];
      }
    }
    return currentMasterclass.chapters[0];
  }, [currentSeconds, currentMasterclass.chapters]);

  const activeTranscriptLine = useMemo(() => {
    return currentMasterclass.transcript.find(
      (t) => currentSeconds >= t.startSec && currentSeconds <= t.endSec
    );
  }, [currentSeconds, currentMasterclass.transcript]);

  const isCurrentTimeBookmarked = useMemo(() => {
    const cur = formatTime(currentSeconds);
    return userNotes.some((n) => n.time === cur);
  }, [userNotes, currentSeconds]);

  const seekTo = useCallback(
    (sec: number) => {
      const target = Math.max(0, Math.min(totalDuration, Math.round(sec)));
      setCurrentSeconds(target);
      if (videoRef.current && !videoUnavailable) {
        try {
          videoRef.current.currentTime = target;
        } catch {
          // ignore if video metadata not ready
        }
      }
    },
    [totalDuration, videoUnavailable]
  );

  const handleSelectMasterclass = (id: "ando" | "kubrick" | "bo-bardi") => {
    if (id === selectedMasterclassId) return;
    const next = MASTERCLASSES[id];
    setSelectedMasterclassId(id);
    setIsPlaying(false);
    setVideoUnavailable(false);
    setCurrentSeconds(next.initialTimeSec);
    setTotalDuration(next.fallbackDurationSec);
    setSearchQuery("");
    setDossierTagFilter(null);
    if (videoRef.current) {
      videoRef.current.currentTime = next.initialTimeSec;
    }
    triggerHudToast(`Aula selecionada: ${next.title.split(":")[0]}`);
  };

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    const canPlayNativeVideo = v && !videoUnavailable && v.readyState >= 2;

    if (!canPlayNativeVideo) {
      setVideoUnavailable(true);
      setIsPlaying((prev) => {
        const next = !prev;
        triggerHudToast(next ? "▶ Reproduzindo (Simulação)" : "⏸ Pausado");
        return next;
      });
      return;
    }

    if (v.paused) {
      v.play()
        .then(() => {
          setIsPlaying(true);
          triggerHudToast("▶ Reproduzindo");
        })
        .catch(() => {
          v.muted = true;
          setIsMuted(true);
          v.play()
            .then(() => {
              setIsPlaying(true);
              triggerHudToast("▶ Reproduzindo (sem som)");
            })
            .catch(() => {
              setVideoUnavailable(true);
              setIsPlaying(true);
              triggerHudToast("▶ Reproduzindo (Simulação)");
            });
        });
    } else {
      v.pause();
      setIsPlaying(false);
      triggerHudToast("⏸ Pausado");
    }
  }, [videoUnavailable, triggerHudToast]);

  const toggleMute = useCallback(() => {
    if (isMuted) {
      const restored = prevVolume > 0 ? prevVolume : 0.8;
      setIsMuted(false);
      setVolume(restored);
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = restored;
      }
      triggerHudToast(`🔊 Som: ${Math.round(restored * 100)}%`);
    } else {
      setPrevVolume(volume > 0 ? volume : 0.8);
      setIsMuted(true);
      if (videoRef.current) {
        videoRef.current.muted = true;
      }
      triggerHudToast("🔇 Sem som");
    }
  }, [isMuted, prevVolume, volume, triggerHudToast]);

  const handleVolumeChange = useCallback((newVol: number) => {
    const clamped = Math.max(0, Math.min(1, newVol));
    setVolume(clamped);
    if (clamped > 0) setPrevVolume(clamped);
    if (videoRef.current) {
      videoRef.current.volume = clamped;
      videoRef.current.muted = clamped === 0;
    }
    setIsMuted(clamped === 0);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
      triggerHudToast("⛶ Tela cheia");
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
      triggerHudToast("Tela normal");
    }
  }, [triggerHudToast]);

  const togglePip = useCallback(async () => {
    const v = videoRef.current;
    if (!v || videoUnavailable) {
      triggerHudToast("Miniplayer disponível com vídeo ativo");
      return;
    }
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
        triggerHudToast("Miniplayer fechado");
      } else if (document.pictureInPictureEnabled) {
        await v.requestPictureInPicture();
        triggerHudToast("🖼 Miniplayer ativo");
      }
    } catch {
      triggerHudToast("Miniplayer não suportado");
    }
  }, [videoUnavailable, triggerHudToast]);

  // Simulated clock when video stream is unavailable (works for desktop & mobile)
  useEffect(() => {
    if (!videoUnavailable || !isPlaying || isDraggingScrubber) return;
    const intervalMs = Math.max(250, Math.round(1000 / playbackSpeed));
    const tick = setInterval(() => {
      setCurrentSeconds((prev) => (prev + 1 >= totalDuration ? 0 : prev + 1));
    }, intervalMs);
    return () => clearInterval(tick);
  }, [videoUnavailable, isPlaying, isDraggingScrubber, playbackSpeed, totalDuration]);

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const handleTimeUpdate = () => {
    if (videoRef.current && !isDraggingScrubber) {
      setCurrentSeconds(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const dur = videoRef.current.duration;
      if (dur && !isNaN(dur) && isFinite(dur)) {
        setTotalDuration(dur);
      }
      if (videoRef.current.currentTime === 0) {
        videoRef.current.currentTime = currentSeconds;
      }
    }
  };

  const handleSeekToBead = useCallback(
    (bead: TimelineBead) => {
      seekTo(bead.seconds);
      triggerHudToast(`📍 ${bead.title}`);
    },
    [seekTo, triggerHudToast]
  );

  const handleAddUserNote = () => {
    if (!newNoteText.trim()) return;
    const sec = Math.round(currentSeconds);
    const note: StudyNote = {
      id: `note-${Date.now()}`,
      time: formatTime(sec),
      seconds: sec,
      text: newNoteText.trim(),
      tag: newNoteTag,
    };
    updateLessonNotes((prev) => [note, ...prev]);
    setNewNoteText("");
    triggerHudToast(`📝 Nota salva em [${note.time}]`);
  };

  const handleBookmarkCurrentTime = useCallback(() => {
    const sec = Math.round(currentSeconds);
    const timeStr = formatTime(sec);
    if (userNotes.some((n) => n.time === timeStr)) {
      triggerHudToast(`★ Já existe uma nota em [${timeStr}]`);
      return;
    }
    const note: StudyNote = {
      id: `note-${Date.now()}`,
      time: timeStr,
      seconds: sec,
      text: `${currentChapter.title}: ${activeBead.title}`,
      tag: activeBead.tag || "#Estrutura",
    };
    updateLessonNotes((prev) => [note, ...prev]);
    triggerHudToast(`★ Marcado em [${timeStr}]`);
  }, [currentSeconds, userNotes, currentChapter.title, activeBead, updateLessonNotes, triggerHudToast]);

  const handleDeleteUserNote = (id: string) => {
    updateLessonNotes((prev) => prev.filter((n) => n.id !== id));
    triggerHudToast("Nota removida");
  };

  // Timeline drag scrubbing
  const handleTimelineMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekTo(pct * totalDuration);
    setIsDraggingScrubber(true);
  };

  useEffect(() => {
    if (!isDraggingScrubber) return;
    const handleMove = (e: MouseEvent) => {
      const el = document.getElementById("frame-timeline-track");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      seekTo(pct * totalDuration);
    };
    const handleUp = () => setIsDraggingScrubber(false);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [isDraggingScrubber, totalDuration, seekTo]);

  // Keyboard shortcuts
  const keyDownHandlerRef = useRef<(e: KeyboardEvent) => void>();
  keyDownHandlerRef.current = (e: KeyboardEvent) => {
    if (
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLTextAreaElement ||
      e.target instanceof HTMLSelectElement
    ) {
      return;
    }

    if (e.code === "Space" || e.key === "k" || e.key === "K") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "c" || e.key === "C") {
      e.preventDefault();
      setIsCinemaMode((prev) => {
        const next = !prev;
        triggerHudToast(next ? "🎬 Modo Cinema" : "Tela Dividida");
        return next;
      });
    } else if (e.key === "v" || e.key === "V") {
      e.preventDefault();
      setIsCcActive((prev) => {
        const next = !prev;
        triggerHudToast(next ? "💬 Legendas ligadas" : "Legendas ocultas");
        return next;
      });
    } else if (e.key === "p" || e.key === "P") {
      e.preventDefault();
      togglePip();
    } else if (e.key === "b" || e.key === "B") {
      e.preventDefault();
      handleBookmarkCurrentTime();
    } else if (e.key === "j" || e.key === "J" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextSec = Math.max(0, currentSeconds - 10);
      seekTo(nextSec);
      triggerHudToast(`⏪ -10s (${formatTime(nextSec)})`);
    } else if (e.key === "l" || e.key === "L" || e.key === "ArrowRight") {
      e.preventDefault();
      const nextSec = Math.min(totalDuration, currentSeconds + 10);
      seekTo(nextSec);
      triggerHudToast(`⏩ +10s (${formatTime(nextSec)})`);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextVol = Math.min(1, Math.round((volume + 0.05) * 100) / 100);
      handleVolumeChange(nextVol);
      triggerHudToast(`🔊 ${Math.round(nextVol * 100)}%`);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextVol = Math.max(0, Math.round((volume - 0.05) * 100) / 100);
      handleVolumeChange(nextVol);
      triggerHudToast(`🔉 ${Math.round(nextVol * 100)}%`);
    } else if (e.key === "m" || e.key === "M") {
      e.preventDefault();
      toggleMute();
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === "Escape") {
      setShowSpeedMenu(false);
      setShowShortcutsModal(false);
      setShowExportModal(false);
      if (quoteCardModal.isOpen) setQuoteCardModal((q) => ({ ...q, isOpen: false }));
      if (isCinemaMode) setIsCinemaMode(false);
    } else if (e.key === "?") {
      e.preventDefault();
      setShowShortcutsModal((prev) => !prev);
    } else if (e.key === "[") {
      e.preventDefault();
      const idx = currentMasterclass.beads.findIndex((b) => b.id === activeBead.id);
      if (idx > 0) handleSeekToBead(currentMasterclass.beads[idx - 1]);
    } else if (e.key === "]") {
      e.preventDefault();
      const idx = currentMasterclass.beads.findIndex((b) => b.id === activeBead.id);
      if (idx < currentMasterclass.beads.length - 1)
        handleSeekToBead(currentMasterclass.beads[idx + 1]);
    } else if (e.key === "1") setActiveRailTab("nodes");
    else if (e.key === "2") setActiveRailTab("blueprint");
    else if (e.key === "3") setActiveRailTab("chapters");
    else if (e.key === "4") setActiveRailTab("transcript");
    else if (e.key === "5") setActiveRailTab("discourse");
    else if (e.key === "6") setActiveRailTab("notes");
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => keyDownHandlerRef.current?.(e);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const hoverChapter = useMemo(() => {
    if (!timelineHover) return null;
    for (let i = currentMasterclass.chapters.length - 1; i >= 0; i--) {
      if (timelineHover.sec >= currentMasterclass.chapters[i].seconds) {
        return currentMasterclass.chapters[i];
      }
    }
    return currentMasterclass.chapters[0];
  }, [timelineHover, currentMasterclass.chapters]);

  const hoverBead = useMemo(() => {
    if (!timelineHover) return null;
    return currentMasterclass.beads.find(
      (b) => Math.abs(b.seconds - timelineHover.sec) <= 14
    );
  }, [timelineHover, currentMasterclass.beads]);

  const filteredBeads = useMemo(() => {
    if (!searchQuery.trim()) return currentMasterclass.beads;
    const q = searchQuery.toLowerCase();
    return currentMasterclass.beads.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.subtitle.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
    );
  }, [searchQuery, currentMasterclass.beads]);

  const filteredTranscript = useMemo(() => {
    if (!searchQuery.trim()) return currentMasterclass.transcript;
    const q = searchQuery.toLowerCase();
    return currentMasterclass.transcript.filter(
      (t) =>
        t.text.toLowerCase().includes(q) || t.speaker.toLowerCase().includes(q)
    );
  }, [searchQuery, currentMasterclass.transcript]);

  const filteredUserNotes = useMemo(() => {
    if (!dossierTagFilter) return userNotes;
    return userNotes.filter((n) => n.tag === dossierTagFilter);
  }, [userNotes, dossierTagFilter]);

  const markdownNotes = useMemo(() => {
    const lines = [
      `# Resumo da Aula: ${currentMasterclass.title}`,
      `- **Autor:** ${currentMasterclass.lecturer}`,
      `- **Minuto atual:** ${formatTime(currentSeconds)} / ${formatTime(totalDuration)}`,
      `- **Capítulo:** ${currentChapter.title}`,
      ``,
      `## Notas Salvas (${userNotes.length})`,
    ];
    if (userNotes.length === 0) {
      lines.push(`*Nenhuma anotação salva ainda.*`);
    } else {
      userNotes.forEach((n) => {
        lines.push(`- **[${n.time}]** ${n.tag ? `\`${n.tag}\` ` : ""}${n.text}`);
      });
    }
    return lines.join("\n");
  }, [currentMasterclass, currentSeconds, totalDuration, currentChapter.title, userNotes]);

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(markdownNotes);
    setCopiedNotes(true);
    triggerHudToast("✓ Notas copiadas!");
    setTimeout(() => setCopiedNotes(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const element = document.createElement("a");
    const file = new Blob([markdownNotes], { type: "text/markdown;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = `FRAME_${currentMasterclass.id}_${formatTime(currentSeconds).replace(":", "m")}s.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    triggerHudToast("✓ Arquivo .MD baixado!");
  };

  const currentPercent = Math.min(100, (currentSeconds / totalDuration) * 100);

  return (
    <div
      ref={containerRef}
      className={`w-full bg-[#080808] border border-[#262626] rounded-sm text-[#f8fafc] font-sans shadow-2xl relative select-none ${
        isFullscreen ? "p-0 rounded-none border-none fixed inset-0 z-[100]" : ""
      }`}
    >
      {/* 00. SELETOR DE AULA & MODO DE TELA */}
      <div className="bg-[#0e0e12] border-b border-[#262626] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-[10px] text-neutral-400 uppercase tracking-wider mr-1">
            Aulas:
          </span>
          {[
            { id: "ando" as const, author: "Tadao Ando", tag: "Arquitetura" },
            { id: "kubrick" as const, author: "Stanley Kubrick", tag: "Cinema" },
            { id: "bo-bardi" as const, author: "Lina Bo Bardi", tag: "MASP" },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => handleSelectMasterclass(m.id)}
              className={`px-3 py-1 rounded-sm transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedMasterclassId === m.id
                  ? "bg-[#ff5352] text-white font-bold"
                  : "bg-[#161619] hover:bg-[#202024] text-neutral-300 border border-[#262626]"
              }`}
            >
              <span>{m.author}</span>
              <span className="text-[9px] opacity-75 hidden sm:inline">• {m.tag}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center bg-[#18181b] border border-[#262626] rounded-sm p-0.5 text-[10px]">
          <button
            onClick={() => setDeviceView("desktop")}
            className={`px-2.5 py-1 rounded-sm transition-colors flex items-center gap-1 cursor-pointer ${
              deviceView === "desktop"
                ? "bg-[#ff5352] text-white font-bold"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Monitor className="w-3 h-3" />
            <span>Desktop</span>
          </button>
          <button
            onClick={() => setDeviceView("mobile")}
            className={`px-2.5 py-1 rounded-sm transition-colors flex items-center gap-1 cursor-pointer ${
              deviceView === "mobile"
                ? "bg-[#ff5352] text-white font-bold"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <Smartphone className="w-3 h-3" />
            <span>Mobile</span>
          </button>
          <button
            onClick={() => setDeviceView("catalog")}
            className={`px-2.5 py-1 rounded-sm transition-colors flex items-center gap-1 cursor-pointer ${
              deviceView === "catalog"
                ? "bg-[#ff5352] text-white font-bold"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <LayoutGrid className="w-3 h-3" />
            <span>Capítulos</span>
          </button>
        </div>
      </div>

      {/* VISTA 01: DESKTOP */}
      {deviceView === "desktop" && (
        <div className="relative">
          {/* Topbar limpa */}
          <header className="px-4 sm:px-6 py-2.5 border-b border-[#262626] bg-[#0d0d0f] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-7 h-7 bg-[#ff5352] text-white flex items-center justify-center font-mono font-bold text-xs rounded-sm shrink-0">
                F
              </div>
              <p className="text-xs text-white font-mono truncate max-w-xs sm:max-w-md">
                {currentMasterclass.title}
              </p>

              <div className="hidden md:flex items-center relative pl-3 border-l border-[#262626]">
                <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activeRailTab !== "transcript" && activeRailTab !== "nodes") {
                      setActiveRailTab("transcript");
                    }
                  }}
                  placeholder="Buscar na fala ou destaques..."
                  className="bg-[#18181b] border border-[#262626] focus:border-[#ff5352] text-xs text-white placeholder:text-neutral-500 pl-7 pr-6 py-1 w-56 lg:w-64 outline-none font-mono"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 text-neutral-400 hover:text-white text-xs font-mono cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono">
              <div className="hidden lg:flex items-center bg-[#141418] border border-[#262626] rounded-sm p-0.5 text-[10px]">
                {[
                  { id: "none" as const, label: "Normal" },
                  { id: "monochrome" as const, label: "P&B" },
                  { id: "grid" as const, label: "Guia" },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setInspectionFilter(f.id)}
                    className={`px-2 py-0.5 rounded-sm transition-colors cursor-pointer ${
                      inspectionFilter === f.id
                        ? "bg-[#ff5352] text-white font-bold"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setIsCinemaMode((p) => !p)}
                className={`px-2.5 py-1 border transition-all flex items-center gap-1.5 font-semibold cursor-pointer ${
                  isCinemaMode
                    ? "bg-[#ff5352] text-white border-[#ff5352]"
                    : "bg-[#1c1b1b] hover:bg-[#252528] text-white border-[#262626]"
                }`}
                title="Modo Cinema [C]"
              >
                <Tv className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cinema</span>
              </button>

              <button
                onClick={() => setShowExportModal(true)}
                className="px-2.5 py-1 bg-[#1c1b1b] hover:bg-[#ff5352] text-white border border-[#262626] hover:border-[#ff5352] transition-colors flex items-center gap-1.5 font-semibold cursor-pointer"
                title="Baixar Notas (.MD)"
              >
                <FileText className="w-3.5 h-3.5 text-[#ff5352]" />
                <span className="hidden sm:inline">Notas .MD</span>
              </button>

              <button
                onClick={() => setShowShortcutsModal(true)}
                className="p-1.5 bg-[#1c1b1b] hover:bg-[#2c2b2b] text-white border border-[#262626] transition-colors cursor-pointer"
                title="Atalhos [?]"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={toggleFullscreen}
                className="p-1.5 bg-[#1c1b1b] hover:bg-[#2c2b2b] text-white border border-[#262626] transition-colors cursor-pointer"
                title="Tela Cheia [F]"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </header>

          {isCinemaMode && (
            <div className="bg-[#121114] border-b border-[#262626] px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
              <span className="text-[#ffb3ae] font-bold">MODO CINEMA ATIVO</span>
              <div className="flex items-center gap-2">
                {(["16:9", "21:9"] as const).map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setCinemaAspect(ratio)}
                    className={`px-2 py-0.5 cursor-pointer ${
                      cinemaAspect === ratio
                        ? "bg-[#ff5352] text-white font-bold"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
                <button
                  onClick={() => setIsAmbientGlow(!isAmbientGlow)}
                  className={`px-2 py-0.5 border cursor-pointer ${
                    isAmbientGlow
                      ? "border-[#ff5352] text-[#ffb3ae]"
                      : "border-[#262626] text-neutral-400"
                  }`}
                >
                  Brilho
                </button>
                <button
                  onClick={() => setIsCinemaMode(false)}
                  className="px-2 py-0.5 bg-[#1f1e22] text-neutral-300 border border-[#262626] cursor-pointer"
                >
                  Sair [C]
                </button>
              </div>
            </div>
          )}

          {/* Stage: Vídeo + Painel Lateral */}
          <div
            className={`relative transition-all duration-300 ${
              isCinemaMode
                ? "flex flex-col"
                : "grid grid-cols-1 lg:grid-cols-12 min-h-[540px]"
            }`}
          >
            {isCinemaMode && isAmbientGlow && (
              <div className="absolute -inset-6 bg-gradient-to-b from-[#ff5352]/20 via-[#ff5352]/5 to-transparent blur-3xl pointer-events-none -z-10" />
            )}

            {/* Coluna do Vídeo */}
            <div
              className={`${
                isCinemaMode
                  ? "w-full border-b border-[#262626]"
                  : "lg:col-span-8 border-b lg:border-b-0 lg:border-r border-[#262626]"
              } relative bg-black flex flex-col justify-between`}
            >
              <div
                className={`relative w-full bg-black flex items-center justify-center overflow-hidden group select-none ${
                  isCinemaMode
                    ? cinemaAspect === "21:9"
                      ? "aspect-[21/9] max-h-[72vh]"
                      : "aspect-video max-h-[76vh]"
                    : "aspect-video"
                }`}
              >
                <video
                  ref={videoRef}
                  src={currentMasterclass.videoSrc}
                  poster={currentMasterclass.fallbackPosterUrl}
                  playsInline
                  preload="metadata"
                  onError={() => {
                    setVideoUnavailable(true);
                    setIsBuffering(false);
                  }}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onWaiting={() => setIsBuffering(true)}
                  onPlaying={() => {
                    setVideoUnavailable(false);
                    setIsBuffering(false);
                    setIsPlaying(true);
                  }}
                  onCanPlay={() => setIsBuffering(false)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  className={`w-full h-full object-cover cursor-pointer transition-all duration-300 ${
                    inspectionFilter === "monochrome"
                      ? "grayscale contrast-125"
                      : ""
                  }`}
                />

                {videoUnavailable && (
                  <div
                    onClick={togglePlay}
                    className="absolute inset-0 z-10 cursor-pointer bg-black flex items-center justify-center overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentMasterclass.fallbackPosterUrl}
                      alt={currentMasterclass.title}
                      className={`w-full h-full object-cover opacity-85 ${
                        inspectionFilter === "monochrome"
                          ? "grayscale contrast-125"
                          : ""
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/40" />
                    <span className="absolute top-3 right-3 px-2 py-0.5 bg-black/80 border border-white/15 text-neutral-300 font-mono text-[9px] uppercase rounded-sm">
                      Modo Simulação
                    </span>
                  </div>
                )}

                {inspectionFilter === "grid" && (
                  <div className="absolute inset-0 pointer-events-none z-20">
                    <div className="absolute inset-y-0 left-1/3 border-r border-[#ff5352]/40 border-dashed" />
                    <div className="absolute inset-y-0 right-1/3 border-r border-[#ff5352]/40 border-dashed" />
                    <div className="absolute inset-x-0 top-1/3 border-b border-[#ff5352]/40 border-dashed" />
                    <div className="absolute inset-x-0 bottom-1/3 border-b border-[#ff5352]/40 border-dashed" />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

                {isBuffering && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 pointer-events-none">
                    <Loader2 className="w-8 h-8 text-[#ff5352] animate-spin" />
                  </div>
                )}

                {/* Capítulo atual discreto no topo esquerdo */}
                <div className="absolute top-3 left-3 z-20 flex items-center space-x-2 text-[10px] font-mono text-white/90 bg-black/75 px-2.5 py-1 border border-white/10">
                  <span className="font-bold text-[#ffb3ae]">{currentChapter.time}</span>
                  <span className="truncate max-w-[180px] sm:max-w-xs">
                    {currentChapter.title}
                  </span>
                </div>

                {/* Botão Central Play/Pause */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-black/75 border-2 border-white/60 text-white flex items-center justify-center hover:scale-110 hover:border-[#ff5352] hover:bg-[#ff5352] transition-all cursor-pointer ${
                    isPlaying
                      ? "opacity-0 group-hover:opacity-90"
                      : "opacity-95 ring-4 ring-[#ff5352]/25"
                  }`}
                  title={isPlaying ? "Pausar [Espaço]" : "Reproduzir [Espaço]"}
                >
                  {isPlaying ? (
                    <Pause className="w-7 h-7 text-white" />
                  ) : (
                    <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                  )}
                </button>

                {/* Legenda Sincronizada */}
                {isCcActive && (
                  <div className="absolute bottom-3 inset-x-4 z-20 pointer-events-none flex justify-center">
                    <div className="bg-black/85 border border-white/15 px-3.5 py-2 text-center max-w-xl backdrop-blur-sm">
                      <p className="text-xs font-sans text-neutral-100 leading-snug line-clamp-2">
                        &ldquo;
                        {activeTranscriptLine
                          ? activeTranscriptLine.text
                          : activeBead.transcriptSnippet}
                        &rdquo;
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Barra de Tempo com Marcadores */}
              <div className="bg-[#0a0a0c] px-4 sm:px-6 py-3 border-t border-[#262626] flex flex-col gap-2 relative z-30 select-none">
                {timelineHover && (
                  <div
                    className="absolute bottom-14 bg-[#161618] border border-[#ff5352] shadow-2xl p-2 w-52 pointer-events-none -translate-x-1/2 z-40 font-mono text-[10px] space-y-1"
                    style={{
                      left: `${Math.max(12, Math.min(88, timelineHover.pct))}%`,
                    }}
                  >
                    <div className="flex items-center justify-between text-[#ffb3ae] font-bold">
                      <span>{formatTime(timelineHover.sec)}</span>
                      <span className="text-neutral-400">
                        {formatTime(totalDuration)}
                      </span>
                    </div>
                    <span className="text-white block truncate">
                      {hoverBead
                        ? hoverBead.title
                        : hoverChapter?.title || currentChapter.title}
                    </span>
                  </div>
                )}

                <div
                  id="frame-timeline-track"
                  onMouseDown={handleTimelineMouseDown}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.max(
                      0,
                      Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
                    );
                    setTimelineHover({
                      pct,
                      sec: Math.floor((pct / 100) * totalDuration),
                    });
                  }}
                  onMouseLeave={() => setTimelineHover(null)}
                  className="relative w-full h-7 flex items-center cursor-pointer select-none"
                >
                  <div className="absolute inset-x-0 h-[3px] bg-[#262626] rounded-full" />
                  <div
                    className="absolute left-0 h-[3px] bg-[#ff5352] rounded-full"
                    style={{ width: `${currentPercent}%` }}
                  />
                  <div
                    className="absolute w-[3px] h-4 bg-white -translate-x-1/2 shadow z-30"
                    style={{ left: `${currentPercent}%` }}
                  />

                  {currentMasterclass.beads.map((bead) => {
                    const isActive = bead.id === activeBead.id;
                    const beadPercent = (bead.seconds / totalDuration) * 100;
                    return (
                      <div
                        key={bead.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSeekToBead(bead);
                        }}
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 cursor-pointer p-1"
                        style={{ left: `${beadPercent}%` }}
                        title={`${bead.time}: ${bead.title}`}
                      >
                        <div
                          className={`transition-all ${
                            isActive
                              ? "w-3.5 h-3.5 bg-[#ff5352] border-2 border-white rotate-45 shadow-[0_0_10px_#ff5352]"
                              : "w-2.5 h-2.5 rounded-full bg-[#201f1f] border border-[#ffb3ae] hover:scale-125 hover:bg-[#ff5352]"
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Controles */}
                <div className="flex justify-between items-center text-neutral-400 font-mono text-xs flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={togglePlay}
                      className="p-1 hover:text-white cursor-pointer"
                      title={isPlaying ? "Pausar [Espaço]" : "Play [Espaço]"}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 text-[#ff5352]" />
                      ) : (
                        <Play className="w-4 h-4 fill-white text-white" />
                      )}
                    </button>
                    <button
                      onClick={() => seekTo(currentSeconds - 10)}
                      className="p-1 hover:text-white cursor-pointer"
                      title="-10s [J]"
                    >
                      <SkipBack className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => seekTo(currentSeconds + 10)}
                      className="p-1 hover:text-white cursor-pointer"
                      title="+10s [L]"
                    >
                      <SkipForward className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center space-x-1.5 pl-2 border-l border-[#262626]">
                      <button
                        onClick={toggleMute}
                        className="hover:text-white cursor-pointer p-1"
                        title="Som [M]"
                      >
                        {isMuted || volume === 0 ? (
                          <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
                        ) : volume < 0.5 ? (
                          <Volume1 className="w-3.5 h-3.5 text-neutral-300" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-neutral-300" />
                        )}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={isMuted ? 0 : volume}
                        onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                        className="w-14 h-1 accent-[#ff5352] bg-[#262626] rounded cursor-pointer"
                      />
                    </div>

                    <div className="text-[11px] pl-2 border-l border-[#262626]">
                      <span className="text-[#ffb3ae] font-bold">
                        {formatTime(currentSeconds)}
                      </span>
                      <span className="text-neutral-500">
                        {" "}
                        / {formatTime(totalDuration)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <div className="relative">
                      <button
                        onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                        className="px-2 py-0.5 border border-[#262626] hover:border-[#ff5352] text-[10px] text-neutral-300 cursor-pointer font-bold"
                      >
                        {playbackSpeed.toFixed(2)}x
                      </button>
                      {showSpeedMenu && (
                        <div className="absolute bottom-7 right-0 bg-[#161618] border border-[#ff5352] p-1 z-40 flex flex-col gap-0.5 text-[10px]">
                          {[0.75, 1.0, 1.25, 1.5, 2.0].map((s) => (
                            <button
                              key={s}
                              onClick={() => {
                                setPlaybackSpeed(s);
                                if (videoRef.current) videoRef.current.playbackRate = s;
                                setShowSpeedMenu(false);
                              }}
                              className={`px-2.5 py-1 text-left hover:bg-[#ff5352] hover:text-white cursor-pointer ${
                                playbackSpeed === s ? "text-[#ff5352] font-bold" : ""
                              }`}
                            >
                              {s.toFixed(2)}x
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => setIsCcActive(!isCcActive)}
                      className={`p-1.5 border cursor-pointer ${
                        isCcActive
                          ? "border-[#ff5352] text-[#ff5352] bg-[#ff5352]/10"
                          : "border-[#262626] text-neutral-400"
                      }`}
                      title="Legendas [V]"
                    >
                      <Subtitles className="w-3 h-3" />
                    </button>

                    <button
                      onClick={togglePip}
                      className="p-1.5 border border-[#262626] hover:border-[#ff5352] text-neutral-400 hover:text-white cursor-pointer"
                      title="Miniplayer [P]"
                    >
                      <PictureInPicture2 className="w-3 h-3" />
                    </button>

                    <button
                      onClick={handleBookmarkCurrentTime}
                      className={`p-1.5 border cursor-pointer ${
                        isCurrentTimeBookmarked
                          ? "border-[#ff5352] text-[#ff5352] bg-[#ff5352]/10"
                          : "border-[#262626] text-neutral-400 hover:text-white"
                      }`}
                      title="Salvar marcador neste minuto [B]"
                    >
                      <Bookmark className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* PAINEL LATERAL */}
            <div
              className={`${
                isCinemaMode
                  ? "w-full bg-[#0d0d0f] border-t border-[#262626]"
                  : "lg:col-span-4 bg-[#0d0d0f] border-t lg:border-t-0 border-[#262626]"
              } flex flex-col justify-between`}
            >
              <div className="grid grid-cols-6 bg-[#09090b] border-b border-[#262626] text-[10px] font-mono select-none">
                {[
                  { id: "nodes", label: "Destaques", icon: Box },
                  { id: "blueprint", label: "Planta", icon: Compass },
                  { id: "chapters", label: "Capítulos", icon: ListOrdered },
                  { id: "transcript", label: "Fala", icon: Film },
                  { id: "discourse", label: "Opiniões", icon: MessageSquare },
                  { id: "notes", label: `Notas (${userNotes.length})`, icon: FileText },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeRailTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveRailTab(tab.id as typeof activeRailTab)}
                      className={`py-2.5 px-1 flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#18181b] text-white border-b-2 border-[#ff5352] font-bold"
                          : "text-neutral-500 hover:text-neutral-300"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="truncate max-w-full">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                className={`p-4 flex-1 overflow-y-auto space-y-4 font-mono text-xs ${
                  isCinemaMode ? "max-h-[460px]" : "max-h-[490px]"
                }`}
              >
                {/* ABA 1: DESTAQUES */}
                {activeRailTab === "nodes" && (
                  <div
                    className={
                      isCinemaMode
                        ? "grid grid-cols-1 lg:grid-cols-12 gap-5"
                        : "space-y-3"
                    }
                  >
                    <div className={isCinemaMode ? "lg:col-span-6 space-y-3" : "space-y-3"}>
                      <div className="p-3 bg-[#18181b] border-l-2 border-[#ff5352] border-y border-r border-[#262626] space-y-2">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-[#ffb3ae] font-bold">
                            {activeBead.time} • {activeBead.category}
                          </span>
                          <button
                            onClick={() =>
                              setQuoteCardModal({
                                isOpen: true,
                                speaker: currentMasterclass.lecturer,
                                text: activeBead.transcriptSnippet,
                                time: activeBead.time,
                              })
                            }
                            className="text-[#ffb3ae] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Share2 className="w-3 h-3" />
                            <span>Citar</span>
                          </button>
                        </div>
                        <h4 className="text-white font-bold text-sm">
                          {activeBead.title}
                        </h4>
                        <p className="text-neutral-400 text-xs font-sans leading-relaxed">
                          {activeBead.subtitle}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(activeBead.specData).map(([key, val]) => (
                          <div
                            key={key}
                            className="p-2 bg-[#18181b] border border-[#262626]"
                          >
                            <span className="text-[8px] text-neutral-500 uppercase block">
                              {key}
                            </span>
                            <span className="text-white font-bold text-[11px] block truncate">
                              {val}
                            </span>
                          </div>
                        ))}
                      </div>

                      <FrameAcousticSpectrum
                        masterclass={currentMasterclass}
                        isPlaying={isPlaying}
                        isMuted={isMuted}
                        volume={volume}
                      />
                    </div>

                    <div
                      className={
                        isCinemaMode
                          ? "lg:col-span-6 space-y-2"
                          : "space-y-1.5 pt-2 border-t border-[#262626]"
                      }
                    >
                      <span className="text-neutral-500 uppercase text-[9px] tracking-wider block">
                        Momentos da aula ({filteredBeads.length})
                      </span>
                      <div className="space-y-1.5">
                        {filteredBeads.map((b) => {
                          const isThisActive = b.id === activeBead.id;
                          return (
                            <button
                              key={b.id}
                              onClick={() => handleSeekToBead(b)}
                              className={`w-full text-left p-2.5 border transition-all flex items-center justify-between cursor-pointer ${
                                isThisActive
                                  ? "bg-[#252528] border-[#ff5352]"
                                  : "bg-[#161618] hover:bg-[#1c1b1b] border-[#262626]"
                              }`}
                            >
                              <div className="truncate pr-2">
                                <span className="text-[#ffb3ae] font-bold text-[10px] mr-2">
                                  {b.time}
                                </span>
                                <span className="text-white text-[11px]">
                                  {b.title}
                                </span>
                              </div>
                              <span className="text-[9px] text-[#ff5352] shrink-0 font-bold">
                                {isThisActive ? "AGORA" : "IR →"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ABA 2: PLANTA */}
                {activeRailTab === "blueprint" && (
                  <FrameBlueprintViewer
                    masterclass={currentMasterclass}
                    currentSeconds={currentSeconds}
                    onSeekTo={seekTo}
                  />
                )}

                {/* ABA 3: CAPÍTULOS */}
                {activeRailTab === "chapters" && (
                  <div className="space-y-2">
                    {currentMasterclass.chapters.map((chap, idx) => {
                      const isCurrent = currentChapter.time === chap.time;
                      return (
                        <button
                          key={idx}
                          onClick={() => seekTo(chap.seconds)}
                          className={`w-full text-left p-3 border transition-all cursor-pointer space-y-1 ${
                            isCurrent
                              ? "bg-[#1f1e22] border-[#ff5352]"
                              : "bg-[#141416] hover:bg-[#18181b] border-[#262626]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-[#ffb3ae] font-bold">
                              {chap.time}
                            </span>
                            <span className="text-neutral-500">
                              {chap.duration}
                            </span>
                          </div>
                          <h4 className="text-white font-bold text-xs">
                            {chap.title}
                          </h4>
                          <p className="text-neutral-400 text-[11px] font-sans">
                            {chap.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* ABA 4: FALA (TRANSCRIÇÃO) */}
                {activeRailTab === "transcript" && (
                  <div className="space-y-2.5">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filtrar palavras na fala..."
                        className="w-full bg-[#141416] border border-[#262626] focus:border-[#ff5352] text-xs text-white placeholder:text-neutral-500 pl-8 pr-3 py-1.5 outline-none"
                      />
                    </div>

                    {filteredTranscript.map((line) => {
                      const isLineActive =
                        currentSeconds >= line.startSec &&
                        currentSeconds <= line.endSec;
                      return (
                        <div
                          key={line.id}
                          onClick={() => seekTo(line.startSec)}
                          className={`p-2.5 border transition-all space-y-1 cursor-pointer ${
                            isLineActive
                              ? "bg-[#252528] border-[#ff5352]"
                              : "bg-[#141416] hover:bg-[#19191c] border-[#262626]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-[#ffb3ae] font-bold">
                              {line.speaker}
                            </span>
                            <span className="text-neutral-400">
                              {line.timeRange}
                            </span>
                          </div>
                          <p className="text-neutral-300 text-xs font-sans leading-relaxed">
                            &ldquo;{line.text}&rdquo;
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* ABA 5: OPINIÕES */}
                {activeRailTab === "discourse" && (
                  <div className="space-y-2.5">
                    {currentMasterclass.discourse.map((disc, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-[#141416] border border-[#262626] space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <div>
                            <span className="text-white font-bold block">
                              {disc.author}
                            </span>
                            <span className="text-neutral-500">{disc.role}</span>
                          </div>
                          <button
                            onClick={() => {
                              const bead = currentMasterclass.beads.find(
                                (b) => b.time === disc.time
                              );
                              if (bead) seekTo(bead.seconds);
                            }}
                            className="text-[#ffb3ae] hover:underline font-bold cursor-pointer"
                          >
                            [{disc.time}]
                          </button>
                        </div>
                        <p className="text-neutral-300 text-xs font-sans italic leading-relaxed">
                          &ldquo;{disc.text}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* ABA 6: NOTAS */}
                {activeRailTab === "notes" && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px] text-neutral-400 border-b border-[#262626] pb-2">
                      <span>SUAS NOTAS ({userNotes.length})</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleCopyMarkdown}
                          className="text-[#ffb3ae] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>{copiedNotes ? "Copiado!" : "Copiar"}</span>
                        </button>
                        <button
                          onClick={() => setShowExportModal(true)}
                          className="text-white hover:text-[#ff5352] flex items-center gap-1 font-bold cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Baixar .MD</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 text-[9px]">
                      <button
                        onClick={() => setDossierTagFilter(null)}
                        className={`px-2 py-0.5 rounded border cursor-pointer ${
                          dossierTagFilter === null
                            ? "bg-[#ff5352] text-white border-[#ff5352] font-bold"
                            : "bg-[#141416] text-neutral-400 border-[#262626]"
                        }`}
                      >
                        Todas
                      </button>
                      {["#Estrutura", "#Luz", "#Conceito"].map((tag) => (
                        <button
                          key={tag}
                          onClick={() =>
                            setDossierTagFilter(dossierTagFilter === tag ? null : tag)
                          }
                          className={`px-2 py-0.5 rounded border cursor-pointer ${
                            dossierTagFilter === tag
                              ? "bg-[#ff5352] text-white border-[#ff5352] font-bold"
                              : "bg-[#141416] text-neutral-400 border-[#262626]"
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>

                    <div className="p-2.5 bg-[#18181b] border border-[#262626] space-y-2">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-white font-medium">
                          Minuto [{formatTime(currentSeconds)}]
                        </span>
                        <select
                          value={newNoteTag}
                          onChange={(e) => setNewNoteTag(e.target.value)}
                          className="bg-[#09090b] border border-[#262626] text-[#ffb3ae] text-[9px] px-1.5 py-0.5 outline-none"
                        >
                          <option value="#Estrutura">#Estrutura</option>
                          <option value="#Luz">#Luz</option>
                          <option value="#Conceito">#Conceito</option>
                        </select>
                      </div>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={newNoteText}
                          onChange={(e) => setNewNoteText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleAddUserNote();
                          }}
                          placeholder="Escreva uma anotação..."
                          className="flex-1 bg-[#09090b] border border-[#262626] focus:border-[#ff5352] text-xs text-white placeholder:text-neutral-500 px-2 py-1 outline-none font-sans"
                        />
                        <button
                          onClick={handleAddUserNote}
                          className="px-2.5 py-1 bg-[#ff5352] hover:bg-[#e04544] text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Send className="w-3 h-3" />
                          <span>Salvar</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {filteredUserNotes.map((note) => (
                        <div
                          key={note.id}
                          className="p-2.5 bg-[#141416] border border-[#262626] space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between font-mono text-[10px]">
                            <button
                              onClick={() => seekTo(note.seconds)}
                              className="text-[#ffb3ae] hover:underline font-bold cursor-pointer"
                              title="Ir para este minuto"
                            >
                              [{note.time}] →
                            </button>
                            <div className="flex items-center gap-2">
                              {note.tag && (
                                <span className="text-neutral-400 text-[9px]">
                                  {note.tag}
                                </span>
                              )}
                              <button
                                onClick={() => handleDeleteUserNote(note.id)}
                                className="text-neutral-500 hover:text-red-400 cursor-pointer"
                                title="Apagar nota"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <p className="text-neutral-200 font-sans leading-relaxed">
                            {note.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VISTA 02: MOBILE INTERATIVO SINCRONIZADO */}
      {deviceView === "mobile" && (
        <div className="max-w-sm mx-auto border-4 border-[#262626] rounded-3xl bg-[#09090b] shadow-2xl overflow-hidden font-mono text-xs my-6">
          <div className="h-6 bg-black flex items-center justify-between px-5 text-[10px] text-neutral-400">
            <span>9:41</span>
            <div className="w-14 h-2.5 bg-neutral-900 rounded-full" />
            <span>5G</span>
          </div>

          <div
            onClick={togglePlay}
            className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentMasterclass.fallbackPosterUrl}
              alt={currentMasterclass.title}
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
              <div className="w-11 h-11 rounded-full bg-black/75 border border-white/60 flex items-center justify-center text-white">
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-[#ff5352]" />
                ) : (
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                )}
              </div>
            </div>
            <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 text-[#ffb3ae] text-[10px] rounded">
              {formatTime(currentSeconds)} / {formatTime(totalDuration)}
            </span>
          </div>

          {/* Barra de progresso mobile */}
          <div className="px-4 py-2 bg-[#0d0d10] border-t border-[#262626]">
            <input
              type="range"
              min={0}
              max={totalDuration}
              value={currentSeconds}
              onChange={(e) => seekTo(Number(e.target.value))}
              className="w-full h-1 accent-[#ff5352] cursor-pointer"
            />
          </div>

          {/* Abas mobile */}
          <div className="grid grid-cols-4 bg-[#111114] border-y border-[#262626] text-[10px]">
            {[
              { id: "nodes", label: "Destaque" },
              { id: "blueprint", label: "Planta" },
              { id: "transcript", label: "Fala" },
              { id: "notes", label: "Notas" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setMobileSheetTab(t.id as typeof mobileSheetTab)}
                className={`py-2 cursor-pointer ${
                  mobileSheetTab === t.id
                    ? "text-white font-bold border-b-2 border-[#ff5352]"
                    : "text-neutral-500"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-4 space-y-3 bg-[#111114] max-h-64 overflow-y-auto">
            {mobileSheetTab === "nodes" && (
              <div className="space-y-2">
                <span className="text-[#ffb3ae] text-[10px] font-bold">
                  {activeBead.time} • {activeBead.category}
                </span>
                <h4 className="text-white font-bold text-xs">{activeBead.title}</h4>
                <p className="text-neutral-300 text-[11px] font-sans leading-relaxed">
                  {activeBead.subtitle}
                </p>
              </div>
            )}

            {mobileSheetTab === "blueprint" && (
              <div className="space-y-2">
                {currentMasterclass.blueprintHotspots.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => seekTo(h.seconds)}
                    className="w-full text-left p-2 bg-[#18181b] border border-[#262626] flex justify-between items-center cursor-pointer"
                  >
                    <span className="text-white text-[11px] truncate pr-2">
                      {h.name}
                    </span>
                    <span className="text-[#ffb3ae] text-[10px] font-bold">
                      {h.time}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {mobileSheetTab === "transcript" && (
              <div className="space-y-2">
                {currentMasterclass.transcript.map((line) => (
                  <button
                    key={line.id}
                    onClick={() => seekTo(line.startSec)}
                    className={`w-full text-left p-2 border cursor-pointer ${
                      currentSeconds >= line.startSec &&
                      currentSeconds <= line.endSec
                        ? "bg-[#252528] border-[#ff5352]"
                        : "bg-[#18181b] border-[#262626]"
                    }`}
                  >
                    <span className="text-[#ffb3ae] text-[9px] block font-bold">
                      {line.timeRange}
                    </span>
                    <span className="text-neutral-300 text-[11px] font-sans">
                      {line.text}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {mobileSheetTab === "notes" && (
              <div className="space-y-2">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Nova nota..."
                    className="flex-1 bg-[#09090b] border border-[#262626] text-xs text-white px-2 py-1 font-sans outline-none"
                  />
                  <button
                    onClick={handleAddUserNote}
                    className="px-2.5 py-1 bg-[#ff5352] text-white text-[10px] font-bold cursor-pointer"
                  >
                    Salvar
                  </button>
                </div>
                {userNotes.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => seekTo(n.seconds)}
                    className="w-full text-left p-2 bg-[#18181b] border border-[#262626] cursor-pointer"
                  >
                    <span className="text-[#ffb3ae] text-[9px] font-bold block">
                      [{n.time}]
                    </span>
                    <span className="text-neutral-200 text-[11px] font-sans">
                      {n.text}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* VISTA 03: GRADE DE CAPÍTULOS */}
      {deviceView === "catalog" && (
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#262626] pb-3 text-xs font-mono">
            <span className="text-white font-bold">
              {currentMasterclass.title}
            </span>
            <span className="text-[#ffb3ae]">
              {currentMasterclass.chapters.length} capítulos
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
            {currentMasterclass.chapters.map((chap, idx) => (
              <button
                key={idx}
                onClick={() => {
                  seekTo(chap.seconds);
                  setDeviceView("desktop");
                }}
                className="text-left p-4 border bg-[#121214] border-[#262626] hover:border-[#ff5352] transition-all cursor-pointer flex flex-col justify-between space-y-2"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[#ffb3ae] text-[10px] font-bold">
                    <span>{chap.time}</span>
                    <span>{chap.duration}</span>
                  </div>
                  <h4 className="text-white font-bold text-sm">{chap.title}</h4>
                  <p className="text-neutral-400 text-xs font-sans">
                    {chap.summary}
                  </p>
                </div>
                <span className="text-[#ff5352] text-[10px] font-bold pt-2 border-t border-[#262626]">
                  Assistir trecho →
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: BAIXAR NOTAS (.MD) */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#111114] border border-[#ff5352]/50 p-6 rounded shadow-2xl space-y-4 font-mono text-xs max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#262626] pb-3">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#ff5352]" />
                <span>Baixar Resumo de Notas (.MD)</span>
              </h3>
              <button
                onClick={() => setShowExportModal(false)}
                className="text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex space-x-2 text-[10px]">
              <button
                onClick={() => setExportModalTab("preview")}
                className={`px-3 py-1 font-bold cursor-pointer ${
                  exportModalTab === "preview"
                    ? "bg-[#ff5352] text-white"
                    : "text-neutral-400"
                }`}
              >
                Prévia
              </button>
              <button
                onClick={() => setExportModalTab("markdown")}
                className={`px-3 py-1 font-bold cursor-pointer ${
                  exportModalTab === "markdown"
                    ? "bg-[#ff5352] text-white"
                    : "text-neutral-400"
                }`}
              >
                Texto Markdown
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#0a0a0c] p-4 border border-[#262626] text-neutral-300">
              {exportModalTab === "preview" ? (
                <div className="space-y-2 font-sans text-xs">
                  <h4 className="text-white text-sm font-bold font-mono">
                    {currentMasterclass.title}
                  </h4>
                  <p>
                    <strong>Minuto atual:</strong> {formatTime(currentSeconds)}
                  </p>
                  <p>
                    <strong>Notas salvas:</strong> {userNotes.length}
                  </p>
                </div>
              ) : (
                <pre className="text-[11px] font-mono whitespace-pre-wrap">
                  {markdownNotes}
                </pre>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#262626]">
              <button
                onClick={handleCopyMarkdown}
                className="px-3 py-1.5 bg-[#201f1f] text-white border border-[#262626] flex items-center gap-1.5 font-bold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedNotes ? "Copiado!" : "Copiar"}</span>
              </button>
              <button
                onClick={handleDownloadMarkdown}
                className="px-3 py-1.5 bg-[#ff5352] text-white font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Baixar .MD</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ATALHOS */}
      {showShortcutsModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#111114] border border-[#ff5352]/50 p-6 rounded shadow-2xl space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-[#262626] pb-3">
              <div className="flex items-center space-x-2 text-white">
                <Keyboard className="w-4 h-4 text-[#ff5352]" />
                <h3 className="font-bold text-sm">Atalhos de Teclado</h3>
              </div>
              <button
                onClick={() => setShowShortcutsModal(false)}
                className="text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5 max-h-[60vh] overflow-y-auto">
              {[
                { key: "Espaço / K", action: "Play / Pausar" },
                { key: "J / L", action: "Voltar ou avançar 10s" },
                { key: "[ / ]", action: "Momento anterior / próximo" },
                { key: "1 a 6", action: "Trocar aba do painel" },
                { key: "B", action: "Salvar nota neste minuto" },
                { key: "C", action: "Modo Cinema" },
                { key: "M", action: "Mutar áudio" },
                { key: "F", action: "Tela cheia" },
              ].map((s) => (
                <div
                  key={s.key}
                  className="flex items-center justify-between p-2 bg-[#18181b] border border-[#262626]"
                >
                  <span className="text-neutral-300">{s.action}</span>
                  <kbd className="px-2 py-0.5 bg-[#252528] text-white font-bold border border-neutral-700">
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <FrameQuoteCardModal
        isOpen={quoteCardModal.isOpen}
        onClose={() => setQuoteCardModal((q) => ({ ...q, isOpen: false }))}
        masterclass={currentMasterclass}
        quoteData={{
          speaker: quoteCardModal.speaker,
          text: quoteCardModal.text,
          time: quoteCardModal.time,
        }}
      />

      {keyboardToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#161619] border border-[#ff5352] text-white px-4 py-2 font-mono text-xs shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ff5352]" />
          <span>{keyboardToast}</span>
        </div>
      )}
    </div>
  );
}
