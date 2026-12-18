"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid,
  HelpCircle,
  Search,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  BookOpen,
} from "lucide-react";
import {
  ALL_46_TOPICS,
  LSRW_PILLARS,
  MODALS_MATRIX,
  PDF_MODULES,
  PRONUNCIATION_SOUNDBOARD,
  TENSE_MATRIX,
  VERB_FORMS_BANK,
  WH_FAMILY_BANK,
  getTopicSkill,
} from "@/data/pdf-topics";
import { LearningLevel, PdfModuleId, PdfTopicQuiz, SpokenSkill } from "@/types/learning";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

const DONE_TOPICS_KEY = "bolenglish_mastered_46_topics";

function formatClockSpoken(hour12: number, minute: number): string {
  const nextHour = hour12 === 12 ? 1 : hour12 + 1;
  const hWords = [
    "",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
  ];
  if (minute === 0) return `It is ${hWords[hour12]} o'clock.`;
  if (minute === 15) return `It is quarter past ${hWords[hour12]}.`;
  if (minute === 30) return `It is half past ${hWords[hour12]}.`;
  if (minute === 45) return `It is quarter to ${hWords[nextHour]}.`;
  if (minute < 30) return `It is ${minute} minutes past ${hWords[hour12]}.`;
  return `It is ${60 - minute} minutes to ${hWords[nextHour]}.`;
}

export function MasteryTopicHub({
  lockedLevel,
  initialTopicId,
  initialSkill,
}: {
  lockedLevel?: LearningLevel;
  initialTopicId?: string;
  initialSkill?: SpokenSkill;
} = {}) {
  const { bilingual, recordPracticeSession } = useApp();
  const [levelFilter, setLevelFilter] = useState<"all" | LearningLevel>(
    lockedLevel || "all"
  );
  const [skillFilter, setSkillFilter] = useState<"all" | SpokenSkill>(
    initialSkill || "all"
  );
  const [selectedModule, setSelectedModule] = useState<"all" | PdfModuleId>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(Boolean(initialSkill));
  const defaultTopicForLevel = useMemo(
    () =>
      ALL_46_TOPICS.find(
        (t) =>
          (initialTopicId && t.id === initialTopicId && (!lockedLevel || t.level === lockedLevel)) ||
          (!initialTopicId && (!lockedLevel || t.level === lockedLevel))
      ) || ALL_46_TOPICS[0],
    [lockedLevel, initialTopicId]
  );
  const [activeTopicId, setActiveTopicId] = useState(defaultTopicForLevel.id);
  const [stageTab, setStageTab] = useState<"concept" | "drill" | "tools">("concept");
  const [toolTab, setToolTab] = useState<
    "clock" | "soundboard" | "grid" | "tenses" | "modals" | "wh" | "verbs"
  >("clock");

  // Built-in & AI examples / story explainer / quizzes state
  const [doneTopics, setDoneTopics] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [aiTip, setAiTip] = useState("");
  const [aiExamples, setAiExamples] = useState<{ en: string; hi: string }[]>([]);
  const [storyRound, setStoryRound] = useState(0);
  const [storyData, setStoryData] = useState<{
    storyTitle: string;
    storyText: string;
    breakdown: string;
    examples: { en: string; hi: string }[];
  } | null>(null);
  const [aiQuiz, setAiQuiz] = useState<PdfTopicQuiz[]>([]);
  const [aiQuizAnswers, setAiQuizAnswers] = useState<Record<number, number>>({});
  const [aiLoading, setAiLoading] = useState(false);

  // Clock Simulator & Position Grid state
  const [clockHour, setClockHour] = useState(8);
  const [clockMinute, setClockMinute] = useState(15);
  const [activeSeat, setActiveSeat] = useState("Rohan (Row 2 • Center)");
  const [whQuery, setWhQuery] = useState("");
  const [verbQuery, setVerbQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DONE_TOPICS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setDoneTopics(parsed);
      }
    } catch {
      // ignore storage failure
    }
  }, []);

  useEffect(() => {
    if (lockedLevel) {
      setLevelFilter(lockedLevel);
    }
    if (initialTopicId) {
      const target = ALL_46_TOPICS.find((t) => t.id === initialTopicId);
      if (target && (!lockedLevel || target.level === lockedLevel)) {
        setActiveTopicId(target.id);
      }
    } else if (lockedLevel) {
      const firstForLvl = ALL_46_TOPICS.find((t) => t.level === lockedLevel);
      if (firstForLvl) setActiveTopicId(firstForLvl.id);
    }
  }, [lockedLevel, initialTopicId]);

  useEffect(() => {
    if (initialSkill) {
      setSkillFilter(initialSkill);
    }
  }, [initialSkill]);

  const effectiveLevel = lockedLevel || levelFilter;

  const levelScopedTopics = useMemo(
    () =>
      ALL_46_TOPICS.filter(
        (t) => effectiveLevel === "all" || t.level === effectiveLevel
      ),
    [effectiveLevel]
  );

  const filteredTopics = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return levelScopedTopics.filter((t) => {
      if (skillFilter !== "all" && getTopicSkill(t) !== skillFilter) return false;
      if (selectedModule !== "all" && t.module !== selectedModule) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.hindiTitle.toLowerCase().includes(q) ||
        String(t.lessonNumber) === q ||
        t.coreRuleEn.toLowerCase().includes(q)
      );
    });
  }, [levelScopedTopics, skillFilter, selectedModule, searchTerm]);

  const activeTopic =
    filteredTopics.find((t) => t.id === activeTopicId) ||
    levelScopedTopics.find((t) => t.id === activeTopicId) ||
    filteredTopics[0] ||
    levelScopedTopics[0] ||
    ALL_46_TOPICS[0];

  const activeIndexInList = filteredTopics.findIndex((t) => t.id === activeTopic.id);

  const selectTopic = (id: string) => {
    setActiveTopicId(id);
    setSelectedOption(null);
    setAiTip("");
    setAiExamples([]);
    setStoryRound(0);
    setStoryData(null);
    setAiQuiz([]);
    setAiQuizAnswers({});
    const target = ALL_46_TOPICS.find((t) => t.id === id);
    if (target?.widgetType && target.widgetType !== "none") {
      const mapWidget: Record<string, typeof toolTab> = {
        clock: "clock",
        soundboard: "soundboard",
        "wh-finder": "wh",
        verbs: "verbs",
        "position-grid": "grid",
        "tense-matrix": "tenses",
        modals: "modals",
      };
      if (mapWidget[target.widgetType]) {
        setToolTab(mapWidget[target.widgetType]);
      }
    }
  };

  const toggleDoneTopic = (id: string) => {
    const exists = doneTopics.includes(id);
    const updated = exists
      ? doneTopics.filter((item) => item !== id)
      : [...doneTopics, id];
    setDoneTopics(updated);
    if (!exists) {
      recordPracticeSession(
        "46-Topic Mastery",
        activeTopic.level,
        `Completed Topic ${activeTopic.lessonNumber}: ${activeTopic.title}`,
        180
      );
    }
    try {
      localStorage.setItem(DONE_TOPICS_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const askAiMoreExamples = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/topic-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "explain",
          topicTitle: activeTopic.title,
          bilingual,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setAiTip(data.tip || "");
        if (Array.isArray(data.examples)) setAiExamples(data.examples);
      }
    } catch {
      // fallback already handled cleanly
    } finally {
      setAiLoading(false);
    }
  };

  const askAiStoryExample = async () => {
    const nextRound = storyRound + 1;
    setStoryRound(nextRound);
    setAiLoading(true);
    try {
      const res = await fetch("/api/topic-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "story-explain",
          topicTitle: activeTopic.title,
          level: activeTopic.level,
          round: nextRound,
          bilingual,
        }),
      });
      const data = await res.json();
      if (res.ok && data.storyText) {
        setStoryData(data);
      }
    } catch {
      // ignore gracefully
    } finally {
      setAiLoading(false);
    }
  };

  const generateAiQuiz = async () => {
    setAiLoading(true);
    setAiQuizAnswers({});
    try {
      const res = await fetch("/api/topic-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "quiz",
          topicTitle: activeTopic.title,
          bilingual,
        }),
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data.questions)) {
        setAiQuiz(data.questions);
      }
    } catch {
      // ignore
    } finally {
      setAiLoading(false);
    }
  };

  const filteredWh = WH_FAMILY_BANK.filter(
    (item) =>
      !whQuery.trim() ||
      item.wh.toLowerCase().includes(whQuery.toLowerCase()) ||
      item.enMeaning.toLowerCase().includes(whQuery.toLowerCase()) ||
      item.hiMeaning.toLowerCase().includes(whQuery.toLowerCase())
  );

  const filteredVerbs = VERB_FORMS_BANK.filter(
    (v) =>
      !verbQuery.trim() ||
      v.v1.toLowerCase().includes(verbQuery.toLowerCase()) ||
      v.v2.toLowerCase().includes(verbQuery.toLowerCase()) ||
      v.enMeaning.toLowerCase().includes(verbQuery.toLowerCase()) ||
      v.hiMeaning.toLowerCase().includes(verbQuery.toLowerCase())
  );

  const spokenClock = formatClockSpoken(clockHour, clockMinute);

  return (
    <div className="space-y-6">
      {/* Header + Progress Counter */}
      {!lockedLevel && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/55 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
              Interactive 46-Topic Curriculum
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold">
              Complete Spoken English Mastery Studio
            </h1>
            <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "बिना लंबे पन्ने स्क्रॉल किए सभी 46 टॉपिक्स (उच्चारण, समय, 12 Tenses, Modals, Passive, Causatives, WH-शब्द और AI क्विज़) एक ही इंटरैक्टिव जगह से सीखें!"
                : "Explore all 46 core topics with audio drills, interactive tools, and AI-powered extra quizzes — zero long textbook scrolling."}
            </p>
          </div>

          <div className="surface-card rounded-2xl px-4 py-3 flex items-center gap-4 shrink-0">
            <div>
              <p className="text-[11px] font-bold uppercase text-[#3E564D] dark:text-[#9EB5AB]">
                Topics Completed
              </p>
              <p className="font-heading text-xl font-extrabold text-[#07553B] dark:text-[#CED46A]">
                {doneTopics.length} / {ALL_46_TOPICS.length}
              </p>
            </div>
            <div className="w-24 h-2.5 rounded-full bg-[#DCE6E0] dark:bg-[#0D2E22] overflow-hidden">
              <div
                className="h-full bg-[#07553B] dark:bg-[#CED46A] transition-all"
                style={{ width: `${Math.round((doneTopics.length / 46) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Compact Topic Navigator + Optional Filters */}
      <div className="surface-card rounded-2xl p-3.5 sm:p-4 space-y-3 min-w-0 w-full overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 min-w-0">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#3E564D] dark:text-[#9EB5AB]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search topic # or keyword (e.g. Tense, 19, Modals)..."
              className="w-full min-w-0 pl-9 pr-3 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowFilters((s) => !s)}
              className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                showFilters || levelFilter !== "all" || skillFilter !== "all" || selectedModule !== "all"
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {((!lockedLevel && levelFilter !== "all" ? 1 : 0) +
                (skillFilter !== "all" ? 1 : 0) +
                (selectedModule !== "all" ? 1 : 0)) > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-[#CED46A] text-[#04140E] text-[10px]">
                  {(!lockedLevel && levelFilter !== "all" ? 1 : 0) +
                    (skillFilter !== "all" ? 1 : 0) +
                    (selectedModule !== "all" ? 1 : 0)}
                </span>
              )}
            </button>

            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                disabled={filteredTopics.length <= 1}
                onClick={() => {
                  if (filteredTopics.length === 0) return;
                  const prevIdx =
                    activeIndexInList > 0
                      ? activeIndexInList - 1
                      : filteredTopics.length - 1;
                  selectTopic(filteredTopics[prevIdx].id);
                }}
                className="p-2 rounded-xl nested-box text-xs font-bold disabled:opacity-40"
                title="Previous Topic"
                aria-label="Previous Topic"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={filteredTopics.length <= 1}
                onClick={() => {
                  if (filteredTopics.length === 0) return;
                  const nextIdx =
                    activeIndexInList >= 0 && activeIndexInList < filteredTopics.length - 1
                      ? activeIndexInList + 1
                      : 0;
                  selectTopic(filteredTopics[nextIdx].id);
                }}
                className="px-3 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40"
                title="Next Topic"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="pt-2 border-t border-[#B7C7BC]/60 dark:border-[#1D4D3A] space-y-2.5 min-w-0">
            {!lockedLevel && (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap">
                {(["all", "beginner", "intermediate", "advanced"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize whitespace-nowrap shrink-0 transition-colors ${
                      levelFilter === lvl
                        ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                        : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                    }`}
                  >
                    {lvl === "all"
                      ? `All Levels (${ALL_46_TOPICS.length})`
                      : `${lvl} (${ALL_46_TOPICS.filter((t) => t.level === lvl).length})`}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setSkillFilter("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  skillFilter === "all"
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                All Skills (LSRW)
              </button>
              {LSRW_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSkillFilter(pillar.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    skillFilter === pillar.id
                      ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                      : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                  }`}
                >
                  {pillar.icon} {pillar.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setSelectedModule("all")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  selectedModule === "all"
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                All Modules ({levelScopedTopics.length})
              </button>
              {PDF_MODULES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedModule(m.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    selectedModule === m.id
                      ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                      : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                  }`}
                >
                  {m.badge}
                </button>
              ))}
            </div>
          </div>
        )}

        {skillFilter !== "all" && (() => {
          const activePillar = LSRW_PILLARS.find((p) => p.id === skillFilter);
          if (!activePillar) return null;
          return (
            <div className="sub-box rounded-xl px-4 py-2.5 text-xs space-y-0.5">
              <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
                {activePillar.icon} {activePillar.label}: {activePillar.goldenRuleEn}
              </p>
              {bilingual && (
                <p className="font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                  {activePillar.goldenRuleHi}
                </p>
              )}
            </div>
          );
        })()}

        {/* Clickable Topic Jump Strip */}
        <div
          className={
            lockedLevel
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[210px] overflow-y-auto pr-1 min-w-0"
              : "flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 min-w-0 max-w-full"
          }
        >
          {filteredTopics.map((topic) => {
            const isSelected = topic.id === activeTopic.id;
            const isDone = doneTopics.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => selectTopic(topic.id)}
                className={`shrink-0 px-3 py-2 rounded-xl text-left transition-all flex items-center gap-1.5 text-xs font-bold ${
                  isSelected
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] shadow-sm"
                    : "nested-box hover:border-[#07553B]/50"
                }`}
              >
                <span className="opacity-80">#{topic.lessonNumber}</span>
                <span className="max-w-[160px] truncate">{topic.title}</span>
                {isDone && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#CED46A] dark:text-[#07553B] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Dynamic Zero-Scroll Card Workspace */}
      <div className="surface-card rounded-2xl p-4 sm:p-7 space-y-6 min-w-0 w-full overflow-hidden">
        {/* Active Topic Header & Stage Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#B7C7BC] dark:border-[#1D4D3A] pb-4 min-w-0">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
                Topic #{activeTopic.lessonNumber} of 46
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold nested-box capitalize">
                {activeTopic.level}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#07553B]/10 text-[#07553B] dark:bg-[#CED46A]/15 dark:text-[#CED46A] uppercase">
                {getTopicSkill(activeTopic)}
              </span>
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold">
              {activeTopic.title}
            </h2>
            {bilingual && (
              <p className="text-xs sm:text-sm font-hindi text-[#07553B] dark:text-[#CED46A] font-semibold">
                {activeTopic.hindiTitle}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <div className="nested-box inline-flex p-1 rounded-xl gap-1 max-w-full overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setStageTab("concept")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
                  stageTab === "concept"
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" /> Concept & AI
              </button>
              <button
                type="button"
                onClick={() => setStageTab("drill")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
                  stageTab === "drill"
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" /> Quick Quiz
              </button>
              <button
                type="button"
                onClick={() => setStageTab("tools")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 ${
                  stageTab === "tools"
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                <Grid className="w-3.5 h-3.5" /> Interactive Labs
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleDoneTopic(activeTopic.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 ${
                doneTopics.includes(activeTopic.id)
                  ? "bg-[#CED46A] text-[#07553B]"
                  : "nested-box text-[#07553B] dark:text-[#CED46A]"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {doneTopics.includes(activeTopic.id) ? "Practiced ✓" : "Mark Practiced"}
            </button>
          </div>
        </div>

        {/* TAB 1: CONCEPT + FORMULA + AUDIO EXAMPLES + AI COACH */}
        {stageTab === "concept" && (
          <div className="space-y-5">
            <div className="nested-box rounded-2xl p-4 space-y-2">
              <p className="text-sm font-medium leading-relaxed">
                {activeTopic.coreRuleEn}
              </p>
              {bilingual && (
                <p className="text-xs sm:text-sm font-hindi text-[#07553B] dark:text-[#CED46A] leading-relaxed">
                  💡 {activeTopic.coreRuleHi}
                </p>
              )}
              {activeTopic.formula && (
                <div className="pt-1">
                  <span className="inline-block px-3 py-1.5 rounded-lg bg-[#07553B] text-[#CED46A] dark:bg-[#CED46A] dark:text-[#04140E] text-xs font-bold font-mono break-words max-w-full">
                    {activeTopic.formula}
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 min-w-0">
              {activeTopic.examples.map((ex, i) => (
                <div key={i} className="sub-box rounded-xl p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-sm">{ex.en}</p>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.en, 0.75)}
                        className="px-2 py-1 rounded-lg nested-box text-[11px] font-bold"
                        title="Listen slowly (0.75x)"
                      >
                        0.75x
                      </button>
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.en, 1.0)}
                        className="p-1.5 rounded-lg bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                        title="Listen normal speed"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  {bilingual && (
                    <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                      {ex.hi}
                    </p>
                  )}
                  {ex.note && (
                    <p className="text-[11px] font-semibold text-[#07553B] dark:text-[#CED46A]">
                      Tip: {ex.note}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={askAiStoryExample}
                  className="px-4 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-2 shadow-sm disabled:opacity-60"
                >
                  <Sparkles className="w-4 h-4" />
                  {aiLoading
                    ? "Writing Story..."
                    : storyRound > 0
                    ? bilingual
                      ? "📖 नई कहानी से फिर से समझें (Next Story)"
                      : "📖 Explain Again with Another Story"
                    : bilingual
                    ? "📖 आसान कहानी व उदाहरण से समझें (AI)"
                    : "📖 Explain with a Story Example (AI)"}
                </button>

                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={askAiMoreExamples}
                  className="px-3.5 py-2.5 rounded-xl nested-box text-[#07553B] dark:text-[#CED46A] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  More Examples
                </button>
              </div>

              <div className="flex items-center gap-2">
                {activeIndexInList > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      selectTopic(filteredTopics[activeIndexInList - 1].id)
                    }
                    className="px-3 py-2 rounded-xl nested-box text-xs font-bold"
                  >
                    ← Prev Topic
                  </button>
                )}
                {activeIndexInList >= 0 && activeIndexInList < filteredTopics.length - 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      selectTopic(filteredTopics[activeIndexInList + 1].id)
                    }
                    className="px-3 py-2 rounded-xl nested-box text-xs font-bold text-[#07553B] dark:text-[#CED46A]"
                  >
                    Next Topic →
                  </button>
                )}
              </div>
            </div>

            {storyData && (
              <div className="nested-box rounded-2xl p-4 space-y-3 border-2 border-[#07553B]/35 dark:border-[#CED46A]/45">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                    📖 {storyData.storyTitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakEnglish(storyData.storyText, 0.85)}
                    className="px-2.5 py-1 rounded-lg sub-box text-[11px] font-bold inline-flex items-center gap-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Hear Story (Slow)
                  </button>
                </div>
                <p className="text-sm leading-relaxed">{storyData.storyText}</p>
                <p className="text-xs font-semibold text-[#07553B] dark:text-[#CED46A] bg-[#CED46A]/25 dark:bg-[#CED46A]/10 rounded-xl p-3">
                  💡 {storyData.breakdown}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {storyData.examples?.map((ex, i) => (
                    <div key={i} className="sub-box rounded-xl p-3 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold">{ex.en}</p>
                        {bilingual && (
                          <p className="text-[11px] font-hindi text-[#3E564D] dark:text-[#9EB5AB] mt-0.5">
                            {ex.hi}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.en, 0.9)}
                        className="p-1.5 rounded-lg nested-box shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(aiTip || aiExamples.length > 0) && (
              <div className="nested-box rounded-2xl p-4 space-y-3 border border-[#07553B]/30 dark:border-[#CED46A]/40">
                <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                  ✨ AI Coach Extra Drills: {aiTip}
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {aiExamples.map((ex, i) => (
                    <div key={i} className="sub-box rounded-xl p-3 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold">{ex.en}</p>
                        {bilingual && (
                          <p className="text-[11px] font-hindi text-[#3E564D] dark:text-[#9EB5AB] mt-0.5">
                            {ex.hi}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.en, 0.95)}
                        className="p-1.5 rounded-lg nested-box shrink-0"
                        title="Listen"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: QUICK CHECK + UNLIMITED AI TOPIC QUIZ */}
        {stageTab === "drill" && (
          <div className="space-y-5">
            <div className="nested-box rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold uppercase text-[#07553B] dark:text-[#CED46A]">
                Built-in Topic Check (#{activeTopic.lessonNumber})
              </p>
              <p className="font-semibold text-sm sm:text-base">
                {activeTopic.quickCheck.question}
              </p>
              <div className="space-y-2">
                {activeTopic.quickCheck.options.map((opt, idx) => {
                  const chosen = selectedOption === idx;
                  const right = activeTopic.quickCheck.correctIndex === idx;
                  let cls = "sub-box";
                  if (selectedOption !== null) {
                    if (right) {
                      cls = "bg-[#CED46A]/45 border-2 border-[#07553B] dark:bg-[#CED46A]/20 dark:border-[#CED46A]";
                    } else if (chosen) {
                      cls = "bg-rose-50 dark:bg-rose-500/15 border border-rose-400";
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {selectedOption !== null && (
                <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                  💡 {activeTopic.quickCheck.explanation}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={aiLoading}
                onClick={generateAiQuiz}
                className="px-4 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-2 disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4" />
                {aiLoading ? "Creating Quiz..." : "⚡ Generate 3 Fresh AI Quiz Questions"}
              </button>
            </div>

            {aiQuiz.length > 0 && (
              <div className="grid md:grid-cols-3 gap-3">
                {aiQuiz.map((q, qIdx) => (
                  <div key={qIdx} className="sub-box rounded-xl p-4 space-y-2.5">
                    <p className="text-xs font-bold">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-1.5">
                      {q.options.map((o, oIdx) => {
                        const ans = aiQuizAnswers[qIdx];
                        const isPicked = ans === oIdx;
                        const isCorrect = q.correctIndex === oIdx;
                        let style = "nested-box";
                        if (ans !== undefined) {
                          if (isCorrect) style = "bg-[#CED46A]/50 border border-[#07553B] dark:text-[#04140E]";
                          else if (isPicked) style = "bg-rose-100 border border-rose-400 text-rose-900";
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setAiQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                            }
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium ${style}`}
                          >
                            {o}
                          </button>
                        );
                      })}
                    </div>
                    {aiQuizAnswers[qIdx] !== undefined && (
                      <p className="text-[11px] font-semibold text-[#07553B] dark:text-[#CED46A]">
                        {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: INTERACTIVE LABS (CLOCK / SOUNDBOARD / POSITION GRID / 12 TENSES / MODALS / WH / VERBS) */}
        {stageTab === "tools" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["clock", "🕒 Clock Time"],
                  ["soundboard", "🔊 Pronunciation Rules"],
                  ["grid", "🪑 Position Sense Map"],
                  ["tenses", "⏱️ 12 Tenses Matrix"],
                  ["modals", "⚡ Modals Chart"],
                  ["wh", "❓ 75 WH Explorer"],
                  ["verbs", "📝 V1-V2-V3 Bank"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setToolTab(id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                    toolTab === id
                      ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                      : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {toolTab === "clock" && (
              <div className="nested-box rounded-2xl p-5 grid sm:grid-cols-2 gap-5 items-center">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                    <Clock className="w-4 h-4" /> Topic 1: What is the time? Simulator
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold">
                      Hour: {clockHour}
                      <input
                        type="range"
                        min={1}
                        max={12}
                        value={clockHour}
                        onChange={(e) => setClockHour(Number(e.target.value))}
                        className="w-full mt-1 accent-[#07553B]"
                      />
                    </label>
                    <label className="block text-xs font-bold">
                      Minutes: {String(clockMinute).padStart(2, "0")}
                      <input
                        type="range"
                        min={0}
                        max={55}
                        step={5}
                        value={clockMinute}
                        onChange={(e) => setClockMinute(Number(e.target.value))}
                        className="w-full mt-1 accent-[#07553B]"
                      />
                    </label>
                  </div>
                </div>
                <div className="sub-box rounded-2xl p-5 text-center space-y-3">
                  <p className="font-mono text-3xl font-extrabold text-[#07553B] dark:text-[#CED46A]">
                    {clockHour}:{String(clockMinute).padStart(2, "0")}
                  </p>
                  <p className="font-heading text-lg font-bold">&ldquo;{spokenClock}&rdquo;</p>
                  <button
                    type="button"
                    onClick={() => speakEnglish(spokenClock, 0.9)}
                    className="px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Volume2 className="w-4 h-4" /> Hear Natural Time
                  </button>
                </div>
              </div>
            )}

            {toolTab === "soundboard" && (
              <div className="grid md:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                {PRONUNCIATION_SOUNDBOARD.map((rule) => (
                  <div key={rule.id} className="sub-box rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
                        {rule.symbol}
                      </span>
                      <span className="text-xs font-bold">{rule.title}</span>
                    </div>
                    <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                      {rule.ruleEn}
                    </p>
                    {bilingual && (
                      <p className="text-[11px] font-hindi text-[#07553B] dark:text-[#CED46A]">
                        {rule.ruleHi}
                      </p>
                    )}
                    <div className="space-y-1.5 pt-1">
                      {rule.pairs.map((p, i) => (
                        <div key={i} className="flex items-center justify-between gap-2 nested-box px-3 py-1.5 rounded-lg text-xs">
                          <button
                            type="button"
                            onClick={() => speakEnglish(p.word, 0.8)}
                            className="font-bold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1"
                          >
                            <Volume2 className="w-3 h-3" /> {p.word} ({p.sound})
                          </button>
                          <span className="opacity-50">vs</span>
                          <button
                            type="button"
                            onClick={() => speakEnglish(p.contrastWord, 0.8)}
                            className="font-bold inline-flex items-center gap-1"
                          >
                            <Volume2 className="w-3 h-3" /> {p.contrastWord} ({p.contrastSound})
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {toolTab === "grid" && (
              <div className="nested-box rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                    Topic 16: Classroom Position Sense (Whiteboard Ahead ↑)
                  </p>
                  <span className="text-xs font-bold sub-box px-3 py-1 rounded-full">
                    Selected Seat: {activeSeat}
                  </span>
                </div>
                <div className="text-center py-1.5 rounded-lg bg-[#07553B] text-[#CED46A] text-xs font-bold tracking-wider uppercase">
                  Whiteboard / Teacher Desk (Front)
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { name: "Aman", pos: "Row 1 • Left", desc: "Aman sits in the front-left seat, directly ahead of Riya and to the left of Kabir." },
                    { name: "Kabir", pos: "Row 1 • Center", desc: "Kabir sits right between Aman and Diya, directly ahead of Rohan." },
                    { name: "Diya", pos: "Row 1 • Right", desc: "Diya sits on the front-right, adjacent to Kabir and directly ahead of Tara." },
                    { name: "Riya", pos: "Row 2 • Left", desc: "Riya sits directly behind Aman and to the immediate left of Rohan." },
                    { name: "Rohan", pos: "Row 2 • Center", desc: "Rohan sits in the exact middle — behind Kabir, between Riya and Tara." },
                    { name: "Tara", pos: "Row 2 • Right", desc: "Tara sits directly behind Diya and to the right of Rohan." },
                  ].map((seat) => (
                    <button
                      key={seat.name}
                      type="button"
                      onClick={() => {
                        setActiveSeat(`${seat.name} (${seat.pos}): ${seat.desc}`);
                        speakEnglish(seat.desc, 0.9);
                      }}
                      className="sub-box rounded-xl p-3 text-center hover:border-[#07553B] transition-all"
                    >
                      <p className="font-heading font-bold text-sm">🪑 {seat.name}</p>
                      <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">{seat.pos}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {toolTab === "tenses" && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#B7C7BC] dark:border-[#1D4D3A] text-[#07553B] dark:text-[#CED46A]">
                      <th className="py-2 pr-3">Aspect</th>
                      <th className="py-2 px-2">Present</th>
                      <th className="py-2 px-2">Past</th>
                      <th className="py-2 px-2">Future</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#B7C7BC]/50 dark:divide-[#1D4D3A]/60">
                    {TENSE_MATRIX.map((row) => (
                      <tr key={row.aspect}>
                        <td className="py-2.5 pr-3 font-bold align-top">{row.aspect}</td>
                        {[row.present, row.past, row.future].map((cell, i) => (
                          <td key={i} className="py-2 px-2 align-top">
                            <button
                              type="button"
                              onClick={() => speakEnglish(cell.example, 0.9)}
                              className="sub-box w-full text-left p-2.5 rounded-xl space-y-1 hover:border-[#07553B]"
                            >
                              <p className="text-[10px] font-bold text-[#07553B] dark:text-[#CED46A]">
                                {cell.rule}
                              </p>
                              <p className="font-semibold">{cell.example}</p>
                              {bilingual && (
                                <p className="text-[11px] font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                                  {cell.hi}
                                </p>
                              )}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {toolTab === "modals" && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
                {MODALS_MATRIX.map((m) => (
                  <button
                    key={m.modal}
                    type="button"
                    onClick={() => speakEnglish(m.example, 0.9)}
                    className="sub-box rounded-xl p-3 text-left space-y-1 hover:border-[#07553B]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                        {m.modal}
                      </span>
                      <Volume2 className="w-3.5 h-3.5 opacity-70" />
                    </div>
                    <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">{m.usageEn}</p>
                    {bilingual && <p className="text-[11px] font-hindi font-semibold">{m.usageHi}</p>}
                    <p className="text-xs font-medium pt-0.5">&ldquo;{m.example}&rdquo;</p>
                  </button>
                ))}
              </div>
            )}

            {toolTab === "wh" && (
              <div className="space-y-3">
                <input
                  type="text"
                  value={whQuery}
                  onChange={(e) => setWhQuery(e.target.value)}
                  placeholder="Filter WH words (e.g., how long, since when, whom)..."
                  className="w-full px-3.5 py-2 rounded-xl nested-box text-xs"
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                  {filteredWh.map((w) => (
                    <button
                      key={w.wh}
                      type="button"
                      onClick={() => speakEnglish(w.example, 0.9)}
                      className="sub-box rounded-xl p-3 text-left space-y-1 hover:border-[#07553B]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#07553B] dark:text-[#CED46A]">
                          {w.wh}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 opacity-70" />
                      </div>
                      <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">
                        {bilingual ? `${w.enMeaning} • ${w.hiMeaning}` : w.enMeaning}
                      </p>
                      <p className="text-xs font-medium">{w.example}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {toolTab === "verbs" && (
              <div className="space-y-3">
                <input
                  type="text"
                  value={verbQuery}
                  onChange={(e) => setVerbQuery(e.target.value)}
                  placeholder="Search verb forms V1 / V2 / V3 (e.g., lay, lie, begin, forbid)..."
                  className="w-full px-3.5 py-2 rounded-xl nested-box text-xs"
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                  {filteredVerbs.map((v) => (
                    <button
                      key={v.v1}
                      type="button"
                      onClick={() => speakEnglish(`${v.v1}, ${v.v2}, ${v.v3}`, 0.85)}
                      className="sub-box rounded-xl p-3 text-left space-y-1 hover:border-[#07553B]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-[#07553B] dark:text-[#CED46A]">
                          {v.v1} → {v.v2} → {v.v3}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 opacity-70" />
                      </div>
                      <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">
                        {bilingual ? `${v.enMeaning} • ${v.hiMeaning}` : v.enMeaning}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
