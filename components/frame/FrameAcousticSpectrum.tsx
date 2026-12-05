"use client";

import { useEffect, useState } from "react";
import { Activity } from "lucide-react";
import { MasterclassDataset } from "./FrameMasterclassesData";

interface FrameAcousticSpectrumProps {
  masterclass: MasterclassDataset;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
}

export default function FrameAcousticSpectrum({
  masterclass,
  isPlaying,
  isMuted,
  volume,
}: FrameAcousticSpectrumProps) {
  const [bars, setBars] = useState<number[]>([
    15, 25, 45, 60, 80, 65, 50, 42, 35, 28, 20, 18, 14, 12, 10, 8,
  ]);
  const [currentDb, setCurrentDb] = useState(42);

  useEffect(() => {
    if (!isPlaying || isMuted || volume === 0) {
      setBars([8, 10, 12, 14, 16, 14, 12, 10, 8, 7, 6, 5, 4, 3, 2, 2]);
      setCurrentDb(24);
      return;
    }

    const interval = setInterval(() => {
      setBars((prev) =>
        prev.map(() => {
          const rand = Math.floor(Math.random() * 65) + 20;
          return Math.min(100, Math.max(10, Math.floor(rand * volume)));
        })
      );
      setCurrentDb(Math.floor(40 + Math.random() * 18 * volume));
    }, 120);

    return () => clearInterval(interval);
  }, [isPlaying, isMuted, volume]);

  return (
    <div className="p-3 bg-[#0a0a0c] border border-[#262626] font-mono text-xs space-y-2.5">
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1.5 text-white">
          <Activity className="w-3.5 h-3.5 text-[#ff5352]" />
          <span className="font-bold uppercase tracking-wider">
            Acústica do Espaço
          </span>
        </div>
        <span className="text-neutral-400">
          {masterclass.acousticData.rt60} · {currentDb} dBA
        </span>
      </div>

      <div className="h-10 bg-black/60 border border-neutral-800 p-1.5 flex items-end justify-between gap-1">
        {bars.map((height, i) => (
          <div key={i} className="flex-1 flex flex-col justify-end h-full">
            <div
              className={`w-full rounded-t-[1px] transition-all duration-100 ${
                height > 75
                  ? "bg-[#ff5352]"
                  : height > 45
                  ? "bg-[#ffb3ae]"
                  : "bg-neutral-600"
              }`}
              style={{ height: `${height}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
