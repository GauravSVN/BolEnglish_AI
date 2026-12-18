"use client";

import { useState } from "react";
import { BookMarked, Search, Sparkles, Volume2 } from "lucide-react";
import {
  CONFUSING_WORD_PAIRS,
  DICTIONARY_ENTRIES,
  IDIOMS_PROVERBS,
  ONE_WORD_SUBSTITUTIONS,
  PHRASAL_PREP_BANK,
} from "@/data/pdf-dictionary-idioms";
import { MistakeFixerList } from "@/components/MistakeFixerList";
import { DictionaryEntry, MistakeFixItem } from "@/types/learning";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

type StudioTab =
  | "mistakes"
  | "dictionary"
  | "idioms"
  | "phrasal"
  | "confusing";

export function VocabDictionaryStudio({
  mistakeItems,
}: {
  mistakeItems: MistakeFixItem[];
}) {
  const { bilingual } = useApp();
  const [tab, setTab] = useState<StudioTab>("mistakes");
  const [dictQuery, setDictQuery] = useState("");
  const [aiWord, setAiWord] = useState<DictionaryEntry | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const filteredDict = DICTIONARY_ENTRIES.filter((entry) => {
    const q = dictQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.word.toLowerCase().includes(q) ||
      entry.enMeaning.toLowerCase().includes(q) ||
      entry.hindiMeaning.toLowerCase().includes(q)
    );
  });

  const handleAiLookup = async () => {
    const q = dictQuery.trim();
    if (!q) return;
    setAiLoading(true);
    try {
      const res = await fetch("/api/dictionary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: q,
          bilingual,
        }),
      });
      const data = await res.json();
      if (res.ok && data.entry) {
        const firstDef = data.entry.meanings?.[0]?.definitions?.[0];
        setAiWord({
          word: data.entry.word,
          pos: (data.entry.allPartsOfSpeech || []).join(" / ") || "Vocabulary",
          phonetic: data.entry.phonetic || "",
          enMeaning: firstDef?.definition || data.entry.howToUseEn || "",
          hindiMeaning: data.entry.hindiMeaning || "",
          example: firstDef?.example || "",
        });
      }
    } catch {
      // handled gracefully
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-4 min-w-0 w-full max-w-full">
      {/* Compact Horizontal-Scrollable Mode Tabs on Mobile */}
      <div className="surface-card rounded-2xl p-1.5 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1 max-w-full min-w-0">
        {(
          [
            ["mistakes", "Mistake Fixer"],
            ["dictionary", "A-Z Dictionary"],
            ["idioms", "Idioms & Proverbs"],
            ["phrasal", "Phrasal Verbs"],
            ["confusing", "Confusing & 1-Word"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
              tab === id
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "mistakes" && <MistakeFixerList items={mistakeItems} />}

      {tab === "dictionary" && (
        <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4 min-w-0 w-full overflow-hidden">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="font-heading font-bold text-lg inline-flex items-center gap-1.5">
              <BookMarked className="w-4 h-4 text-[#07553B] dark:text-[#CED46A]" />
              A–Z Spoken Dictionary
            </h2>
            <span className="text-[11px] font-bold text-[#3E564D] dark:text-[#9EB5AB]">
              Transitive / Intransitive + AI Lookup
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1 min-w-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#3E564D] dark:text-[#9EB5AB]" />
              <input
                type="text"
                value={dictQuery}
                onChange={(e) => {
                  setDictQuery(e.target.value);
                  setAiWord(null);
                }}
                placeholder="Search any English word (e.g., lay, rise, mitigate)..."
                className="w-full pl-9 pr-3 py-2 rounded-xl nested-box text-xs focus:outline-none"
              />
            </div>
            <button
              type="button"
              disabled={aiLoading || !dictQuery.trim()}
              onClick={handleAiLookup}
              className="w-full sm:w-auto px-3 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1 disabled:opacity-50 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {aiLoading ? "..." : "AI Lookup"}
            </button>
          </div>

          {aiWord && (
            <div className="nested-box rounded-xl p-3.5 space-y-1.5 border border-[#07553B]/35">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                  ✨ {aiWord.word} <span className="text-[11px] opacity-75">{aiWord.phonetic}</span>
                </span>
                <button
                  type="button"
                  onClick={() => speakEnglish(aiWord.word, 0.85)}
                  className="p-1 rounded-lg sub-box"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]">{aiWord.pos}</p>
              <p className="text-xs">{aiWord.enMeaning}</p>
              {bilingual && (
                <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                  {aiWord.hindiMeaning}
                </p>
              )}
              <p className="text-xs italic opacity-90">&ldquo;{aiWord.example}&rdquo;</p>
            </div>
          )}

          <div className="space-y-2.5 max-h-[370px] overflow-y-auto pr-1">
            {filteredDict.map((item) => (
              <div key={item.word} className="sub-box rounded-xl p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-heading font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                      {item.word}
                    </span>
                    <span className="text-[11px] font-mono opacity-75">{item.phonetic}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold nested-box">
                      {item.pos}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.example, 0.9)}
                    className="p-1.5 rounded-lg nested-box"
                    title="Hear example"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs">{item.enMeaning}</p>
                {bilingual && (
                  <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A] font-semibold">
                    {item.hindiMeaning}
                  </p>
                )}
                {item.transitiveNote && (
                  <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">
                    Grammar Note: {item.transitiveNote}
                  </p>
                )}
                <p className="text-[11px] italic opacity-85">&ldquo;{item.example}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "idioms" && (
        <div className="surface-card rounded-2xl p-5 space-y-3">
          <h2 className="font-heading font-bold text-lg">
            Idioms &amp; Proverbs ({IDIOMS_PROVERBS.length})
          </h2>
          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {IDIOMS_PROVERBS.map((item) => (
              <div key={item.id} className="sub-box rounded-xl p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#CED46A] text-[#07553B] uppercase">
                      {item.kind}
                    </span>
                    <span className="font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                      {item.phrase}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.example, 0.9)}
                    className="p-1.5 rounded-lg nested-box"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs">{item.enMeaning}</p>
                {bilingual && (
                  <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                    {item.hindiMeaning}
                  </p>
                )}
                <p className="text-[11px] italic opacity-85">&ldquo;{item.example}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "phrasal" && (
        <div className="surface-card rounded-2xl p-5 space-y-3">
          <h2 className="font-heading font-bold text-lg">
            Phrasal Verbs &amp; Prepositional Phrases
          </h2>
          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {PHRASAL_PREP_BANK.map((item) => (
              <div key={item.id} className="sub-box rounded-xl p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold nested-box uppercase">
                      {item.kind}
                    </span>
                    <span className="font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                      {item.phrase}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.example, 0.9)}
                    className="p-1.5 rounded-lg nested-box"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs">{item.enMeaning}</p>
                {bilingual && (
                  <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                    {item.hindiMeaning}
                  </p>
                )}
                <p className="text-[11px] italic opacity-85">&ldquo;{item.example}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "confusing" && (
        <div className="surface-card rounded-2xl p-5 space-y-4">
          <h2 className="font-heading font-bold text-lg">
            Confusing Pairs &amp; One-Word Substitutions
          </h2>
          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {CONFUSING_WORD_PAIRS.map((c) => (
              <div key={c.id} className="sub-box rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                    {c.wordA} vs {c.wordB}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(c.example, 0.9)}
                    className="p-1 rounded-lg nested-box"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p>
                  <strong>{c.wordA}:</strong> {c.meaningA}
                  {bilingual ? ` (${c.hindiA})` : ""} | <strong>{c.wordB}:</strong> {c.meaningB}
                  {bilingual ? ` (${c.hindiB})` : ""}
                </p>
                <p className="italic opacity-85">&ldquo;{c.example}&rdquo;</p>
              </div>
            ))}
            {ONE_WORD_SUBSTITUTIONS.map((o) => (
              <div key={o.id} className="nested-box rounded-xl p-3 flex items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-bold text-[#07553B] dark:text-[#CED46A]">{o.oneWord}</p>
                  <p>{o.phrase}</p>
                  {bilingual && <p className="font-hindi opacity-80">{o.hindi}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(o.oneWord, 0.85)}
                  className="p-1.5 rounded-lg sub-box shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
