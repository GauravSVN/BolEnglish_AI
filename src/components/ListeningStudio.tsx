"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Headphones,
  Play,
  Search,
  Sparkles,
  Square,
  Video,
  Volume2,
} from "lucide-react";
import {
  LISTENING_CATEGORIES,
  LISTENING_TRACKS,
  ListeningCategory,
  ListeningTrack,
} from "@/data/listening";
import { LearningLevel } from "@/types/learning";
import { LevelBadge } from "@/components/LevelBadge";
import { pickVoiceForLang, speakEnglish, stopSpeaking } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

function extractYouTubeId(url: string): string | null {
  const clean = url.trim();
  if (!clean) return null;
  const match = clean.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

const CUSTOM_TRACKS_KEY = "bolenglish_custom_listening_tracks";
const BOOKMARKS_KEY = "bolenglish_listening_bookmarks";

export function ListeningStudio() {
  const { bilingual, recordPracticeSession } = useApp();
  const [category, setCategory] = useState<"all" | ListeningCategory>("all");
  const [levelFilter, setLevelFilter] = useState<"all" | LearningLevel>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [customTracks, setCustomTracks] = useState<ListeningTrack[]>([]);
  const [aiTopicInput, setAiTopicInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [bookmarks, setBookmarks] = useState<Record<string, number>>({});
  const [activeId, setActiveId] = useState(LISTENING_TRACKS[0].id);

  // Audio playback state
  const [rate, setRate] = useState<number>(1.0);
  const [accent, setAccent] = useState<"en-US" | "en-GB" | "en-IN">("en-US");
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [hideTranscript, setHideTranscript] = useState(false);

  // Video URL state
  const [customVideoUrl, setCustomVideoUrl] = useState("");
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [audioNotice, setAudioNotice] = useState("");
  const playCancelledRef = useRef(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const savedTracks = localStorage.getItem(CUSTOM_TRACKS_KEY);
      if (savedTracks) setCustomTracks(JSON.parse(savedTracks));
      const savedBm = localStorage.getItem(BOOKMARKS_KEY);
      if (savedBm) setBookmarks(JSON.parse(savedBm));
    } catch {
      // ignore storage issues
    }
  }, []);

  const allTracks = useMemo(
    () => [...customTracks, ...LISTENING_TRACKS],
    [customTracks]
  );

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTracks.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (levelFilter !== "all" && t.level !== levelFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.hindiTitle.toLowerCase().includes(q) ||
        t.summaryEn.toLowerCase().includes(q)
      );
    });
  }, [allTracks, category, levelFilter, searchQuery]);

  const activeTrack =
    filteredTracks.find((t) => t.id === activeId) ||
    filteredTracks[0] ||
    allTracks[0];

  useEffect(() => {
    setAccent(activeTrack.accent);
  }, [activeTrack.id, activeTrack.accent]);

  useEffect(() => {
    return () => {
      playCancelledRef.current = true;
      stopSpeaking();
    };
  }, []);

  const stopAllAudio = () => {
    playCancelledRef.current = true;
    if (stepTimerRef.current) {
      clearTimeout(stepTimerRef.current);
      stepTimerRef.current = null;
    }
    utteranceRef.current = null;
    setIsPlayingAll(false);
    setActiveLineIdx(null);
    stopSpeaking();
  };

  const selectTrack = (id: string) => {
    stopAllAudio();
    setAudioNotice("");
    setActiveId(id);
    setQuizAnswers({});
  };

  const toggleBookmark = (lineIdx: number) => {
    setBookmarks((prev) => {
      const next = { ...prev };
      if (next[activeTrack.id] === lineIdx) {
        delete next[activeTrack.id];
      } else {
        next[activeTrack.id] = lineIdx;
      }
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleGenerateAiTopic = async (topicOverride?: string) => {
    const topic = (topicOverride ?? aiTopicInput).trim();
    if (!topic || aiLoading) return;
    setAiLoading(true);
    setAudioNotice("");
    try {
      const res = await fetch("/api/listening-topic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          level: levelFilter === "all" ? "intermediate" : levelFilter,
        }),
      });
      const data = await res.json();
      if (res.ok && data.track) {
        const newTrack = data.track as ListeningTrack;
        setCustomTracks((prev) => {
          const updated = [newTrack, ...prev].slice(0, 15);
          try {
            localStorage.setItem(CUSTOM_TRACKS_KEY, JSON.stringify(updated));
          } catch {
            // ignore
          }
          return updated;
        });
        setCategory("all");
        setSearchQuery("");
        setAiTopicInput("");
        selectTrack(newTrack.id);
      }
    } catch {
      setAudioNotice("Could not generate topic right now. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  const playFullTrack = (
    startIdx = 0,
    overrideRate = rate,
    overrideAccent = accent
  ) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setAudioNotice("Your browser does not support built-in speech audio. Use the YouTube video player below.");
      return;
    }
    setAudioNotice("");
    playCancelledRef.current = true;
    if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const speakStep = (idx: number) => {
      if (playCancelledRef.current || idx >= activeTrack.lines.length) {
        setIsPlayingAll(false);
        setActiveLineIdx(null);
        utteranceRef.current = null;
        if (!playCancelledRef.current) {
          recordPracticeSession("listening", activeTrack.level, activeTrack.title, 90);
        }
        return;
      }

      setActiveLineIdx(idx);
      const u = new SpeechSynthesisUtterance(activeTrack.lines[idx].en);
      u.lang = overrideAccent;
      u.rate = overrideRate;
      const voice = pickVoiceForLang(overrideAccent);
      if (voice) u.voice = voice;
      utteranceRef.current = u;

      u.onend = () => {
        if (!playCancelledRef.current && utteranceRef.current === u) {
          stepTimerRef.current = setTimeout(() => speakStep(idx + 1), 80);
        }
      };
      u.onerror = () => {
        if (!playCancelledRef.current && utteranceRef.current === u) {
          setIsPlayingAll(false);
          setActiveLineIdx(null);
          utteranceRef.current = null;
        }
      };
      window.speechSynthesis.speak(u);
    };

    stepTimerRef.current = setTimeout(() => {
      playCancelledRef.current = false;
      setIsPlayingAll(true);
      speakStep(startIdx);
    }, 60);
  };

  const handleLoadVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeId(customVideoUrl);
    setActiveVideoId(id);
  };

  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    activeTrack.videoTopicQuery
  )}`;

  return (
    <div className="space-y-6 min-w-0 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/55 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
            <Headphones className="w-3.5 h-3.5" />
            Audio, Speech &amp; Video Listening Lab
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            Topic-Wise English Listening Practice
          </h1>
          <p className="text-xs sm:text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "Daily Routine, Speeches, Real Conversations aur Stories sunne ka abhyas karein — 0.75x/1.0x speed, US/UK/IN accent aur online video ke saath."
              : "Train your ear on daily routines, speeches, real conversations, and stories with adjustable speed, accents, and online video practice."}
          </p>
        </div>
      </div>

      {/* AI Custom Topic Search & Generator (Horror, Novels, Spiritual, Anything) */}
      <div className="surface-card-featured rounded-2xl p-4 space-y-2.5 min-w-0 w-full overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            AI Custom Topic Generator (Search Horror, Novels, Spiritual, or Any Topic)
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
            {["Horror Story", "Classic Novel", "Bhagavad Gita Wisdom", "Space & Science"].map((ex) => (
              <button
                key={ex}
                type="button"
                disabled={aiLoading}
                onClick={() => void handleGenerateAiTopic(ex)}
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
            void handleGenerateAiTopic();
          }}
          className="flex flex-col sm:flex-row gap-2 min-w-0"
        >
          <input
            type="text"
            value={aiTopicInput}
            onChange={(e) => setAiTopicInput(e.target.value)}
            placeholder="Type any topic you want to listen to (e.g. Horror story, Sherlock novel, Swami Vivekananda)..."
            className="flex-1 min-w-0 px-3.5 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
          />
          <button
            type="submit"
            disabled={aiLoading || !aiTopicInput.trim()}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {aiLoading ? "Creating Long Track..." : "Generate AI Audio & Links"}
          </button>
        </form>
      </div>

      {/* Category Pills + Search + Level Filter */}
      <div className="surface-card rounded-2xl p-3.5 sm:p-4 space-y-3 min-w-0 w-full overflow-hidden">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap min-w-0">
          {LISTENING_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                category === cat.id
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              {cat.icon} {bilingual ? `${cat.label}` : cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#3E564D] dark:text-[#9EB5AB]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search listening topic (e.g. Morning, Speech, Cafe)..."
              className="w-full min-w-0 pl-9 pr-3 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar shrink-0">
            {(["all", "beginner", "intermediate", "advanced"] as const).map(
              (lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold capitalize whitespace-nowrap shrink-0 ${
                    levelFilter === lvl
                      ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                      : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                  }`}
                >
                  {lvl}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: Track Selector + Active Player */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
        {/* Left: Topic Tracks List */}
        <div className="lg:col-span-4 space-y-2.5 min-w-0 w-full">
          <p className="text-xs font-bold uppercase tracking-wide text-[#3E564D] dark:text-[#9EB5AB]">
            Available Tracks ({filteredTracks.length})
          </p>
          <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-x-visible no-scrollbar pb-1 lg:pb-0 min-w-0">
            {filteredTracks.map((track) => {
              const isSelected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => selectTrack(track.id)}
                  className={`text-left rounded-2xl p-3.5 transition-all shrink-0 w-[260px] sm:w-[280px] lg:w-full space-y-1.5 ${
                    isSelected ? "surface-card-featured" : "surface-card"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <LevelBadge level={track.level} />
                    <span className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]">
                      {track.durationLabel}
                    </span>
                  </div>
                  <p className="font-heading font-bold text-sm leading-snug">
                    {track.title}
                  </p>
                  {bilingual && (
                    <p className="text-[11px] font-hindi text-[#3E564D] dark:text-[#9EB5AB] line-clamp-1">
                      {track.hindiTitle}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Audio + Video Player + Quiz */}
        <div className="lg:col-span-8 space-y-5 min-w-0 w-full">
          {/* Active Audio Speech Player */}
          <div className="surface-card rounded-2xl p-4 sm:p-6 space-y-4 min-w-0 w-full overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#B7C7BC]/60 dark:border-[#1D4D3A] pb-3">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <LevelBadge level={activeTrack.level} />
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold nested-box">
                    {activeTrack.speaker}
                  </span>
                </div>
                <h2 className="font-heading text-lg sm:text-xl font-bold">
                  {activeTrack.title}
                </h2>
                {bilingual && (
                  <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A] font-semibold">
                    {activeTrack.hindiTitle}
                  </p>
                )}
                <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  {bilingual ? activeTrack.summaryHi : activeTrack.summaryEn}
                </p>
              </div>
            </div>

            {/* Playback Controls Bar */}
            <div className="flex flex-wrap items-center gap-2">
              {!isPlayingAll ? (
                <button
                  type="button"
                  onClick={() => playFullTrack(0)}
                  className="px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                >
                  <Play className="w-3.5 h-3.5" /> Play Full Speech
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopAllAudio}
                  className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                >
                  <Square className="w-3.5 h-3.5" /> Stop Audio
                </button>
              )}

              <div className="nested-box inline-flex p-1 rounded-xl gap-1">
                {[0.75, 1.0, 1.15].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRate(r);
                      if (isPlayingAll) {
                        playFullTrack(activeLineIdx ?? 0, r, accent);
                      }
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      rate === r
                        ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                        : "text-[#3E564D] dark:text-[#9EB5AB]"
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>

              <div className="nested-box inline-flex p-1 rounded-xl gap-1">
                {(
                  [
                    ["en-US", "US"],
                    ["en-GB", "UK"],
                    ["en-IN", "IN"],
                  ] as const
                ).map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setAccent(code);
                      if (isPlayingAll) {
                        playFullTrack(activeLineIdx ?? 0, rate, code);
                      }
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      accent === code
                        ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                        : "text-[#3E564D] dark:text-[#9EB5AB]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setHideTranscript((h) => !h)}
                className="px-3 py-2 rounded-xl nested-box text-xs font-bold inline-flex items-center gap-1.5"
              >
                {hideTranscript ? (
                  <>
                    <Eye className="w-3.5 h-3.5" /> Show Transcript
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" /> Blind Listening
                  </>
                )}
              </button>
            </div>
            {audioNotice && (
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                {audioNotice}
              </p>
            )}

            {bookmarks[activeTrack.id] !== undefined && (
              <div className="nested-box rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 border border-[#07553B]/30 dark:border-[#CED46A]/40">
                <span className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 fill-current" />
                  Bookmarked at Line #{bookmarks[activeTrack.id] + 1}
                </span>
                <button
                  type="button"
                  onClick={() => playFullTrack(bookmarks[activeTrack.id])}
                  className="px-3 py-1 rounded-lg bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1"
                >
                  <Play className="w-3 h-3" /> Play From Bookmark
                </button>
              </div>
            )}

            {/* Transcript / Line-by-Line Audio */}
            {hideTranscript ? (
              <div className="nested-box rounded-2xl p-6 text-center space-y-2">
                <p className="text-sm font-bold text-[#07553B] dark:text-[#CED46A]">
                  🎧 Ear-Training Mode Active (Transcript Hidden)
                </p>
                <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  {bilingual
                    ? "Pehle bina padhe dhyaan se sunein aur samjhein — phir neeche Quiz solve karein ya 'Show Transcript' dabakar milaan karein."
                    : "Listen carefully without reading first, then test yourself with the quiz below or tap 'Show Transcript' to verify."}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {activeTrack.lines.map((line, idx) => {
                  const isCurrent = activeLineIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl p-3.5 flex items-start justify-between gap-3 transition-colors ${
                        isCurrent
                          ? "bg-[#CED46A]/35 dark:bg-[#CED46A]/15 border-2 border-[#07553B] dark:border-[#CED46A]"
                          : "sub-box"
                      }`}
                    >
                      <div className="space-y-1 min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-semibold">
                          {line.en}
                        </p>
                        {bilingual && (
                          <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                            {line.hi}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleBookmark(idx)}
                          className={`p-2 rounded-lg border transition-colors ${
                            bookmarks[activeTrack.id] === idx
                              ? "bg-[#CED46A] text-[#07553B] border-[#07553B]/40"
                              : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                          }`}
                          title="Bookmark where I stopped"
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${
                              bookmarks[activeTrack.id] === idx ? "fill-current" : ""
                            }`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            stopAllAudio();
                            speakEnglish(line.en, rate, accent);
                          }}
                          className="p-2 rounded-lg nested-box shrink-0"
                          title="Listen to this line"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#07553B] dark:text-[#CED46A]" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Online Video & Speech Practice Section */}
          <div className="surface-card rounded-2xl p-4 sm:p-6 space-y-4 min-w-0 w-full overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading font-bold text-base inline-flex items-center gap-2">
                <Video className="w-4 h-4 text-[#07553B] dark:text-[#CED46A]" />
                Online Video &amp; Speech Listening Practice
              </h3>
              <a
                href={youtubeSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
              >
                Watch Topic Videos on YouTube
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {activeTrack.relatedLinks && activeTrack.relatedLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-[#3E564D] dark:text-[#9EB5AB]">
                  Related YouTube &amp; Story Links:
                </span>
                {activeTrack.relatedLinks.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full nested-box text-[11px] font-bold inline-flex items-center gap-1 hover:border-[#07553B] dark:hover:border-[#CED46A]"
                  >
                    {lnk.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}

            <form
              onSubmit={handleLoadVideo}
              className="flex flex-col sm:flex-row gap-2 min-w-0"
            >
              <input
                type="url"
                value={customVideoUrl}
                onChange={(e) => setCustomVideoUrl(e.target.value)}
                placeholder="Paste any YouTube video link to practice listening here..."
                className="flex-1 min-w-0 px-3 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-4 py-2 rounded-xl nested-box text-xs font-bold text-[#07553B] dark:text-[#CED46A] shrink-0"
              >
                Load Video Player
              </button>
            </form>

            {activeVideoId && (
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-[#B7C7BC] dark:border-[#1D4D3A]">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideoId}`}
                  title="Online English Listening Video"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          {/* Comprehension Quiz */}
          <div className="surface-card rounded-2xl p-4 sm:p-6 space-y-4 min-w-0 w-full">
            <h3 className="font-heading font-bold text-base inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#07553B] dark:text-[#CED46A]" />
              Listening Check Quiz
            </h3>
            <div className="space-y-3">
              {activeTrack.quiz.map((q, qIdx) => {
                const picked = quizAnswers[q.id];
                const isAnswered = picked !== undefined;
                const isCorrect = picked === q.correctIndex;
                return (
                  <div key={q.id} className="nested-box rounded-xl p-4 space-y-2.5">
                    <p className="text-xs sm:text-sm font-bold">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-1.5">
                      {q.options.map((opt, oIdx) => {
                        let cls = "sub-box";
                        if (isAnswered && oIdx === q.correctIndex) {
                          cls =
                            "bg-[#CED46A]/45 border-2 border-[#07553B] dark:bg-[#CED46A]/20 dark:border-[#CED46A]";
                        } else if (isAnswered && picked === oIdx && !isCorrect) {
                          cls =
                            "bg-rose-50 border-2 border-rose-500 dark:bg-rose-500/15";
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A] font-semibold">
                        💡 {q.explanationHi}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
