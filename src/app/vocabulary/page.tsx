"use client";

import { useEffect, useState } from "react";
import {
  FLASHCARDS,
  MISTAKE_FIXES,
  getDailyFlashcards,
  getLocalDateKey,
} from "@/data/vocabulary";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { MistakeFixerList } from "@/components/MistakeFixerList";
import { useApp } from "@/context/AppContext";
import { LearningLevel } from "@/types/learning";

export default function VocabularyPage() {
  const { bilingual } = useApp();
  const [filter, setFilter] = useState<"all" | LearningLevel>("all");
  const [dailyOnly, setDailyOnly] = useState(true);
  const [dateKey, setDateKey] = useState(() => getLocalDateKey());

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

  const levelPool =
    filter === "all"
      ? FLASHCARDS
      : FLASHCARDS.filter((c) => c.level === filter);

  const filteredCards = dailyOnly
    ? getDailyFlashcards(levelPool, dateKey, filter === "all" ? 8 : 5)
    : levelPool;

  const filteredFixes =
    filter === "all"
      ? MISTAKE_FIXES
      : MISTAKE_FIXES.filter((m) => m.level === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            Smart Phrasebook &amp; Mistake Fixer
          </h1>
          <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "Har din naye daily-use words automatically update hote hain — card flip karein (English + Hindi meaning) aur Dashboard ke liye Save karein."
              : "Fresh daily-use words update automatically each day — flip cards for clear English meanings and save favorites to your Dashboard."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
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
              All ({levelPool.length})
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

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <FlashcardDeck cards={filteredCards} />
        <MistakeFixerList items={filteredFixes} />
      </div>
    </div>
  );
}
