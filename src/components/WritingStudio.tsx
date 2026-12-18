"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  PenLine,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  WRITING_MISTAKES_AVOID,
  WRITING_PROMPTS,
  WritingPromptTask,
} from "@/data/writing-gd";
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
  const [customPrompts, setCustomPrompts] = useState<WritingPromptTask[]>([]);
  const [aiTopicInput, setAiTopicInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [bookmarkedPromptId, setBookmarkedPromptId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("bolenglish_custom_writing_prompts");
      if (saved) setCustomPrompts(JSON.parse(saved));
      const bm = localStorage.getItem("bolenglish_writing_bookmark");
      if (bm) setBookmarkedPromptId(bm);
    } catch {
      // ignore
    }
  }, []);

  const allPrompts = useMemo(
    () => [...customPrompts, ...WRITING_PROMPTS],
    [customPrompts]
  );

  const activePrompt =
    allPrompts.find((p) => p.id === activePromptId) || allPrompts[0];

  const togglePromptBookmark = (id: string) => {
    const next = bookmarkedPromptId === id ? null : id;
    setBookmarkedPromptId(next);
    try {
      if (next) localStorage.setItem("bolenglish_writing_bookmark", next);
      else localStorage.removeItem("bolenglish_writing_bookmark");
    } catch {
      // ignore
    }
  };

  const handleGenerateAiPrompt = async (topicOverride?: string) => {
    const topic = (topicOverride ?? aiTopicInput).trim();
    if (!topic || aiLoading) return;
    setAiLoading(true);
    try {
      const res = await fetch("/api/writing-topic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, level: "intermediate" }),
      });
      const data = await res.json();
      if (res.ok && data.prompt) {
        const newPrompt = data.prompt as WritingPromptTask;
        setCustomPrompts((prev) => {
          const updated = [newPrompt, ...prev].slice(0, 15);
          try {
            localStorage.setItem("bolenglish_custom_writing_prompts", JSON.stringify(updated));
          } catch {
            // ignore
          }
          return updated;
        });
        setAiTopicInput("");
        setActivePromptId(newPrompt.id);
        setShowSample(false);
      }
    } catch {
      // handled gracefully
    } finally {
      setAiLoading(false);
    }
  };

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
        <div className="space-y-4 min-w-0 w-full">
          {/* AI Custom Writing Prompt Generator */}
          <div className="surface-card-featured rounded-2xl p-4 space-y-2.5 min-w-0 w-full overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                AI Custom Writing Topic Generator (Email, Story, Essay, or Any Topic)
              </p>
              {bookmarkedPromptId && (
                <button
                  type="button"
                  onClick={() => setActivePromptId(bookmarkedPromptId)}
                  className="px-2.5 py-1 rounded-full bg-[#CED46A] text-[#07553B] text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <Bookmark className="w-3 h-3 fill-current" /> Resume Bookmarked Prompt
                </button>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleGenerateAiPrompt();
              }}
              className="flex flex-col sm:flex-row gap-2 min-w-0"
            >
              <input
                type="text"
                value={aiTopicInput}
                onChange={(e) => setAiTopicInput(e.target.value)}
                placeholder="Type any writing topic (e.g. Resignation email, Horror story, Self-discipline)..."
                className="flex-1 min-w-0 px-3.5 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
              />
              <button
                type="submit"
                disabled={aiLoading || !aiTopicInput.trim()}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {aiLoading ? "Generating..." : "Create Writing Task"}
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
            {/* Left: Daily Writing Prompts */}
            <div className="lg:col-span-5 space-y-4 min-w-0 w-full">
              <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-3 min-w-0 overflow-hidden">
                <p className="text-xs font-bold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
                  Pick a Writing Prompt ({allPrompts.length}):
                </p>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {allPrompts.map((p) => {
                    const isSelected = p.id === activePrompt.id;
                    const isBm = bookmarkedPromptId === p.id;
                    return (
                      <div
                        key={p.id}
                        className={`rounded-xl p-3 flex items-start justify-between gap-2 transition-all ${
                          isSelected ? "surface-card-featured" : "nested-box"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActivePromptId(p.id);
                            setShowSample(false);
                          }}
                          className="text-left space-y-1 flex-1 min-w-0"
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <LevelBadge level={p.level} />
                            <span className="text-[10px] font-bold text-[#3E564D] dark:text-[#9EB5AB]">
                              {p.category}
                            </span>
                          </div>
                          <p className="font-heading font-bold text-sm">{p.title}</p>
                          {bilingual && (
                            <p className="text-[11px] font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                              {p.hindiTitle}
                            </p>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePromptBookmark(p.id)}
                          className={`p-1.5 rounded-lg border shrink-0 ${
                            isBm
                              ? "bg-[#CED46A] text-[#07553B] border-[#07553B]/40"
                              : "sub-box text-[#3E564D] dark:text-[#9EB5AB]"
                          }`}
                          title="Bookmark prompt"
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBm ? "fill-current" : ""}`} />
                        </button>
                      </div>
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
                  {activePrompt.relatedLinks && activePrompt.relatedLinks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activePrompt.relatedLinks.map((lnk) => (
                        <a
                          key={lnk.url}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-full nested-box text-[11px] font-bold inline-flex items-center gap-1"
                        >
                          {lnk.label} <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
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
