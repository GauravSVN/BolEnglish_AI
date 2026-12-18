"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BookOpen, Layers, Sparkles, Wrench } from "lucide-react";
import {
  FLASHCARDS,
  MISTAKE_FIXES,
  appendDynamicVocab,
  getDailyFlashcards,
  getLocalDateKey,
  loadDynamicVocab,
  mergeVocabPool,
} from "@/data/vocabulary";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { FreeDictionaryBox } from "@/components/FreeDictionaryBox";
import { VocabDictionaryStudio } from "@/components/VocabDictionaryStudio";
import { useApp } from "@/context/AppContext";
import { FlashcardItem, LearningLevel } from "@/types/learning";

const DAILY_FETCH_KEY = "bolenglish_vocab_daily_date";

export default function VocabularyPage() {
  const { bilingual } = useApp();
  const [filter, setFilter] = useState<"all" | LearningLevel>("all");
  const [dailyOnly, setDailyOnly] = useState(true);
  const [dateKey, setDateKey] = useState(() => getLocalDateKey());
  const [dynamicCards, setDynamicCards] = useState<FlashcardItem[]>([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [freshBanner, setFreshBanner] = useState("");
  const [deckKey, setDeckKey] = useState(0);
  const [mobileTab, setMobileTab] = useState<"cards" | "dictionary" | "studio">("cards");

  useEffect(() => {
    setDynamicCards(loadDynamicVocab());
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (tab === "cards" || tab === "dictionary" || tab === "studio") {
      setMobileTab(tab);
    }
  }, []);

  const allPool = useMemo(
    () => mergeVocabPool(dynamicCards),
    [dynamicCards]
  );

  const fetchMoreAiWords = useCallback(
    async (targetLevel: "all" | LearningLevel, silent = false): Promise<number> => {
      setLoadingMore(true);
      try {
        const latestPool = mergeVocabPool(loadDynamicVocab());
        const excludePhrases = latestPool.map((c) => c.phrase);
        const res = await fetch("/api/vocabulary", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            level: targetLevel,
            excludePhrases,
            count: 8,
            topicHint: `Daily batch ${dateKey} round ${latestPool.length}`,
          }),
        });
        if (!res.ok) return 0;
        const data = await res.json();
        if (Array.isArray(data.cards) && data.cards.length > 0) {
          const updated = appendDynamicVocab(data.cards as FlashcardItem[]);
          setDynamicCards(updated);
          setDeckKey((k) => k + 1);
          if (!silent) {
            setFreshBanner(
              `+${data.cards.length} new AI words added (Total pool: ${
                updated.length + FLASHCARDS.length
              })`
            );
            setTimeout(() => setFreshBanner(""), 3500);
          }
          return data.cards.length;
        }
        return 0;
      } catch {
        return 0;
      } finally {
        setLoadingMore(false);
      }
    },
    [dateKey]
  );

  // Automatically generate fresh AI vocabulary whenever calendar date changes
  useEffect(() => {
    try {
      const lastFetched = localStorage.getItem(DAILY_FETCH_KEY);
      if (lastFetched !== dateKey) {
        localStorage.setItem(DAILY_FETCH_KEY, dateKey);
        void fetchMoreAiWords("all", true);
      }
    } catch {
      // ignore storage access issues
    }
  }, [dateKey, fetchMoreAiWords]);

  // Automatically check if calendar date changed while tab stays open
  useEffect(() => {
    const timer = setInterval(() => {
      const nextKey = getLocalDateKey();
      if (nextKey !== dateKey) {
        setDateKey(nextKey);
      }
    }, 60_000);
    return () => clearInterval(timer);
  }, [dateKey]);

  const levelDynamic =
    filter === "all"
      ? dynamicCards
      : dynamicCards.filter((c) => c.level === filter);
  const levelBase =
    filter === "all"
      ? FLASHCARDS
      : FLASHCARDS.filter((c) => c.level === filter);

  const levelPool =
    filter === "all"
      ? allPool
      : allPool.filter((c) => c.level === filter);

  const dailyCurated = getDailyFlashcards(
    levelBase,
    dateKey,
    filter === "all" ? 5 : 4
  );
  const filteredCards = dailyOnly
    ? [...levelDynamic.slice(0, 12), ...dailyCurated]
    : levelPool;

  const filteredFixes =
    filter === "all"
      ? MISTAKE_FIXES
      : MISTAKE_FIXES.filter((m) => m.level === filter);

  return (
    <div className="space-y-5 sm:space-y-8">
      {/* Header & Controls */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-heading text-xl sm:text-3xl font-bold">
              Smart Phrasebook &amp; Mistake Fixer
            </h1>
            <p className="text-xs sm:text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "Har din unlimited naye daily-use words AI se update hote hain — card flip karein (English + Hindi meaning) aur Dashboard ke liye Save karein."
                : "Unlimited fresh daily-use words update automatically via AI — flip cards for clear English meanings or load new words anytime."}
            </p>
            {freshBanner && (
              <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                ✨ {freshBanner}
              </p>
            )}
          </div>

          {/* Primary Action + Daily/All Toggle */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={loadingMore}
              onClick={() => void fetchMoreAiWords(filter)}
              className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-60 min-h-[38px]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {loadingMore ? "Generating..." : "+ Load Fresh AI Words"}
            </button>

            <div className="surface-card inline-flex p-1 rounded-xl gap-1">
              <button
                onClick={() => setDailyOnly(true)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                  dailyOnly
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                Today ({dateKey.slice(5)})
              </button>
              <button
                onClick={() => setDailyOnly(false)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                  !dailyOnly
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                All ({levelPool.length}+ ∞)
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal-Scrollable Level Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {(["all", "beginner", "intermediate", "advanced"] as const).map(
            (lvl) => (
              <button
                key={lvl}
                onClick={() => setFilter(lvl)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize whitespace-nowrap shrink-0 transition-colors ${
                  filter === lvl
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] shadow-sm"
                    : "surface-card text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                {lvl === "all" ? "All Levels" : lvl}
              </button>
            )
          )}
        </div>
      </div>

      {/* Mobile App Segmented Bar (Sticky below Navbar) */}
      <div className="md:hidden sticky top-16 z-30 -mx-1 px-1 py-1.5 bg-[#F4F7F4]/95 dark:bg-[#04140E]/95 backdrop-blur-md">
        <div className="surface-card rounded-2xl p-1 grid grid-cols-3 gap-1 shadow-sm">
          <button
            type="button"
            onClick={() => setMobileTab("cards")}
            className={`py-2 px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              mobileTab === "cards"
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>Cards ({filteredCards.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("dictionary")}
            className={`py-2 px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              mobileTab === "dictionary"
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>Dictionary</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("studio")}
            className={`py-2 px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              mobileTab === "studio"
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            <Wrench className="w-3.5 h-3.5 shrink-0" />
            <span>Studio</span>
          </button>
        </div>
      </div>

      {/* Dictionary Section */}
      <div className={mobileTab === "dictionary" ? "block" : "hidden md:block"}>
        <FreeDictionaryBox />
      </div>

      {/* Flashcards + Study Studio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start min-w-0 w-full">
        <div className={`min-w-0 ${mobileTab === "cards" ? "block" : "hidden md:block"}`}>
          <FlashcardDeck
            key={`${filter}-${dailyOnly ? "d" : "a"}-${deckKey}`}
            cards={filteredCards}
            loadingMore={loadingMore}
            onLoadMore={() => fetchMoreAiWords(filter)}
          />
        </div>
        <div className={`min-w-0 ${mobileTab === "studio" ? "block" : "hidden md:block"}`}>
          <VocabDictionaryStudio mistakeItems={filteredFixes} />
        </div>
      </div>
    </div>
  );
}
