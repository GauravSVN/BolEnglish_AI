"use client";

import { useState } from "react";
import { Volume2, Gauge } from "lucide-react";
import { BilingualSentence } from "@/types/learning";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

export function ShadowingPlayer({ lines }: { lines: BilingualSentence[] }) {
  const { bilingual } = useApp();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [rate, setRate] = useState<0.75 | 1.0>(1.0);

  const handlePlay = (idx: number, speed: 0.75 | 1.0) => {
    setActiveIndex(idx);
    setRate(speed);
    speakEnglish(lines[idx].english, speed);
  };

  const handlePlayAll = (speed: 0.75 | 1.0) => {
    setRate(speed);
    const combined = lines.map((l) => l.english).join(" ");
    speakEnglish(combined, speed);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs px-2.5 py-1 rounded-lg bg-[#CED46A]/45 border border-[#07553B]/20 dark:bg-[#CED46A]/15 dark:border-[#CED46A]/35 text-[#07553B] dark:text-[#CED46A] font-bold">
            Listen &amp; Repeat (Shadowing)
          </span>
          <span className="text-xs text-[#3E564D] dark:text-[#9EB5AB] flex items-center gap-1">
            <Gauge className="w-3.5 h-3.5" /> Speed: {rate}x
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handlePlayAll(0.75)}
            className="px-3 py-1.5 rounded-xl bg-[#CED46A]/40 border border-[#07553B]/25 dark:bg-[#0E2F23] dark:border-[#CED46A]/35 text-[#07553B] dark:text-[#CED46A] text-xs font-bold"
          >
            🐢 Play All (0.75x)
          </button>
          <button
            onClick={() => handlePlayAll(1.0)}
            className="px-3 py-1.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold"
          >
            🔊 Play All (1.0x)
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className={`rounded-2xl p-4 transition-all ${
              activeIndex === idx
                ? "sub-box border-[#07553B] dark:border-[#CED46A]"
                : "nested-box"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1.5">
                <p className="text-base font-semibold leading-relaxed">
                  &ldquo;{line.english}&rdquo;
                </p>
                <p className="font-mono text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  {line.phonetic}
                </p>
                {bilingual && (
                  <p className="text-sm font-hindi text-[#07553B] dark:text-[#CED46A]">
                    {line.hindi}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  onClick={() => handlePlay(idx, 0.75)}
                  className="px-2.5 py-1.5 rounded-lg nested-box text-xs font-bold text-[#07553B] dark:text-[#CED46A] hover:border-[#07553B] dark:hover:border-[#CED46A]"
                >
                  0.75x
                </button>
                <button
                  onClick={() => handlePlay(idx, 1.0)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Play
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
