"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Shuffle,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowLeft,
  Volume2,
  Sparkles,
  Award,
  Share2,
  Copy,
  MessageCircle,
  Check,
  Mic,
  MicOff,
  Clock,
  Crown,
  Flame,
} from "lucide-react";
import {
  FUN_GAMES,
  FUN_TEST_POOL,
  getDailyJamChallenge,
  pickFunChallenges,
} from "@/data/fun-tests";
import { getLocalDateKey } from "@/data/vocabulary";
import {
  FunGameType,
  FunTestChallenge,
  FunTestEvaluatedItem,
  GameScoreEntry,
  LearningLevel,
} from "@/types/learning";
import { LevelBadge } from "@/components/LevelBadge";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

interface GradedResult {
  id: string;
  gameType: FunGameType;
  gameTitle: string;
  level: LearningLevel;
  playerName: string;
  totalMarks: number;
  maxMarks: number;
  percentage: number;
  grade?: string;
  overallFeedback: string;
  results: FunTestEvaluatedItem[];
  provider: string;
  createdAt?: string;
}

const LEVELS: LearningLevel[] = ["beginner", "intermediate", "advanced"];

interface LeaderboardRow {
  id: string;
  name: string;
  city: string;
  xp: number;
  streak: number;
  level: LearningLevel;
  isYou?: boolean;
}

const SAMPLE_LEARNERS: LeaderboardRow[] = [
  { id: "lb-1", name: "Ananya Sharma", city: "Jaipur", xp: 680, streak: 14, level: "advanced" },
  { id: "lb-2", name: "Rohan Verma", city: "Lucknow", xp: 520, streak: 11, level: "intermediate" },
  { id: "lb-3", name: "Priya Nair", city: "Kochi", xp: 410, streak: 9, level: "intermediate" },
  { id: "lb-4", name: "Arjun Patel", city: "Ahmedabad", xp: 295, streak: 6, level: "beginner" },
  { id: "lb-5", name: "Sneha Gupta", city: "Patna", xp: 185, streak: 4, level: "beginner" },
];

type SpeechRecognitionConstructor = new () => {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((ev: { results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

function buildShareText(graded: GradedResult, shareUrl: string): string {
  const lines = [
    `🎯 *BolEnglish AI — ${graded.gameTitle}*`,
    `👤 Player: ${graded.playerName} | Level: ${graded.level.toUpperCase()}`,
    `🏆 Marks: *${graded.totalMarks} / ${graded.maxMarks}* (${graded.percentage}%)${
      graded.grade ? ` | Grade: *${graded.grade}*` : ""
    }`,
    "",
    ...graded.results.map(
      (r, i) =>
        `Q${i + 1}. ${r.prompt}\n` +
        `${r.isCorrect ? "✅" : "❌"} My Answer: ${r.userAnswer} (${r.marksAwarded}/${r.maxMarks})\n` +
        `✔ Right Answer: ${r.correctAnswer}`
    ),
    "",
    `🔗 View Full Scorecard: ${shareUrl}`,
  ];
  return lines.join("\n");
}

function FunTestsContent() {
  const searchParams = useSearchParams();
  const { bilingual, student, saveGameResult } = useApp();

  const [selectedLevel, setSelectedLevel] = useState<LearningLevel>(
    student.assignedLevel || "beginner"
  );
  const [gameGroup, setGameGroup] = useState<"all" | "classic" | "mastery">("all");
  const [activeGame, setActiveGame] = useState<FunGameType | null>(null);
  const [challenges, setChallenges] = useState<FunTestChallenge[]>([]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedChips, setSelectedChips] = useState<number[]>([]);
  const [evaluating, setEvaluating] = useState(false);
  const [graded, setGraded] = useState<GradedResult | null>(null);
  const [copiedMode, setCopiedMode] = useState<"link" | "qa" | null>(null);
  const [loadingShared, setLoadingShared] = useState(false);

  // Daily 60-Sec JAM state
  const [jamSeconds, setJamSeconds] = useState(60);
  const [jamRunning, setJamRunning] = useState(false);
  const [jamListening, setJamListening] = useState(false);
  const jamRecognitionRef = useRef<InstanceType<SpeechRecognitionConstructor> | null>(null);

  const stopJamControls = useCallback(() => {
    setJamRunning(false);
    setJamListening(false);
    try {
      jamRecognitionRef.current?.stop();
    } catch {
      // ignore stop errors
    }
    jamRecognitionRef.current = null;
  }, []);

  useEffect(() => {
    if (!jamRunning) return;
    const timer = window.setInterval(() => {
      setJamSeconds((prev) => {
        if (prev <= 1) {
          stopJamControls();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [jamRunning, stopJamControls]);

  useEffect(() => () => stopJamControls(), [stopJamControls]);

  const startGame = useCallback(
    (gameType: FunGameType, levelOverride: LearningLevel, randomDaily = false) => {
      stopJamControls();
      setJamSeconds(60);
      const picked =
        gameType === "daily-jam" && !randomDaily
          ? [getDailyJamChallenge(levelOverride, getLocalDateKey())]
          : pickFunChallenges(gameType, levelOverride, gameType === "daily-jam" ? 1 : 5);
      setActiveGame(gameType);
      setSelectedLevel(levelOverride);
      setChallenges(picked);
      setStep(0);
      setAnswers({});
      setSelectedChips([]);
      setGraded(null);
    },
    [stopJamControls]
  );

  // Support ?result=<id> (shared scorecard or Dashboard history view) & ?game=<type>&level=<lvl>
  useEffect(() => {
    const resultId = searchParams.get("result");
    const gameParam = searchParams.get("game") as FunGameType | null;
    const levelParam = searchParams.get("level") as LearningLevel | null;

    if (resultId) {
      const localMatch = (student.gameHistory || []).find(
        (h) => h.id === resultId
      );
      if (localMatch) {
        setActiveGame(localMatch.gameType);
        setSelectedLevel(localMatch.level);
        setGraded({ ...localMatch, provider: "saved-history" });
        return;
      }

      setLoadingShared(true);
      fetch(`/api/test-results?id=${encodeURIComponent(resultId)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.result) {
            const entry = data.result as GameScoreEntry;
            setActiveGame(entry.gameType);
            setSelectedLevel(entry.level);
            setGraded({ ...entry, provider: "shared-result" });
          }
        })
        .catch(() => {})
        .finally(() => setLoadingShared(false));
      return;
    }

    if (gameParam && FUN_GAMES.some((g) => g.type === gameParam)) {
      const lvl = LEVELS.includes(levelParam as LearningLevel)
        ? (levelParam as LearningLevel)
        : student.assignedLevel || "beginner";
      startGame(gameParam, lvl);
    }
  }, [searchParams, student.gameHistory, student.assignedLevel, startGame]);

  useEffect(() => {
    if (!activeGame && !searchParams.get("game") && !searchParams.get("result")) {
      setSelectedLevel(student.assignedLevel || "beginner");
    }
  }, [student.assignedLevel, activeGame, searchParams]);

  const handleLevelSelect = (lvl: LearningLevel) => {
    setSelectedLevel(lvl);
    if (activeGame && !graded) {
      startGame(activeGame, lvl);
    }
  };

  const current = challenges[step];
  const gameMeta = FUN_GAMES.find((g) => g.type === activeGame);

  const handleChipToggle = (chipIdx: number) => {
    const chipsList = current?.scrambleChips;
    if (!chipsList) return;
    const next = selectedChips.includes(chipIdx)
      ? selectedChips.filter((i) => i !== chipIdx)
      : [...selectedChips, chipIdx];
    setSelectedChips(next);
    const built = next.map((i) => chipsList[i].word).join(" ");
    setAnswers((prev) => ({ ...prev, [current.id]: built }));
  };

  const toggleJamMic = (challengeId: string) => {
    if (jamListening) {
      stopJamControls();
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      alert(
        "Voice mic works best in Chrome / Edge. You can still start the 60s timer and type your response below!"
      );
      setJamRunning(true);
      return;
    }

    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.continuous = true;
    rec.onresult = (ev) => {
      let chunk = "";
      for (let i = 0; i < ev.results.length; i += 1) {
        if (ev.results[i].isFinal) {
          chunk += `${ev.results[i][0].transcript} `;
        }
      }
      const trimmed = chunk.trim();
      if (trimmed) {
        setAnswers((prev) => ({
          ...prev,
          [challengeId]: prev[challengeId]
            ? `${prev[challengeId].trim()} ${trimmed}`
            : trimmed,
        }));
      }
    };
    rec.onerror = () => stopJamControls();
    rec.onend = () => setJamListening(false);
    jamRecognitionRef.current = rec;
    rec.start();
    setJamListening(true);
    setJamRunning(true);
  };

  const submitRound = async () => {
    if (!activeGame) return;
    stopJamControls();
    setEvaluating(true);
    try {
      const payload = {
        gameType: activeGame,
        items: challenges.map((c) => ({
          id: c.id,
          prompt: !bilingual && c.englishPrompt ? c.englishPrompt : c.prompt,
          userAnswer: answers[c.id] || "",
          expectedAnswer: c.expectedAnswer,
          explanation: c.explanation,
        })),
      };

      const res = await fetch("/api/evaluate-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      const resultId = `res-${Date.now().toString(36)}-${Math.random()
        .toString(36)
        .slice(2, 6)}`;

      const entry: GameScoreEntry = {
        id: resultId,
        gameType: activeGame,
        gameTitle:
          !bilingual && gameMeta?.enTitle
            ? gameMeta.enTitle
            : gameMeta?.title ?? activeGame,
        level: selectedLevel,
        totalMarks: data.totalMarks,
        maxMarks: data.maxMarks,
        percentage: data.percentage,
        grade: data.grade || `${data.percentage}%`,
        overallFeedback: data.overallFeedback,
        results: data.results,
        createdAt: new Date().toISOString(),
        playerName: student.name,
      };

      // Save to user's Game Score History & server shared store
      saveGameResult(entry);
      void fetch("/api/test-results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      }).catch(() => {});

      setGraded({ ...entry, provider: data.provider || "ai" });
    } finally {
      setEvaluating(false);
    }
  };

  const goNext = () => {
    if (step + 1 < challenges.length) {
      setStep((s) => s + 1);
      setSelectedChips([]);
    } else {
      void submitRound();
    }
  };

  const getShareUrl = () => {
    if (typeof window === "undefined" || !graded) return "";
    return `${window.location.origin}/fun-tests?result=${graded.id}`;
  };

  const copyShareLink = async () => {
    const url = getShareUrl();
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopiedMode("link");
    setTimeout(() => setCopiedMode(null), 2500);
  };

  const copyFullQA = async () => {
    if (!graded) return;
    await navigator.clipboard.writeText(buildShareText(graded, getShareUrl()));
    setCopiedMode("qa");
    setTimeout(() => setCopiedMode(null), 2500);
  };

  const shareOnWhatsApp = () => {
    if (!graded) return;
    const text = buildShareText(graded, getShareUrl());
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // Sentence Scramble live sentence sense (natural, never broken literal Hindi!)
  const builtEnglish =
    current?.scrambleChips && selectedChips.length > 0
      ? selectedChips.map((i) => current.scrambleChips![i].word).join(" ")
      : "";
  const isCompleteExact =
    Boolean(builtEnglish) &&
    builtEnglish.trim().toLowerCase() ===
      current?.expectedAnswer.trim().toLowerCase();
  const startsNaturally =
    Boolean(builtEnglish) &&
    current?.expectedAnswer
      .toLowerCase()
      .startsWith(builtEnglish.trim().toLowerCase());
  const allPlaced =
    Boolean(current?.scrambleChips) &&
    selectedChips.length === current?.scrambleChips?.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/45 border border-[#07553B]/25 dark:bg-[#CED46A]/15 dark:border-[#CED46A]/40 text-[#07553B] dark:text-[#CED46A] mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Tests &amp; Games (AI Marks &amp; Grade)
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            Fun Practice Games &amp; Self-Tests
          </h1>
          <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "Apna level chunein aur kisi bhi test box par click karein — marks aur Q&A scorecard doston ke saath share bhi kar sakte hain!"
              : "Choose your level and tap any test card — earn AI marks, grades, and share your full Q&A scorecard with friends."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <div className="surface-card inline-flex p-1.5 rounded-xl gap-1">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                onClick={() => handleLevelSelect(lvl)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${
                  selectedLevel === lvl
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {activeGame && (
            <button
              onClick={() => {
                setActiveGame(null);
                setGraded(null);
              }}
              className="surface-card inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Test Boxes
            </button>
          )}
        </div>
      </div>

      {loadingShared && (
        <div className="surface-card rounded-2xl p-8 text-center text-sm font-semibold">
          Loading shared scorecard...
        </div>
      )}

      {/* HUB: Clickable Test Boxes & Weekly Leaderboard */}
      {!activeGame && !loadingShared && (
        <div className="space-y-6">
          <div className="surface-card inline-flex flex-wrap p-1.5 rounded-xl gap-1">
            {[
              { id: "all", label: `All Games (${FUN_GAMES.length})` },
              { id: "classic", label: "Speaking, Writing & Mic (10)" },
              { id: "mastery", label: "Grammar, Voice, Idioms & Grid (7)" },
            ].map((grp) => (
              <button
                key={grp.id}
                type="button"
                onClick={() => setGameGroup(grp.id as typeof gameGroup)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  gameGroup === grp.id
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                {grp.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FUN_GAMES.filter((g) => {
              const isMastery = [
                "position-grid",
                "grammar-blitz",
                "confusing-words",
                "one-word",
                "voice-causative",
                "sentence-correction",
                "idioms-match",
              ].includes(g.type);
              if (gameGroup === "mastery") return isMastery;
              if (gameGroup === "classic") return !isMastery;
              return true;
            }).map((game) => {
              const exactCount = FUN_TEST_POOL.filter(
                (c) => c.gameType === game.type && c.level === selectedLevel
              ).length;
              const totalCount = FUN_TEST_POOL.filter(
                (c) => c.gameType === game.type
              ).length;
              const count = Math.min(5, Math.max(exactCount, totalCount));
              return (
                <button
                  key={game.type}
                  onClick={() => startGame(game.type, selectedLevel)}
                  className="surface-card text-left rounded-2xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-3xl">{game.icon}</span>
                      <div className="flex items-center gap-1.5 flex-wrap justify-end">
                        <LevelBadge level={selectedLevel} />
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A]/45 text-[#07553B] border border-[#07553B]/20 dark:bg-[#CED46A]/20 dark:text-[#CED46A] dark:border-[#CED46A]/35">
                          {game.badge}
                        </span>
                      </div>
                    </div>
                    <div>
                      <h2 className="font-heading text-lg font-bold">
                        {bilingual ? game.title : game.enTitle || game.title}
                      </h2>
                      {bilingual && (
                        <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                          {game.hindiSubtitle}
                        </p>
                      )}
                    </div>
                    <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB] leading-relaxed">
                      {bilingual
                        ? game.description
                        : game.enDescription || game.description}
                    </p>
                  </div>
                  <div className="w-full py-2.5 rounded-xl text-center bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold capitalize">
                    {game.type === "daily-jam"
                      ? `Start Today's ${selectedLevel} 60s JAM →`
                      : `Start ${selectedLevel} Test (${count} Qs) →`}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Weekly Top Learners Leaderboard */}
          {(() => {
            const combined: LeaderboardRow[] = [
              ...SAMPLE_LEARNERS,
              {
                id: "you",
                name: student.name || "Learner",
                city: "Your Profile",
                xp: student.xpPoints || 0,
                streak: student.streakDays || 1,
                level: student.assignedLevel || "beginner",
                isYou: true,
              },
            ].sort((a, b) => b.xp - a.xp);
            const yourRank = combined.findIndex((r) => r.isYou) + 1;

            return (
              <div className="surface-card rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-heading text-lg font-bold inline-flex items-center gap-2">
                      <Crown className="w-5 h-5 text-[#07553B] dark:text-[#CED46A]" />
                      Weekly Top Learners Leaderboard
                    </h2>
                    {bilingual && (
                      <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                        (अधिक Lessons और Fun Tests खेलकर अपनी Rank #1 पर लाएं)
                      </p>
                    )}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/45 text-[#07553B] border border-[#07553B]/25 dark:bg-[#CED46A]/20 dark:text-[#CED46A] dark:border-[#CED46A]/35">
                    Your Rank: #{yourRank} • {student.xpPoints || 0} XP
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {combined.map((row, idx) => (
                    <div
                      key={row.id}
                      className={`p-3.5 rounded-xl flex items-center justify-between gap-3 ${
                        row.isYou
                          ? "sub-box border-2 border-[#07553B] dark:border-[#CED46A]"
                          : "nested-box"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-full bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate">
                            {row.name} {row.isYou && "(You)"}
                          </p>
                          <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB] truncate capitalize">
                            {row.level} • {row.city}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs font-extrabold text-[#07553B] dark:text-[#CED46A]">
                          {row.xp} XP
                        </p>
                        <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB] inline-flex items-center gap-0.5">
                          <Flame className="w-3 h-3 text-amber-500" /> {row.streak}d
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ACTIVE GAME SCREEN */}
      {activeGame && !graded && current && (
        <div className="max-w-2xl mx-auto surface-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">{gameMeta?.icon}</span>
              <h2 className="font-heading font-bold text-lg">
                {bilingual
                  ? gameMeta?.title
                  : gameMeta?.enTitle || gameMeta?.title}
              </h2>
            </div>
            <LevelBadge level={current.level} />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-[#3E564D] dark:text-[#9EB5AB]">
              <span>
                Question {step + 1} of {challenges.length}
              </span>
              <span>
                {Math.round(((step + 1) / challenges.length) * 100)}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#E3EAE5] dark:bg-[#04140E] rounded-full overflow-hidden border border-[#B7C7BC] dark:border-[#1D4D3A]">
              <div
                className="h-full bg-gradient-to-r from-[#07553B] to-[#CED46A] transition-all duration-300"
                style={{
                  width: `${Math.round(((step + 1) / challenges.length) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-heading font-bold text-base sm:text-lg">
              {bilingual
                ? current.prompt
                : current.englishPrompt || current.prompt}
            </p>
            {bilingual && (
              <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                {current.hindiHint}
              </p>
            )}
          </div>

          {/* Listen & Write Audio Bar */}
          {current.gameType === "listen-type" && current.audioText && (
            <div className="nested-box rounded-xl p-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => speakEnglish(current.audioText!, 0.75)}
                className="px-4 py-2 rounded-xl bg-[#CED46A]/45 border border-[#07553B]/25 dark:bg-[#0E2F23] dark:border-[#CED46A]/35 text-[#07553B] dark:text-[#CED46A] text-xs font-bold"
              >
                🐢 Play Slow (0.75x)
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(current.audioText!, 1.0)}
                className="px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Volume2 className="w-4 h-4" /> Play Normal (1.0x)
              </button>
            </div>
          )}

          {/* Type 1: Sentence Scramble Chips WITH Hindi meanings & Natural Hindi Sentence Sense */}
          {current.gameType === "sentence-scramble" && current.scrambleChips && (
            <div className="space-y-4">
              <div className="nested-box min-h-[96px] p-4 rounded-xl space-y-3">
                {selectedChips.length === 0 ? (
                  <span className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                    {bilingual
                      ? "Niche diye gaye words par tap karke sahi sentence banayein — har word ke niche uska Hindi arth diya hai..."
                      : "Tap the words below in the right order to form a natural English sentence..."}
                  </span>
                ) : (
                  <>
                    <div className="flex flex-wrap gap-2 items-center">
                      {selectedChips.map((chipIdx, pos) => {
                        const chip = current.scrambleChips![chipIdx];
                        return (
                          <button
                            key={`${chipIdx}-${pos}`}
                            type="button"
                            onClick={() => handleChipToggle(chipIdx)}
                            className="px-3 py-1.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-left"
                          >
                            <span className="block text-xs font-bold leading-tight">
                              {chip.word}
                            </span>
                            {bilingual && (
                              <span className="block text-[10px] opacity-85 font-hindi">
                                ({chip.hindi})
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Natural Sentence Sense & Bracketed Hindi Meaning */}
                    <div className="sub-box p-3.5 rounded-xl space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-bold text-[#0B221A] dark:text-[#F2F7F4]">
                          Your Sentence: &ldquo;{builtEnglish}&rdquo;
                        </p>
                        <span
                          className={`text-[11px] font-bold shrink-0 ${
                            isCompleteExact
                              ? "text-[#07553B] dark:text-[#CED46A]"
                              : startsNaturally
                              ? "text-[#07553B] dark:text-[#CED46A]"
                              : "text-amber-700 dark:text-amber-300"
                          }`}
                        >
                          {isCompleteExact
                            ? "✓ Complete Natural Sentence!"
                            : startsNaturally
                            ? "✓ Natural order so far!"
                            : allPlaced
                            ? "⚠ Word order needs adjustment"
                            : "⚠ Check word order"}
                        </span>
                      </div>
                      {bilingual && (
                        <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                          {isCompleteExact
                            ? `(सही और स्वाभाविक अर्थ: ${current.hindiHint.replace(
                                /^\(|\)$/g,
                                ""
                              )})`
                            : startsNaturally
                            ? `(सही दिशा — पूरा होने पर अर्थ बनेगा: ${current.hindiHint.replace(
                                /^\(|\)$/g,
                                ""
                              )})`
                            : `(क्रम सही करें — लक्ष्य अर्थ: ${current.hindiHint.replace(
                                /^\(|\)$/g,
                                ""
                              )})`}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {current.scrambleChips.map((chip, idx) => {
                  const used = selectedChips.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={used}
                      onClick={() => handleChipToggle(idx)}
                      className={`px-3.5 py-2 rounded-xl border text-center transition-all ${
                        used
                          ? "opacity-35 nested-box"
                          : "sub-box hover:border-[#07553B] dark:hover:border-[#CED46A]"
                      }`}
                    >
                      <span className="block text-xs font-bold">
                        {chip.word}
                      </span>
                      {bilingual && (
                        <span className="block text-[10px] font-hindi text-[#3E564D] dark:text-[#9EB5AB] mt-0.5">
                          ({chip.hindi})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Type 2: Multiple Choice / Spot Error */}
          {current.options && (
            <div className="space-y-2.5">
              {current.options.map((opt) => {
                const picked = answers[current.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [current.id]: opt }))
                    }
                    className={`w-full text-left p-4 rounded-xl text-sm font-medium transition-all ${
                      picked
                        ? "sub-box border-2 border-[#07553B] dark:border-[#CED46A]"
                        : "nested-box hover:border-[#07553B] dark:hover:border-[#CED46A]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {/* Daily 60-Sec Speaking Challenge Controls */}
          {current.gameType === "daily-jam" && (
            <div className="nested-box rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-[#07553B] dark:text-[#CED46A]" />
                <div>
                  <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB] font-semibold">
                    60-Sec Countdown
                  </p>
                  <p className="font-heading font-extrabold text-xl text-[#07553B] dark:text-[#CED46A]">
                    00:{String(jamSeconds).padStart(2, "0")}s
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleJamMic(current.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 ${
                    jamListening
                      ? "bg-[#E11D48] text-white"
                      : "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  }`}
                >
                  {jamListening ? (
                    <>
                      <MicOff className="w-4 h-4" /> Stop Mic
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" /> Start Speaking + Timer
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopJamControls();
                    setJamSeconds(60);
                  }}
                  className="sub-box px-3 py-2 rounded-xl text-xs font-bold"
                >
                  Reset 60s
                </button>
              </div>
            </div>
          )}

          {/* Type 3: Free Text Input */}
          {!current.scrambleChips && !current.options && (
            <textarea
              rows={current.gameType === "daily-jam" ? 4 : 3}
              value={answers[current.id] || ""}
              onChange={(e) =>
                setAnswers((prev) => ({
                  ...prev,
                  [current.id]: e.target.value,
                }))
              }
              placeholder={
                current.gameType === "daily-jam"
                  ? "Tap 'Start Speaking + Timer' to speak via mic (your words appear here live), or type your 4-5 sentence speech..."
                  : "Write your English answer here..."
              }
              className="nested-box w-full p-4 rounded-xl text-sm focus:outline-none focus:border-[#07553B] dark:focus:border-[#CED46A] dark:[color-scheme:dark]"
            />
          )}

          <div className="flex flex-nowrap items-center justify-between gap-2 sm:gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                startGame(activeGame, selectedLevel, activeGame === "daily-jam")
              }
              className="nested-box px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-3.5 h-3.5 shrink-0" />{" "}
              {activeGame === "daily-jam" ? "Random Topic" : "New Questions"}
            </button>

            <button
              type="button"
              disabled={evaluating}
              onClick={goNext}
              className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs sm:text-sm font-bold disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {evaluating ? (
                "AI Checking..."
              ) : step + 1 < challenges.length ? (
                "Next Question →"
              ) : (
                <>
                  <span className="sm:hidden">Submit &amp; Grade →</span>
                  <span className="hidden sm:inline">
                    Submit &amp; Get AI Marks + Grade →
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* GRADED SCOREBOARD WITH SHAREABLE Q&A REPORT */}
      {activeGame && graded && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="surface-card-featured rounded-2xl p-6 sm:p-8 text-center space-y-4">
            <p className="text-xs font-bold text-[#3E564D] dark:text-[#9EB5AB]">
              {graded.playerName} • {graded.gameTitle} ({graded.level.toUpperCase()})
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CED46A] text-[#07553B] text-xs font-extrabold">
                <Trophy className="w-4 h-4" /> Marks: {graded.totalMarks} /{" "}
                {graded.maxMarks} ({graded.percentage}%)
              </span>
              {graded.grade && (
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#07553B] dark:bg-[#0E2F23] text-[#CED46A] border border-[#CED46A]/40 text-xs font-extrabold">
                  <Award className="w-4 h-4" /> Grade: {graded.grade}
                </span>
              )}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold">
              {graded.percentage >= 80
                ? "Outstanding Performance!"
                : graded.percentage >= 50
                ? "Good Progress!"
                : "Nice Effort — Keep Practicing!"}
            </h2>
            <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              {graded.overallFeedback}
            </p>

            {/* Share Results (With Full Q&A) */}
            <div className="pt-2 flex flex-wrap justify-center gap-2.5">
              <button
                onClick={shareOnWhatsApp}
                className="px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" /> Share on WhatsApp (With Q&amp;A)
              </button>
              <button
                onClick={copyShareLink}
                className="nested-box px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                {copiedMode === "link" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#07553B] dark:text-[#CED46A]" /> Link Copied!
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" /> Copy Result Link
                  </>
                )}
              </button>
              <button
                onClick={copyFullQA}
                className="nested-box px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                {copiedMode === "qa" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#07553B] dark:text-[#CED46A]" /> Q&amp;A Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Full Q&amp;A
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2 border-t border-[#B7C7BC]/50 dark:border-[#1D4D3A]/60">
              <button
                onClick={() =>
                  startGame(activeGame, graded.level, activeGame === "daily-jam")
                }
                className="px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-sm font-bold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> Play Again (New Questions)
              </button>
              <button
                onClick={() => {
                  setActiveGame(null);
                  setGraded(null);
                }}
                className="nested-box px-4 py-2.5 rounded-xl text-sm font-bold"
              >
                Try Another Test Box
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {graded.results.map((r, idx) => (
              <div key={r.id} className="surface-card rounded-2xl p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold inline-flex items-center gap-1.5">
                    {r.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-[#07553B] dark:text-[#CED46A]" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#E11D48] dark:text-[#FB7185]" />
                    )}
                    Question {idx + 1}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#CED46A]/45 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
                    Marks: {r.marksAwarded} / {r.maxMarks}
                  </span>
                </div>

                <p className="text-sm font-semibold">{r.prompt}</p>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="nested-box p-3 rounded-xl">
                    <p className="font-bold text-[#3E564D] dark:text-[#9EB5AB]">
                      Your Answer:
                    </p>
                    <p className="mt-0.5 font-medium">{r.userAnswer}</p>
                  </div>
                  <div className="bg-[#CED46A]/25 dark:bg-[#CED46A]/10 border border-[#07553B]/25 dark:border-[#CED46A]/35 p-3 rounded-xl">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
                        Correct Natural English:
                      </p>
                      <button
                        onClick={() => speakEnglish(r.correctAnswer, 0.95)}
                        className="inline-flex items-center gap-1 font-bold text-[#07553B] dark:text-[#CED46A]"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Hear
                      </button>
                    </div>
                    <p className="mt-0.5 font-medium">{r.correctAnswer}</p>
                  </div>
                </div>
                <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  <strong>Feedback:</strong> {r.mistakeExplanation}
                </p>
                {bilingual && (
                  <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                    💡 {r.hindiTip}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function FunTestsPage() {
  return (
    <Suspense
      fallback={
        <div className="surface-card rounded-2xl p-8 text-center text-sm">
          Loading Fun Tests...
        </div>
      }
    >
      <FunTestsContent />
    </Suspense>
  );
}
