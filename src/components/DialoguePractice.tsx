"use client";

import { useState } from "react";
import { Volume2, Play, CheckCircle2 } from "lucide-react";
import { DialogueScenario } from "@/types/learning";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

export function DialoguePractice({
  dialogues,
}: {
  dialogues: DialogueScenario[];
}) {
  const { bilingual } = useApp();
  const [selectedId, setSelectedId] = useState(dialogues[0]?.id ?? "");
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  const active =
    dialogues.find((d) => d.id === selectedId) ?? dialogues[0];

  if (!active) {
    return (
      <div className="surface-card rounded-2xl p-6 text-sm text-[#3E564D] dark:text-[#9EB5AB]">
        No dialogues available for this level yet.
      </div>
    );
  }

  const playConversation = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    active.lines.forEach((line, idx) => {
      const u = new SpeechSynthesisUtterance(line.english);
      u.lang = "en-US";
      u.pitch = line.speaker === "A" ? 1.05 : 0.92;
      u.rate = 0.98;
      u.onstart = () => setActiveLine(idx);
      if (idx === active.lines.length - 1) {
        u.onend = () => setActiveLine(null);
      }
      window.speechSynthesis.speak(u);
    });
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-4 space-y-3">
        {dialogues.map((dlg) => (
          <button
            key={dlg.id}
            onClick={() => {
              setSelectedId(dlg.id);
              setActiveLine(null);
              setPickedOption(null);
            }}
            className={`w-full text-left rounded-2xl p-4 transition-all ${
              dlg.id === active.id ? "surface-card-featured" : "surface-card"
            }`}
          >
            <p className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]">
              {dlg.setting}
            </p>
            <p className="font-heading font-bold text-sm mt-0.5">{dlg.title}</p>
          </button>
        ))}
      </div>

      <div className="lg:col-span-8 surface-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
              {active.setting} • 2-Person Audio Dialogue
            </span>
            <h2 className="font-heading text-xl font-bold">{active.title}</h2>
            {bilingual && (
              <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                {active.hindiSummary}
              </p>
            )}
          </div>
          <button
            onClick={playConversation}
            className="px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" /> Play Full Conversation
          </button>
        </div>

        <div className="space-y-3">
          {active.lines.map((line, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-4 transition-all ${
                activeLine === idx
                  ? "sub-box border-2 border-[#07553B] dark:border-[#CED46A]"
                  : line.speaker === "B"
                  ? "bg-[#07553B]/10 dark:bg-[#07553B]/40 border border-[#07553B]/25 dark:border-[#CED46A]/25 ml-4"
                  : "nested-box mr-4"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]">
                  {line.name}
                </span>
                <button
                  onClick={() => {
                    setActiveLine(idx);
                    speakEnglish(line.english, 0.95);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Listen
                </button>
              </div>
              <p className="text-sm font-semibold">{line.english}</p>
              {bilingual && (
                <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB] mt-1">
                  {line.hindi}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="nested-box rounded-xl p-4 space-y-2.5">
          <p className="text-xs font-bold">
            Quick Check: {active.comprehension.question}
          </p>
          <div className="space-y-2">
            {active.comprehension.options.map((opt, idx) => {
              const isPicked = pickedOption === idx;
              const isRight = active.comprehension.correctIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setPickedOption(idx)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                    isPicked
                      ? isRight
                        ? "bg-[#CED46A]/45 border-2 border-[#07553B] text-[#07553B]"
                        : "bg-rose-50 dark:bg-rose-500/15 border border-rose-400"
                      : "sub-box"
                  }`}
                >
                  <span>{opt}</span>
                  {isPicked && isRight && (
                    <CheckCircle2 className="w-4 h-4 text-[#07553B]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
