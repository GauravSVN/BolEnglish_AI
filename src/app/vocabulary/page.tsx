"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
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

  useEffect(() => {
    setDynamicCards(loadDynamicVocab());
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
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            Smart Phrasebook &amp; Mistake Fixer
          </h1>
          <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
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

        <div className="flex flex-wrap items-center gap-2 self-start">
          <button
            type="button"
            disabled={loadingMore}
            onClick={() => void fetchMoreAiWords(filter)}
            className="px-3.5 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5 shadow-sm disabled:opacity-60"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {loadingMore ? "Generating..." : "+ Load Fresh AI Words"}
          </button>

          <div className="surface-card inline-flex p-1.5 rounded-xl gap-1">
            <button
              onClick={() => setDailyOnly(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                dailyOnly
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              Today&apos;s Daily ({dateKey})
            </button>
            <button
              onClick={() => setDailyOnly(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                !dailyOnly
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              All ({levelPool.length}+ ∞)
            </button>
          </div>

          <div className="surface-card inline-flex p-1.5 rounded-xl gap-1">
            {(["all", "beginner", "intermediate", "advanced"] as const).map(
              (lvl) => (
                <button
                  key={lvl}
                  onClick={() => setFilter(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize ${
                    filter === lvl
                      ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                      : "text-[#3E564D] dark:text-[#9EB5AB]"
                  }`}
                >
                  {lvl}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      <FreeDictionaryBox />

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <FlashcardDeck
          key={`${filter}-${dailyOnly ? "d" : "a"}-${deckKey}`}
          cards={filteredCards}
          loadingMore={loadingMore}
          onLoadMore={() => fetchMoreAiWords(filter)}
        />
        <VocabDictionaryStudio mistakeItems={filteredFixes} />
      </div>
    </div>
  );
}
