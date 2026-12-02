"use client";

import { useState } from "react";
import { Volume2, Bookmark, CheckCircle2, RotateCw, Sparkles } from "lucide-react";
import { FlashcardItem } from "@/types/learning";
import { LevelBadge } from "@/components/LevelBadge";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

export function FlashcardDeck({
  cards,
  onLoadMore,
  loadingMore = false,
}: {
  cards: FlashcardItem[];
  onLoadMore?: () => Promise<number> | void;
  loadingMore?: boolean;
}) {
  const { bilingual, student, toggleMasterCard, toggleSavePhrase } = useApp();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const safeIdx = cards.length > 0 ? index % cards.length : 0;
  const current = cards[safeIdx];

  if (!current) {
    return (
      <div className="surface-card rounded-2xl p-6 text-sm text-[#3E564D] dark:text-[#9EB5AB]">
        No flashcards found for this filter.
      </div>
    );
  }

  const isMastered = student.masteredCards.includes(current.id);
  const isSaved = student.savedPhrases.includes(current.id);
  const isLastCard = safeIdx === cards.length - 1;

  const go = async (delta: number) => {
    setFlipped(false);
    if (delta > 0 && isLastCard && onLoadMore && !loadingMore) {
      await onLoadMore();
      setIndex(0);
      return;
    }
    setIndex((prev) => (prev + delta + cards.length) % cards.length);
  };

  return (
    <div className="space-y-4">
      <div className="perspective-1000">
        <div
          onClick={() => setFlipped((f) => !f)}
          className={`relative h-80 cursor-pointer transition-transform duration-500 preserve-3d ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front */}
          <div className="surface-card-featured absolute inset-0 backface-hidden rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <LevelBadge level={current.level} suffix={current.category} />
              <span className="text-xs text-[#3E564D] dark:text-[#9EB5AB] inline-flex items-center gap-1">
                <RotateCw className="w-3.5 h-3.5" /> Tap to flip
              </span>
            </div>

            <div className="text-center space-y-2">
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold">
                &ldquo;{current.phrase}&rdquo;
              </h3>
              <p className="font-mono text-xs text-[#07553B] dark:text-[#CED46A]">
                {current.phonetic}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakEnglish(current.phrase, 0.95);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold"
              >
                <Volume2 className="w-3.5 h-3.5" /> Pronounce
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSavePhrase(current.id);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border ${
                  isSaved
                    ? "bg-[#CED46A] text-[#07553B] border-[#07553B]/30"
                    : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                {isSaved ? "Saved" : "Save"}
              </button>
            </div>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-[#07553B] to-[#043625] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-xl border border-[#CED46A]">
            <div className="flex items-center justify-between text-xs text-[#CED46A]">
              <span>Meaning &amp; Usage</span>
              <span>Tap to flip back ↻</span>
            </div>
            <div className="space-y-3">
              <p className="text-lg font-semibold">{current.meaning}</p>
              {bilingual && (
                <p className="text-sm bg-[#CED46A]/20 border border-[#CED46A]/40 text-[#F2F7F4] rounded-xl px-3.5 py-2 font-hindi">
                  Hindi: {current.hindiMeaning}
                </p>
              )}
              <p className="text-sm italic opacity-95">&ldquo;{current.example}&rdquo;</p>
            </div>
            <div className="text-xs text-[#CED46A]">Tip: {current.usageTip}</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => go(-1)}
          className="surface-card px-4 py-2.5 rounded-xl text-xs font-bold"
        >
          ← Previous
        </button>
        <span className="text-xs font-semibold text-[#3E564D] dark:text-[#9EB5AB]">
          Card {safeIdx + 1} / {cards.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleMasterCard(current.id)}
            className={`inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-bold border ${
              isMastered
                ? "bg-[#CED46A] text-[#07553B] border-[#07553B]/30"
                : "surface-card"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isMastered ? "Mastered" : "Mark Mastered"}
          </button>
          <button
            onClick={() => void go(1)}
            disabled={loadingMore}
            className="px-4 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold shadow-sm inline-flex items-center gap-1 disabled:opacity-60"
          >
            {loadingMore ? (
              "Loading AI Words..."
            ) : isLastCard && onLoadMore ? (
              <>
                <Sparkles className="w-3.5 h-3.5" /> Load Fresh Words →
              </>
            ) : (
              "Next →"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
