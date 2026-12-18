"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Search, Volume2, Sparkles } from "lucide-react";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

interface DictionaryResult {
  source: string;
  detectedInputType: "hindi" | "hinglish" | "english";
  originalQuery: string;
  correctedQuery?: string;
  entry: {
    word: string;
    phonetic: string;
    audioUrl?: string;
    usSpelling?: string;
    ukSpelling?: string;
    usPhonetic?: string;
    ukPhonetic?: string;
    usPronounceHi?: string;
    ukPronounceHi?: string;
    usAudioUrl?: string;
    ukAudioUrl?: string;
    allPartsOfSpeech: string[];
    hindiMeaning: string;
    hindiTranslit?: string;
    wordForms?: string[];
    translations?: {
      partOfSpeech: string;
      entries: {
        hindi: string;
        englishWords: string[];
      }[];
    }[];
    synonyms?: string[];
    antonyms?: string[];
    howToUseEn: string;
    howToUseHi: string;
    meanings: {
      partOfSpeech: string;
      definitions: {
        definition: string;
        hindiDefinition?: string;
        example: string;
      }[];
    }[];
  };
}

const SAMPLE_SEARCHES = [
  "face to face",
  "koshish",
  "ईमानदार",
  "hesitate",
  "compliment",
  "bharosa",
];

export function FreeDictionaryBox() {
  const { bilingual } = useApp();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [browsePrefix, setBrowsePrefix] = useState("a");
  const [browseWords, setBrowseWords] = useState<string[]>([]);
  const [browseLoading, setBrowseLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<DictionaryResult | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  // Sync A-Z browse list automatically whenever user types an English letter or word in main search
  useEffect(() => {
    const clean = query.trim().toLowerCase();
    if (/^[a-z]+$/.test(clean) && clean.length >= 1) {
      const firstLetter = clean[0];
      setBrowsePrefix((prev) => (prev[0] === firstLetter ? prev : firstLetter));
    }
  }, [query]);

  // Auto-scroll right to the matching word (or top of letter section) inside A-Z Directory
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    const clean = query.trim().toLowerCase();
    if (/^[a-z]+$/.test(clean) && clean.length >= 2) {
      const targetEl = container.querySelector(
        `[data-word^="${clean}"]`
      ) as HTMLElement | null;
      if (targetEl) {
        targetEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
        return;
      }
    }
    container.scrollTop = 0;
  }, [browseWords, query]);

  useEffect(() => {
    const clean = query.trim();
    if (!clean || clean.length > 24 || /[\u0900-\u097F]/.test(clean)) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(() => {
      fetch(`/api/dictionary?suggest=${encodeURIComponent(clean)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.words)) {
            setSuggestions(data.words as string[]);
          }
        })
        .catch(() => {});
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const prefix = browsePrefix.trim().toLowerCase() || "a";
    setBrowseLoading(true);
    const timer = setTimeout(() => {
      fetch(`/api/dictionary?browse=${encodeURIComponent(prefix)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.words)) {
            setBrowseWords(data.words as string[]);
          }
        })
        .catch(() => {})
        .finally(() => setBrowseLoading(false));
    }, 180);
    return () => clearTimeout(timer);
  }, [browsePrefix]);

  const runSearch = async (targetQuery?: string) => {
    const q = (targetQuery ?? query).trim();
    if (!q || loading) return;
    if (targetQuery) setQuery(targetQuery);
    setShowSuggestions(false);
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/dictionary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, bilingual }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not look up that word.");
      } else {
        setResult(data as DictionaryResult);
      }
    } catch {
      setError("Network issue while fetching word details.");
    } finally {
      setLoading(false);
    }
  };

  const playWordAudio = (
    word: string,
    audioUrl?: string,
    accent: "en-US" | "en-GB" = "en-US"
  ) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play().catch(() => speakEnglish(word, 0.88, accent));
      return;
    }
    speakEnglish(word, 0.88, accent);
  };

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-6 space-y-4 border border-[#07553B]/25 dark:border-[#CED46A]/35 w-full max-w-full min-w-0 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0">
        <div className="space-y-0.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
              Free Open-Source Dictionary
            </span>
            <span className="text-[11px] font-semibold text-[#3E564D] dark:text-[#9EB5AB]">
              English • हिंदी • Hinglish Search
            </span>
          </div>
          <h2 className="font-heading text-lg sm:text-xl font-bold flex items-start gap-2">
            <BookOpen className="w-5 h-5 text-[#07553B] dark:text-[#CED46A] shrink-0 mt-0.5" />
            <span>Search Any Word in English, Hindi or Hinglish</span>
          </h2>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap max-w-full min-w-0">
          <span className="text-[11px] font-semibold text-[#3E564D] dark:text-[#9EB5AB] shrink-0">
            Try:
          </span>
          {SAMPLE_SEARCHES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => void runSearch(s)}
              className="px-2.5 py-1 rounded-full nested-box text-[11px] font-bold hover:border-[#07553B] whitespace-nowrap shrink-0"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start min-w-0 w-full">
        <div className="lg:col-span-8 min-w-0 w-full space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runSearch();
            }}
            className="flex flex-col sm:flex-row gap-2 min-w-0"
          >
            <div className="flex-1 min-w-0 w-full">
              <div className="relative w-full min-w-0">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#3E564D] dark:text-[#9EB5AB]" />
                <input
                  type="text"
                  value={query}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  placeholder={
                    bilingual
                      ? "Search Hinglish ('koshish'), हिंदी ('ईमानदार'), or English..."
                      : "Search any word in English, Hindi, or Hinglish..."
                  }
                  className="w-full min-w-0 pl-10 pr-4 py-2.5 rounded-xl nested-box text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
                />
              </div>
              {showSuggestions && suggestions.length > 0 && query.trim() && (
                <div className="mt-1.5 flex flex-wrap gap-1.5 p-2.5 rounded-xl sub-box border border-[#07553B]/25 dark:border-[#CED46A]/35">
                  <span className="text-[10px] font-bold uppercase text-[#3E564D] dark:text-[#9EB5AB] self-center mr-1">
                    Suggestions:
                  </span>
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void runSearch(s)}
                      className="px-2.5 py-1 rounded-full nested-box text-xs font-semibold hover:border-[#07553B] dark:hover:border-[#CED46A]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              {loading ? "Searching..." : "Search Dictionary"}
            </button>
          </form>

          {error && (
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          {!result && !loading && !error && (
            <div className="nested-box rounded-2xl p-4 sm:p-5 space-y-2.5 text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              <p className="font-bold text-[#07553B] dark:text-[#CED46A] text-sm">
                Instant Bilingual Word Lookup (English • हिंदी • Hinglish)
              </p>
              <p>
                {bilingual
                  ? "कोई भी English, हिंदी या Hinglish शब्द टाइप करें या दाएँ (A–Z) लिस्ट से चुनें — आपको US/UK उच्चारण, हिंदी अर्थ, Synonyms/Antonyms और बोलने का उदाहरण तुरंत मिलेगा।"
                  : "Type any English, Hindi, or Hinglish word above—or tap any word from the A–Z list—to see US/UK pronunciation, Hindi meaning, synonyms, and spoken examples."}
              </p>
            </div>
          )}

          {result && result.correctedQuery && (
            <div className="px-3.5 py-2 rounded-xl bg-[#CED46A]/30 dark:bg-[#CED46A]/15 border border-[#07553B]/25 text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
              ✨ Auto-corrected spelling: &ldquo;{result.originalQuery}&rdquo; → &ldquo;{result.correctedQuery}&rdquo;
            </div>
          )}

      {result && (
        <div className="nested-box rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#B7C7BC]/60 dark:border-[#1D4D3A] pb-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#07553B] dark:text-[#CED46A] capitalize">
                  {result.entry.word}
                </h3>
                <span className="font-mono text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  {result.entry.phonetic}
                </span>
                {result.detectedInputType !== "english" && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold sub-box uppercase">
                    From {result.detectedInputType}: &ldquo;{result.originalQuery}&rdquo;
                  </span>
                )}
              </div>

              {/* Word Forms (root, roots, rooting...) */}
              {result.entry.wordForms && result.entry.wordForms.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {result.entry.wordForms.map((wf) => (
                    <button
                      key={wf}
                      type="button"
                      onClick={() => void runSearch(wf)}
                      className="px-2.5 py-0.5 rounded-full sub-box text-[11px] font-semibold hover:border-[#07553B] dark:hover:border-[#CED46A]"
                    >
                      {wf}
                    </button>
                  ))}
                </div>
              )}

              {/* Parts of Speech Badges */}
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="text-[11px] font-bold text-[#3E564D] dark:text-[#9EB5AB]">
                  Parts of Speech:
                </span>
                {result.entry.allPartsOfSpeech.map((pos) => (
                  <span
                    key={pos}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#07553B] text-[#CED46A] dark:bg-[#CED46A] dark:text-[#04140E]"
                  >
                    {pos}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  playWordAudio(result.entry.word, result.entry.audioUrl)
                }
                className="px-3.5 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Volume2 className="w-3.5 h-3.5" /> Pronounce
              </button>
              <span className="text-[10px] font-semibold text-[#3E564D] dark:text-[#9EB5AB] hidden sm:inline">
                {result.source}
              </span>
            </div>
          </div>

          {bilingual && result.entry.hindiMeaning && (
            <div className="sub-box rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-hindi font-semibold text-[#07553B] dark:text-[#CED46A]">
                हिंदी अर्थ: {result.entry.hindiMeaning}
                {result.entry.hindiTranslit && (
                  <span className="ml-2 text-xs font-mono font-normal text-[#3E564D] dark:text-[#9EB5AB]">
                    ({result.entry.hindiTranslit})
                  </span>
                )}
              </div>
            </div>
          )}

          {/* American vs British Spelling & Pronunciation Comparison */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="sub-box rounded-xl p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase text-[#07553B] dark:text-[#CED46A]">
                  🇺🇸 American English (US)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    playWordAudio(
                      result.entry.usSpelling || result.entry.word,
                      result.entry.usAudioUrl,
                      "en-US"
                    )
                  }
                  className="px-2.5 py-1 rounded-lg nested-box text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <Volume2 className="w-3 h-3" /> Hear US
                </button>
              </div>
              <p className="text-xs">
                <strong>Spelling (लिखने का तरीका):</strong>{" "}
                <span className="font-mono font-bold text-[#07553B] dark:text-[#CED46A]">
                  {result.entry.usSpelling || result.entry.word}
                </span>
              </p>
              <p className="text-xs font-mono text-[#3E564D] dark:text-[#9EB5AB]">
                Pronunciation: {result.entry.usPhonetic || result.entry.phonetic}
                {bilingual && result.entry.usPronounceHi
                  ? ` (${result.entry.usPronounceHi})`
                  : ""}
              </p>
            </div>

            <div className="sub-box rounded-xl p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase text-[#07553B] dark:text-[#CED46A]">
                  🇬🇧 British English (UK)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    playWordAudio(
                      result.entry.ukSpelling || result.entry.word,
                      result.entry.ukAudioUrl,
                      "en-GB"
                    )
                  }
                  className="px-2.5 py-1 rounded-lg nested-box text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <Volume2 className="w-3 h-3" /> Hear UK
                </button>
              </div>
              <p className="text-xs">
                <strong>Spelling (लिखने का तरीका):</strong>{" "}
                <span className="font-mono font-bold text-[#07553B] dark:text-[#CED46A]">
                  {result.entry.ukSpelling || result.entry.word}
                </span>
              </p>
              <p className="text-xs font-mono text-[#3E564D] dark:text-[#9EB5AB]">
                Pronunciation: {result.entry.ukPhonetic || result.entry.phonetic}
                {bilingual && result.entry.ukPronounceHi
                  ? ` (${result.entry.ukPronounceHi})`
                  : ""}
              </p>
            </div>
          </div>

          {/* Structured Google-Style Word Translations List (Grouped by Part of Speech) */}
          {result.entry.translations && result.entry.translations.length > 0 && (
            <div className="sub-box rounded-xl p-4 space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
                Translations of &ldquo;{result.entry.word}&rdquo;
              </p>
              <div className="space-y-3">
                {result.entry.translations.map((group) => (
                  <div key={group.partOfSpeech} className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase text-[#3E564D] dark:text-[#9EB5AB]">
                      {group.partOfSpeech}
                    </p>
                    <div className="divide-y divide-[#B7C7BC]/40 dark:divide-[#1D4D3A]/60 rounded-xl border border-[#B7C7BC]/50 dark:border-[#1D4D3A] overflow-hidden">
                      {group.entries.map((item, idx) => (
                        <div
                          key={`${item.hindi}-${idx}`}
                          className={`px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
                            idx === 0 ? "border-l-4 border-l-[#07553B] dark:border-l-[#CED46A]" : ""
                          }`}
                        >
                          <span className="font-hindi font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                            {item.hindi}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {item.englishWords.map((ew) => (
                              <button
                                key={ew}
                                type="button"
                                onClick={() => void runSearch(ew)}
                                className="text-xs text-[#3E564D] dark:text-[#DCE6E1] hover:underline"
                              >
                                {ew}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Meanings grouped by Part of Speech */}
          <div className="grid md:grid-cols-2 gap-3">
            {result.entry.meanings.map((m, idx) => (
              <div key={idx} className="sub-box rounded-xl p-3.5 space-y-2">
                <span className="inline-block px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#CED46A]/45 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
                  {m.partOfSpeech}
                </span>
                {m.definitions.map((d, dIdx) => (
                  <div key={dIdx} className="space-y-1 text-xs">
                    <p className="font-medium">• {d.definition}</p>
                    {bilingual && d.hindiDefinition && (
                      <p className="font-hindi text-[#07553B] dark:text-[#CED46A] pl-2.5">
                        → {d.hindiDefinition}
                      </p>
                    )}
                    {d.example && (
                      <div className="flex items-center justify-between gap-2 pl-2 border-l-2 border-[#07553B]/40 dark:border-[#CED46A]/50">
                        <p className="italic text-[#3E564D] dark:text-[#9EB5AB]">
                          &ldquo;{d.example}&rdquo;
                        </p>
                        <button
                          type="button"
                          onClick={() => speakEnglish(d.example, 0.9)}
                          className="p-1 rounded-md nested-box shrink-0"
                          title="Hear example"
                        >
                          <Volume2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Google-Style Synonyms & Antonyms */}
          {((result.entry.synonyms && result.entry.synonyms.length > 0) ||
            (result.entry.antonyms && result.entry.antonyms.length > 0)) && (
            <div className="grid sm:grid-cols-2 gap-3">
              {result.entry.synonyms && result.entry.synonyms.length > 0 && (
                <div className="sub-box rounded-xl p-3.5 space-y-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
                    Synonyms {bilingual ? "(समानार्थी शब्द)" : ""}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.entry.synonyms.map((syn) => (
                      <button
                        key={syn}
                        type="button"
                        onClick={() => void runSearch(syn)}
                        className="px-2.5 py-1 rounded-full nested-box text-xs font-semibold hover:border-[#07553B] dark:hover:border-[#CED46A]"
                      >
                        {syn}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {result.entry.antonyms && result.entry.antonyms.length > 0 && (
                <div className="sub-box rounded-xl p-3.5 space-y-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                    Antonyms {bilingual ? "(विलोम शब्द)" : ""}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.entry.antonyms.map((ant) => (
                      <button
                        key={ant}
                        type="button"
                        onClick={() => void runSearch(ant)}
                        className="px-2.5 py-1 rounded-full nested-box text-xs font-semibold hover:border-rose-500"
                      >
                        {ant}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Dedicated "How to Use This Word" Section Underneath */}
          <div className="bg-[#CED46A]/25 dark:bg-[#CED46A]/10 border border-[#07553B]/30 dark:border-[#CED46A]/40 rounded-xl p-4 space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
              🛠️ How to Use &ldquo;{result.entry.word}&rdquo; in Speaking:
            </p>
            <p className="text-xs sm:text-sm font-medium">
              {result.entry.howToUseEn}
            </p>
            {bilingual && (
              <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A] font-semibold">
                कैसे इस्तेमाल करें: {result.entry.howToUseHi}
              </p>
            )}
          </div>
        </div>
      )}
        </div>

        {/* Right 4 Cols: Scrollable A-Z Word List Explorer */}
        <div className="lg:col-span-4 min-w-0 w-full nested-box rounded-2xl p-4 space-y-3 overflow-hidden">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
              📚 Browse A–Z Word List
            </p>
            <span className="text-[11px] font-semibold text-[#3E564D] dark:text-[#9EB5AB] shrink-0">
              {browseWords.length} words
            </span>
          </div>

          <input
            type="text"
            value={browsePrefix}
            onChange={(e) => setBrowsePrefix(e.target.value)}
            placeholder="Type letter A-Z (e.g. a, ab, c)..."
            className="w-full min-w-0 px-3 py-2 rounded-xl sub-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B]"
          />

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1 max-w-full min-w-0">
            {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => setBrowsePrefix(letter.toLowerCase())}
                className={`shrink-0 w-7 h-7 rounded-lg text-[11px] font-bold transition-colors ${
                  browsePrefix.toLowerCase().startsWith(letter.toLowerCase())
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "sub-box text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div ref={listRef} className="max-h-[320px] overflow-y-auto space-y-1 pr-1">
            {browseLoading ? (
              <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB] py-4 text-center">
                Loading world English words starting with &ldquo;{browsePrefix.toUpperCase()}&rdquo;...
              </p>
            ) : browseWords.length === 0 ? (
              <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB] py-4 text-center">
                No words found for &ldquo;{browsePrefix}&rdquo;.
              </p>
            ) : (
              browseWords.map((w) => {
                const qLower = query.trim().toLowerCase();
                const isExactMatch = qLower.length >= 2 && w === qLower;
                const isPrefixMatch = qLower.length >= 2 && w.startsWith(qLower);
                return (
                  <button
                    key={w}
                    data-word={w}
                    type="button"
                    onClick={() => void runSearch(w)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                      isExactMatch
                        ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                        : isPrefixMatch
                        ? "sub-box border-2 border-[#07553B] dark:border-[#CED46A]"
                        : "sub-box hover:border-[#07553B] dark:hover:border-[#CED46A]"
                    }`}
                  >
                    <span className="capitalize">{w}</span>
                    <span className="text-[10px] opacity-80">
                      View →
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
