"use client";

import { useMemo, useState } from "react";
import {
  Award,
  Briefcase,
  MessageSquare,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Users,
  Volume2,
} from "lucide-react";
import { GD_TOPICS, GdTopicItem, PERSONALITY_PILLARS } from "@/data/writing-gd";
import { MockInterviewStudio } from "@/components/MockInterviewStudio";
import { speakEnglish, speakHindi } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

interface GdDebateResult {
  panelistName: string;
  panelistReplyEn: string;
  coachFeedbackHi: string;
  betterPhrasing: string;
  scores: { logic: number; politeness: number; fluency: number };
}

interface PersonalityCoachResult {
  adviceHi: string;
  actionSteps: string[];
  powerSentence: string;
}

export function GdPersonalityStudio() {
  const { bilingual, recordPracticeSession } = useApp();
  const [tab, setTab] = useState<"gd" | "interview" | "personality">("gd");

  // GD state
  const [customGdTopics, setCustomGdTopics] = useState<GdTopicItem[]>([]);
  const [aiGdInput, setAiGdInput] = useState("");
  const [gdGenLoading, setGdGenLoading] = useState(false);
  const [activeGdId, setActiveGdId] = useState(GD_TOPICS[0].id);
  const [gdInput, setGdInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [debateResult, setDebateResult] = useState<GdDebateResult | null>(null);

  // Personality AI Coach state
  const [pdQuery, setPdQuery] = useState("");
  const [pdLoading, setPdLoading] = useState(false);
  const [pdResult, setPdResult] = useState<PersonalityCoachResult | null>(null);

  const allGdTopics = useMemo(
    () => [...customGdTopics, ...GD_TOPICS],
    [customGdTopics]
  );

  const activeGd =
    allGdTopics.find((g) => g.id === activeGdId) || allGdTopics[0];

  const handleGenerateGdTopic = async () => {
    const topic = aiGdInput.trim();
    if (!topic || gdGenLoading) return;
    setGdGenLoading(true);
    try {
      const res = await fetch("/api/gd-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "generate-gd", topic }),
      });
      const data = await res.json();
      if (res.ok && data.gdTopic) {
        const newTopic = data.gdTopic as GdTopicItem;
        setCustomGdTopics((prev) => [newTopic, ...prev].slice(0, 10));
        setActiveGdId(newTopic.id);
        setAiGdInput("");
        setDebateResult(null);
      }
    } catch {
      // handled gracefully
    } finally {
      setGdGenLoading(false);
    }
  };

  const submitGdPoint = async (textOverride?: string) => {
    const trimmed = (textOverride ?? gdInput).trim();
    if (!trimmed || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/gd-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "gd-debate",
          topic: activeGd.title,
          userMessage: trimmed,
        }),
      });
      const data = await res.json();
      if (res.ok && data.debate) {
        const d = data.debate as GdDebateResult;
        setDebateResult(d);
        speakEnglish(d.panelistReplyEn, 0.95);
        recordPracticeSession("gd", "intermediate", activeGd.title, 60);
      }
    } catch {
      // handled gracefully
    } finally {
      setLoading(false);
    }
  };

  const handleAskPersonalityAi = async (situationOverride?: string) => {
    const q = (situationOverride ?? pdQuery).trim();
    if (!q || pdLoading) return;
    setPdLoading(true);
    try {
      const res = await fetch("/api/gd-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "personality-coach",
          userMessage: q,
        }),
      });
      const data = await res.json();
      if (res.ok && data.coaching) {
        const c = data.coaching as PersonalityCoachResult;
        setPdResult(c);
        speakHindi(c.adviceHi, 0.98);
      }
    } catch {
      // handled gracefully
    } finally {
      setPdLoading(false);
    }
  };

  const handleMicSpeak = () => {
    if (typeof window === "undefined") return;
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (e) => {
      const text = e.results?.[0]?.[0]?.transcript || "";
      if (text) {
        setGdInput(text);
        void submitGdPoint(text);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  return (
    <div className="space-y-6 min-w-0 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/55 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
            <Sparkles className="w-3.5 h-3.5" />
            Fully AI-Supported Career Studio
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            AI Group Discussion, Interview &amp; Personality Development
          </h1>
          <p className="text-xs sm:text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "AI पैनलिस्ट के साथ लाइव Group Discussion (GD), Mock Interview और Personality Development का अभ्यास करें — तुरंत स्कोर और हिंदी गाइड के साथ।"
              : "Debate with an AI GD panelist, practice Mock Interviews, and get personalized Personality & Confidence coaching."}
          </p>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="surface-card rounded-2xl p-1.5 flex overflow-x-auto no-scrollbar sm:inline-flex gap-1 max-w-full min-w-0">
        <button
          type="button"
          onClick={() => setTab("gd")}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
            tab === "gd"
              ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
              : "text-[#3E564D] dark:text-[#9EB5AB]"
          }`}
        >
          <Users className="w-3.5 h-3.5" /> AI Group Discussion (GD)
        </button>
        <button
          type="button"
          onClick={() => setTab("interview")}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
            tab === "interview"
              ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
              : "text-[#3E564D] dark:text-[#9EB5AB]"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" /> AI Mock Interview
        </button>
        <button
          type="button"
          onClick={() => setTab("personality")}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
            tab === "personality"
              ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
              : "text-[#3E564D] dark:text-[#9EB5AB]"
          }`}
        >
          <Award className="w-3.5 h-3.5" /> AI Personality Coach
        </button>
      </div>

      {tab === "gd" && (
        <div className="space-y-4 min-w-0 w-full">
          {/* AI Custom GD Topic Generator */}
          <div className="surface-card-featured rounded-2xl p-4 space-y-2.5 min-w-0 overflow-hidden">
            <p className="text-xs font-extrabold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              AI GD Topic Generator (Practice Any Topic!)
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleGenerateGdTopic();
              }}
              className="flex flex-col sm:flex-row gap-2 min-w-0"
            >
              <input
                type="text"
                value={aiGdInput}
                onChange={(e) => setAiGdInput(e.target.value)}
                placeholder="Type any GD topic (e.g. Electric Vehicles in India, Online vs Offline Classes)..."
                className="flex-1 min-w-0 px-3.5 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
              />
              <button
                type="submit"
                disabled={gdGenLoading || !aiGdInput.trim()}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {gdGenLoading ? "Generating..." : "Create GD Topic"}
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
            {/* Left: GD Topic Picker */}
            <div className="lg:col-span-5 space-y-3 min-w-0 w-full">
              <p className="text-xs font-bold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
                Choose a GD Topic ({allGdTopics.length}):
              </p>
              {allGdTopics.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setActiveGdId(g.id);
                    setDebateResult(null);
                  }}
                  className={`w-full text-left rounded-2xl p-4 space-y-1 transition-all ${
                    g.id === activeGd.id ? "surface-card-featured" : "surface-card"
                  }`}
                >
                  <p className="font-heading font-bold text-sm">{g.title}</p>
                  {bilingual && (
                    <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                      {g.hindiTitle}
                    </p>
                  )}
                </button>
              ))}

              <div className="surface-card rounded-2xl p-4 space-y-3 min-w-0 overflow-hidden">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                    Strong GD Opening Line:
                  </p>
                  <button
                    type="button"
                    onClick={() => speakEnglish(activeGd.openingLine, 0.95)}
                    className="px-2.5 py-1 rounded-lg nested-box text-[11px] font-bold inline-flex items-center gap-1"
                  >
                    <Volume2 className="w-3 h-3" /> Hear
                  </button>
                </div>
                <p className="text-xs italic">{activeGd.openingLine}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="nested-box rounded-xl p-3 space-y-1">
                    <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
                      ✅ Points For:
                    </p>
                    {activeGd.forPoints.map((pt, i) => (
                      <p key={i}>• {pt}</p>
                    ))}
                  </div>
                  <div className="nested-box rounded-xl p-3 space-y-1">
                    <p className="font-bold text-rose-600 dark:text-rose-400">
                      ⚖️ Counter Points:
                    </p>
                    {activeGd.againstPoints.map((pt, i) => (
                      <p key={i}>• {pt}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Live AI GD Panel Simulator */}
            <div className="lg:col-span-7 surface-card rounded-2xl p-4 sm:p-6 space-y-4 min-w-0 w-full overflow-hidden">
              <h2 className="font-heading font-bold text-lg inline-flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#07553B] dark:text-[#CED46A]" />
                Live AI GD Panel Simulator
              </h2>
              <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                {bilingual
                  ? "माइक से बोलें या अपना पॉइंट लिखें — AI पैनलिस्ट आपसे बहस (cross-question) करेगा और Coach हिंदी में स्कोर व सुधार बताएगा।"
                  : "Speak or type your GD point — an AI panelist will respond with a cross-question while the Coach scores your logic, politeness, and fluency."}
              </p>

              <textarea
                rows={4}
                value={gdInput}
                onChange={(e) => setGdInput(e.target.value)}
                placeholder="Example: Good morning everyone, I believe a balanced approach works best because..."
                className="w-full min-w-0 p-3 rounded-xl nested-box text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
              />

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleMicSpeak}
                  className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 ${
                    listening
                      ? "bg-rose-600 text-white"
                      : "nested-box text-[#07553B] dark:text-[#CED46A]"
                  }`}
                >
                  {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {listening ? "Listening..." : "Tap to Speak GD"}
                </button>

                <button
                  type="button"
                  disabled={loading || !gdInput.trim()}
                  onClick={() => void submitGdPoint()}
                  className="px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  {loading ? "Panel Responding..." : "Debate with AI Panel"}
                </button>
              </div>

              {debateResult && (
                <div className="space-y-3">
                  {/* AI Panelist Reply */}
                  <div className="sub-box rounded-2xl p-4 space-y-2 border-l-4 border-l-[#07553B] dark:border-l-[#CED46A]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#07553B] dark:text-[#CED46A]">
                        🎙️ {debateResult.panelistName}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(debateResult.panelistReplyEn, 0.95)}
                        className="px-2.5 py-1 rounded-lg nested-box text-[11px] font-bold inline-flex items-center gap-1"
                      >
                        <Volume2 className="w-3 h-3" /> Hear Panelist
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm font-medium">
                      &ldquo;{debateResult.panelistReplyEn}&rdquo;
                    </p>
                  </div>

                  {/* Scores + Hindi Coaching */}
                  <div className="nested-box rounded-2xl p-4 space-y-3">
                    <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                      <span className="px-2.5 py-1 rounded-full bg-[#CED46A] text-[#07553B]">
                        Logic: {debateResult.scores.logic}/100
                      </span>
                      <span className="px-2.5 py-1 rounded-full sub-box">
                        Politeness: {debateResult.scores.politeness}/100
                      </span>
                      <span className="px-2.5 py-1 rounded-full sub-box">
                        Fluency: {debateResult.scores.fluency}/100
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-hindi leading-relaxed">
                      💡 {debateResult.coachFeedbackHi}
                    </p>
                    <div className="sub-box rounded-xl p-3 space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#07553B] dark:text-[#CED46A]">
                          ✅ Polished Executive Phrasing:
                        </span>
                        <button
                          type="button"
                          onClick={() => speakEnglish(debateResult.betterPhrasing, 0.95)}
                          className="px-2 py-0.5 rounded-md nested-box text-[11px] font-bold inline-flex items-center gap-1"
                        >
                          <Volume2 className="w-3 h-3" /> Hear
                        </button>
                      </div>
                      <p className="font-medium">{debateResult.betterPhrasing}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === "interview" && <MockInterviewStudio />}

      {tab === "personality" && (
        <div className="space-y-5 min-w-0 w-full">
          {/* Interactive AI Personality & Confidence Coach */}
          <div className="surface-card-featured rounded-2xl p-4 sm:p-5 space-y-3 min-w-0 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Ask AI Personality &amp; Confidence Coach (Personal Guidance in Hindi)
              </p>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
                {[
                  "Stage fear & nervousness",
                  "How to interrupt politely in GD",
                  "Body language in HR interview",
                ].map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={pdLoading}
                    onClick={() => void handleAskPersonalityAi(q)}
                    className="px-2.5 py-1 rounded-full nested-box text-[11px] font-bold whitespace-nowrap shrink-0"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleAskPersonalityAi();
              }}
              className="flex flex-col sm:flex-row gap-2 min-w-0"
            >
              <input
                type="text"
                value={pdQuery}
                onChange={(e) => setPdQuery(e.target.value)}
                placeholder="Ask any confidence, body language, or communication question..."
                className="flex-1 min-w-0 px-3.5 py-2 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
              />
              <button
                type="submit"
                disabled={pdLoading || !pdQuery.trim()}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {pdLoading ? "Coaching..." : "Ask AI Coach"}
              </button>
            </form>

            {pdResult && (
              <div className="nested-box rounded-xl p-4 space-y-3">
                <p className="text-xs sm:text-sm font-hindi leading-relaxed">
                  💡 {pdResult.adviceHi}
                </p>
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
                    3 Action Steps:
                  </p>
                  {pdResult.actionSteps.map((s, i) => (
                    <p key={i}>
                      {i + 1}. {s}
                    </p>
                  ))}
                </div>
                <div className="sub-box rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-bold text-[#07553B] dark:text-[#CED46A]">
                      Power Sentence:{" "}
                    </span>
                    <span className="italic">&ldquo;{pdResult.powerSentence}&rdquo;</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(pdResult.powerSentence, 0.95)}
                    className="px-2.5 py-1 rounded-lg nested-box text-[11px] font-bold inline-flex items-center gap-1"
                  >
                    <Volume2 className="w-3 h-3" /> Hear
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Core Personality Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0">
            {PERSONALITY_PILLARS.map((item) => (
              <div
                key={item.id}
                className="surface-card rounded-2xl p-5 space-y-3 min-w-0 w-full overflow-hidden"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#07553B] dark:text-[#CED46A]">
                      {item.title}
                    </h3>
                    {bilingual && (
                      <p className="text-xs font-hindi font-semibold text-[#3E564D] dark:text-[#9EB5AB]">
                        {item.hindiTitle}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.ruleEn, 0.95)}
                    className="p-2 rounded-lg nested-box shrink-0"
                    title="Listen"
                  >
                    <Volume2 className="w-4 h-4 text-[#07553B] dark:text-[#CED46A]" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">{item.ruleEn}</p>
                {bilingual && (
                  <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                    💡 {item.ruleHi}
                  </p>
                )}
                <div className="nested-box rounded-xl p-3 text-xs space-y-1">
                  <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
                    🎯 Daily Action Drill:
                  </p>
                  <p>{item.actionDrill}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
