"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Search,
  Sparkles,
  Square,
  Volume2,
} from "lucide-react";
import {
  DAILY_READING_ARTICLES,
  ReadingArticle,
  getDailyTopicIndex,
} from "@/data/reading-daily";
import { getLocalDateKey } from "@/data/vocabulary";
import { LevelBadge } from "@/components/LevelBadge";
import { speakEnglish, stopSpeaking } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

export function ReadingStudio() {
  const { bilingual, recordPracticeSession } = useApp();
  const dateKey = getLocalDateKey();
  const todayDefault = DAILY_READING_ARTICLES[getDailyTopicIndex(dateKey)];

  const [category, setCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeId, setActiveId] = useState(todayDefault.id);
  const [pickedAnswer, setPickedAnswer] = useState<number | null>(null);
  const [isReading, setIsReading] = useState(false);
  const [bookmarks, setBookmarks] = useState<Record<string, number>>({});
  const [customArticles, setCustomArticles] = useState<ReadingArticle[]>([]);
  const [aiTopicInput, setAiTopicInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("bolenglish_reading_bookmarks");
      if (saved) setBookmarks(JSON.parse(saved));
      const savedArts = localStorage.getItem("bolenglish_custom_reading_articles");
      if (savedArts) setCustomArticles(JSON.parse(savedArts));
    } catch {
      // ignore
    }
  }, []);

  const toggleBookmark = (paraIdx: number) => {
    setBookmarks((prev) => {
      const next = { ...prev };
      if (next[activeArticle.id] === paraIdx) {
        delete next[activeArticle.id];
      } else {
        next[activeArticle.id] = paraIdx;
      }
      try {
        localStorage.setItem("bolenglish_reading_bookmarks", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const allArticles = useMemo(
    () => [...customArticles, ...DAILY_READING_ARTICLES],
    [customArticles]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allArticles.filter((a) => {
      if (category !== "all" && a.category !== category) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.hindiTitle.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [allArticles, category, searchQuery]);

  const activeArticle =
    filtered.find((a) => a.id === activeId) ||
    filtered[0] ||
    allArticles[0];

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const selectArticle = (id: string) => {
    stopSpeaking();
    setIsReading(false);
    setActiveId(id);
    setPickedAnswer(null);
  };

  const readFullPassage = (rate: number) => {
    const fullText = activeArticle.paragraphs.map((p) => p.en).join(" ");
    setIsReading(true);
    speakEnglish(fullText, rate, "en-US");
    recordPracticeSession("reading", activeArticle.level, activeArticle.title, 60);
  };

  const goNextTopic = () => {
    const idx = filtered.findIndex((a) => a.id === activeArticle.id);
    const next = filtered[(idx + 1) % filtered.length] || allArticles[0];
    selectArticle(next.id);
  };

  const handleGenerateAiReading = async (topicOverride?: string) => {
    const topic = (topicOverride ?? aiTopicInput).trim();
    if (!topic || aiLoading) return;
    setAiLoading(true);
    try {
      const res = await fetch("/api/reading-topic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, level: "intermediate" }),
      });
      const data = await res.json();
      if (res.ok && data.article) {
        const newArt = data.article as ReadingArticle;
        setCustomArticles((prev) => {
          const updated = [newArt, ...prev].slice(0, 15);
          try {
            localStorage.setItem("bolenglish_custom_reading_articles", JSON.stringify(updated));
          } catch {
            // ignore
          }
          return updated;
        });
        setCategory("all");
        setSearchQuery("");
        setAiTopicInput("");
        selectArticle(newArt.id);
      }
    } catch {
      // handled gracefully
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6 min-w-0 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/55 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
            <BookOpen className="w-3.5 h-3.5" />
            Daily New Reading Topics ({dateKey})
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            Daily Reading &amp; Pronunciation Practice
          </h1>
          <p className="text-xs sm:text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "हर दिन नए-नए टॉपिक ज़ोर से पढ़ें, कठिन शब्दों के हिंदी अर्थ समझें और अपनी अंग्रेज़ी व उच्चारण सुधारें।"
              : "Read fresh daily topics aloud, learn key words with Hindi meanings, and sharpen your reading fluency."}
          </p>
        </div>

        <button
          type="button"
          onClick={goNextTopic}
          className="px-4 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5 self-start shrink-0 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Next New Topic
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* AI Custom Reading Topic Generator */}
      <div className="surface-card-featured rounded-2xl p-4 space-y-2.5 min-w-0 w-full overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            AI Custom Reading Generator (Horror, Novels, Spiritual, or Any Topic)
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
            {["Horror Story", "Classic Novel", "Spiritual Peace", "Space Discovery"].map((ex) => (
              <button
                key={ex}
                type="button"
                disabled={aiLoading}
                onClick={() => void handleGenerateAiReading(ex)}
                className="px-2.5 py-1 rounded-full nested-box text-[11px] font-bold whitespace-nowrap shrink-0 hover:border-[#07553B] dark:hover:border-[#CED46A]"
              >
                + {ex}
              </button>
            ))}
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleGenerateAiReading();
          }}
          className="flex flex-col sm:flex-row gap-2 min-w-0"
        >
          <input
            type="text"
            value={aiTopicInput}
            onChange={(e) => setAiTopicInput(e.target.value)}
            placeholder="Type any topic to read (e.g. Haunted mansion, Swami Vivekananda, Tech)... "
            className="flex-1 min-w-0 px-3.5 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
          />
          <button
            type="submit"
            disabled={aiLoading || !aiTopicInput.trim()}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {aiLoading ? "Generating..." : "Generate AI Reading"}
          </button>
        </form>
      </div>

      {/* Category & Search Bar */}
      <div className="surface-card rounded-2xl p-3.5 sm:p-4 space-y-3 min-w-0 w-full overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap min-w-0">
            {(
              [
                "all",
                "Motivation",
                "Spiritual",
                "Horror & Mystery",
                "Novels & Fiction",
                "Daily Life",
                "Career & Tech",
                "Social & Culture",
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 ${
                  category === cat
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                {cat === "all" ? "All Topics" : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#3E564D] dark:text-[#9EB5AB]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reading topic..."
              className="w-full min-w-0 pl-9 pr-3 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
            />
          </div>
        </div>

        {/* Topic Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 min-w-0">
          {filtered.map((a) => {
            const isSelected = a.id === activeArticle.id;
            const isToday = a.id === todayDefault.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => selectArticle(a.id)}
                className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                  isSelected
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                {isToday && <span>🌟</span>}
                <span className="max-w-[180px] truncate">{a.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Reading Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
        {/* Left: Passage */}
        <div className="lg:col-span-8 surface-card rounded-2xl p-4 sm:p-6 space-y-5 min-w-0 w-full overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#B7C7BC]/60 dark:border-[#1D4D3A] pb-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <LevelBadge level={activeArticle.level} />
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold nested-box">
                  {activeArticle.category} • {activeArticle.readMinutes} min read
                </span>
                {activeArticle.id === todayDefault.id && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
                    Today&apos;s Pick
                  </span>
                )}
              </div>
              <h2 className="font-heading text-lg sm:text-2xl font-bold">
                {activeArticle.title}
              </h2>
              {bilingual && (
                <p className="text-xs sm:text-sm font-hindi text-[#07553B] dark:text-[#CED46A] font-semibold">
                  {activeArticle.hindiTitle}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => readFullPassage(0.75)}
                className="px-3 py-1.5 rounded-xl nested-box text-xs font-bold inline-flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> 0.75x Slow
              </button>
              <button
                type="button"
                onClick={() => readFullPassage(1.0)}
                className="px-3 py-1.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> Read Aloud
              </button>
              {isReading && (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setIsReading(false);
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <Square className="w-3 h-3" /> Stop
                </button>
              )}
            </div>
          </div>

          {bookmarks[activeArticle.id] !== undefined && (
            <div className="nested-box rounded-xl px-3.5 py-2 flex items-center justify-between gap-2 border border-[#07553B]/30 dark:border-[#CED46A]/40">
              <span className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 fill-current" />
                Bookmarked at Paragraph #{bookmarks[activeArticle.id] + 1}
              </span>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(
                    activeArticle.paragraphs[bookmarks[activeArticle.id]]?.en || "",
                    0.95
                  )
                }
                className="px-3 py-1 rounded-lg bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1"
              >
                <Volume2 className="w-3 h-3" /> Resume Audio
              </button>
            </div>
          )}

          <div className="space-y-4">
            {activeArticle.paragraphs.map((p, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-4 space-y-2 ${
                  bookmarks[activeArticle.id] === idx
                    ? "bg-[#CED46A]/25 dark:bg-[#CED46A]/10 border-2 border-[#07553B] dark:border-[#CED46A]"
                    : "sub-box"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm sm:text-base leading-relaxed font-medium">
                    {p.en}
                  </p>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(idx)}
                      className={`p-2 rounded-lg border transition-colors ${
                        bookmarks[activeArticle.id] === idx
                          ? "bg-[#CED46A] text-[#07553B] border-[#07553B]/40"
                          : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                      }`}
                      title="Bookmark where I stopped reading"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          bookmarks[activeArticle.id] === idx ? "fill-current" : ""
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(p.en, 0.95)}
                      className="p-2 rounded-lg nested-box shrink-0"
                      title="Listen to paragraph"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#07553B] dark:text-[#CED46A]" />
                    </button>
                  </div>
                </div>
                {bilingual && (
                  <p className="text-xs sm:text-sm font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    {p.hi}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Reading Check Question */}
          <div className="nested-box rounded-xl p-4 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Reading Check
            </p>
            <p className="text-xs sm:text-sm font-bold">
              {activeArticle.checkQuestion.question}
            </p>
            <div className="space-y-1.5">
              {activeArticle.checkQuestion.options.map((opt, idx) => {
                const isAnswered = pickedAnswer !== null;
                const isRight = idx === activeArticle.checkQuestion.correctIndex;
                let cls = "sub-box";
                if (isAnswered && isRight) {
                  cls =
                    "bg-[#CED46A]/45 border-2 border-[#07553B] dark:bg-[#CED46A]/20 dark:border-[#CED46A]";
                } else if (isAnswered && pickedAnswer === idx && !isRight) {
                  cls = "bg-rose-50 border-2 border-rose-500 dark:bg-rose-500/15";
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPickedAnswer(idx)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {pickedAnswer !== null && (
              <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A] font-semibold">
                💡 {activeArticle.checkQuestion.explanationHi}
              </p>
            )}
          </div>
        </div>

        {/* Right: Key Words Learned */}
        <div className="lg:col-span-4 surface-card rounded-2xl p-4 sm:p-5 space-y-3 min-w-0 w-full overflow-hidden">
          <h3 className="font-heading font-bold text-base text-[#07553B] dark:text-[#CED46A]">
            📖 Key Words in Today&apos;s Reading
          </h3>
          <div className="space-y-2.5">
            {activeArticle.keyWords.map((kw) => (
              <div key={kw.word} className="nested-box rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                    {kw.word}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(kw.word, 0.85)}
                    className="p-1.5 rounded-lg sub-box"
                  >
                    <Volume2 className="w-3 h-3" />
                  </button>
                </div>
                <p className="text-xs font-hindi font-semibold">
                  अर्थ: {kw.meaningHi}
                </p>
                <p className="text-[11px] italic text-[#3E564D] dark:text-[#9EB5AB]">
                  &ldquo;{kw.usage}&rdquo;
                </p>
              </div>
            ))}
          </div>
          {activeArticle.relatedLinks && activeArticle.relatedLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[11px] font-bold text-[#3E564D] dark:text-[#9EB5AB]">
                Related Links:
              </span>
              {activeArticle.relatedLinks.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full nested-box text-[11px] font-bold inline-flex items-center gap-1 hover:border-[#07553B] dark:hover:border-[#CED46A]"
                >
                  {lnk.label}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
