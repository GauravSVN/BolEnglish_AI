"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, PenLine, Search, Volume2 } from "lucide-react";
import { WRITING_MISTAKES_AVOID, WRITING_PROMPTS } from "@/data/writing-gd";
import { WritingCoachPanel } from "@/components/WritingCoachPanel";
import { LevelBadge } from "@/components/LevelBadge";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

export function WritingStudio() {
  const { bilingual } = useApp();
  const [tab, setTab] = useState<"practice" | "mistakes">("practice");
  const [activePromptId, setActivePromptId] = useState(WRITING_PROMPTS[0].id);
  const [showSample, setShowSample] = useState(false);
  const [mistakeCat, setMistakeCat] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const activePrompt =
    WRITING_PROMPTS.find((p) => p.id === activePromptId) || WRITING_PROMPTS[0];

  const filteredMistakes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WRITING_MISTAKES_AVOID.filter((m) => {
      if (mistakeCat !== "all" && m.category !== mistakeCat) return false;
      if (!q) return true;
      return (
        m.wrong.toLowerCase().includes(q) ||
        m.correct.toLowerCase().includes(q) ||
        m.whyHi.toLowerCase().includes(q)
      );
    });
  }, [mistakeCat, searchQuery]);

  return (
    <div className="space-y-6 min-w-0 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/55 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
            <PenLine className="w-3.5 h-3.5" />
            Writing Practice &amp; Common Mistakes Guide
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            Writing Practice &amp; Mistakes to Avoid
          </h1>
          <p className="text-xs sm:text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "रोज़ ईमेल, मैसेज और पैराग्राफ लिखकर AI से चेक कराएँ, और जानें कि लिखते समय कौन-सी गलतियाँ कभी नहीं करनी चाहिए।"
              : "Practice daily emails, messages, and paragraphs with instant AI review, and master the common mistakes you should never make."}
          </p>
        </div>

        <div className="surface-card inline-flex p-1.5 rounded-xl gap-1 self-start shrink-0">
          <button
            type="button"
            onClick={() => setTab("practice")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              tab === "practice"
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            <PenLine className="w-3.5 h-3.5" />
            Write &amp; AI Check
          </button>
          <button
            type="button"
            onClick={() => setTab("mistakes")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              tab === "mistakes"
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Mistakes to Avoid ({WRITING_MISTAKES_AVOID.length})
          </button>
        </div>
      </div>

      {tab === "practice" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
          {/* Left: Daily Writing Prompts */}
          <div className="lg:col-span-5 space-y-4 min-w-0 w-full">
            <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-3 min-w-0 overflow-hidden">
              <p className="text-xs font-bold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
                Pick a Writing Prompt:
              </p>
              <div className="space-y-2">
                {WRITING_PROMPTS.map((p) => {
                  const isSelected = p.id === activePrompt.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActivePromptId(p.id);
                        setShowSample(false);
                      }}
                      className={`w-full text-left rounded-xl p-3 space-y-1 transition-all ${
                        isSelected ? "surface-card-featured" : "nested-box"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <LevelBadge level={p.level} />
                      </div>
                      <p className="font-heading font-bold text-sm">{p.title}</p>
                      {bilingual && (
                        <p className="text-[11px] font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                          {p.hindiTitle}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="sub-box rounded-xl p-4 space-y-2.5">
                <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                  Task:
                </p>
                <p className="text-xs sm:text-sm font-medium">
                  {activePrompt.promptEn}
                </p>
                <button
                  type="button"
                  onClick={() => setShowSample((s) => !s)}
                  className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] underline"
                >
                  {showSample ? "Hide Sample Answer" : "View Model Sample Answer →"}
                </button>
                {showSample && (
                  <div className="nested-box rounded-xl p-3 space-y-2">
                    <p className="text-xs leading-relaxed">
                      {activePrompt.sampleAnswer}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(activePrompt.sampleAnswer, 0.95)}
                      className="px-2.5 py-1 rounded-lg sub-box text-[11px] font-bold inline-flex items-center gap-1"
                    >
                      <Volume2 className="w-3 h-3" /> Hear Sample
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Existing Writing Coach Panel */}
          <div className="lg:col-span-7 min-w-0 w-full">
            <WritingCoachPanel />
          </div>
        </div>
      ) : (
        <div className="space-y-4 min-w-0 w-full">
          <div className="surface-card rounded-2xl p-4 space-y-3 min-w-0 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap min-w-0">
                {(
                  [
                    "all",
                    "Redundancy",
                    "Grammar Trap",
                    "Preposition",
                    "Email & Tone",
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMistakeCat(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 ${
                      mistakeCat === cat
                        ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                        : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                    }`}
                  >
                    {cat === "all" ? "All Mistakes" : cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64 shrink-0">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#3E564D] dark:text-[#9EB5AB]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search mistake rule..."
                  className="w-full min-w-0 pl-9 pr-3 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0">
            {filteredMistakes.map((item) => (
              <div
                key={item.id}
                className="surface-card rounded-2xl p-4 sm:p-5 space-y-3 min-w-0 w-full overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A]/45 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
                    {item.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.correct, 0.95)}
                    className="px-2.5 py-1 rounded-lg nested-box text-[11px] font-bold inline-flex items-center gap-1"
                  >
                    <Volume2 className="w-3 h-3" /> Hear Right
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-300 dark:border-rose-400/30 text-xs">
                  <p className="font-bold text-[#E11D48] dark:text-[#FB7185]">
                    ❌ Never Write:
                  </p>
                  <p className="mt-0.5 font-medium">{item.wrong}</p>
                </div>

                <div className="p-3 rounded-xl bg-[#CED46A]/30 dark:bg-[#CED46A]/10 border border-[#07553B]/30 dark:border-[#CED46A]/35 text-xs">
                  <p className="font-bold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Write Instead:
                  </p>
                  <p className="mt-0.5 font-semibold">{item.correct}</p>
                </div>

                <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                  💡 {bilingual ? item.whyHi : item.whyEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
