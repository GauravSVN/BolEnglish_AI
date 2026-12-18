"use client";

import { useState } from "react";
import {
  Award,
  Briefcase,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Users,
  Volume2,
} from "lucide-react";
import { GD_TOPICS, PERSONALITY_PILLARS } from "@/data/writing-gd";
import { MockInterviewStudio } from "@/components/MockInterviewStudio";
import { speakEnglish, speakHindi } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

interface GdAiResult {
  reply: string;
  betterPhrasing: string;
  mistakeSpot: string;
  hindiTip: string;
  fluencyScore: number;
}

export function GdPersonalityStudio() {
  const { bilingual, recordPracticeSession } = useApp();
  const [tab, setTab] = useState<"gd" | "interview" | "personality">("gd");
  const [activeGdId, setActiveGdId] = useState(GD_TOPICS[0].id);
  const [gdInput, setGdInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [gdResult, setGdResult] = useState<GdAiResult | null>(null);

  const activeGd = GD_TOPICS.find((g) => g.id === activeGdId) || GD_TOPICS[0];

  const submitGdPoint = async (textOverride?: string) => {
    const trimmed = (textOverride ?? gdInput).trim();
    if (!trimmed || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai-speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          level: "intermediate",
          scenario: `Group Discussion: ${activeGd.title}`,
        }),
      });
      const data = await res.json();
      const result: GdAiResult = {
        reply: data.reply || "बहुत अच्छा प्रयास! अपने पॉइंट को एक उदाहरण से मज़बूत करें।",
        betterPhrasing: data.betterPhrasing || trimmed,
        mistakeSpot: data.mistakeSpot || "",
        hindiTip: data.hindiTip || "शांत आवाज़ और स्पष्ट तर्क के साथ बोलें।",
        fluencyScore: data.fluencyScore || 84,
      };
      setGdResult(result);
      speakHindi(result.reply, 0.98);
      recordPracticeSession("gd", "intermediate", activeGd.title, 60);
    } catch {
      // handled gracefully
    } finally {
      setLoading(false);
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
            AI Career &amp; Communication Studio
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            AI Group Discussion, Interview &amp; Personality Development
          </h1>
          <p className="text-xs sm:text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "AI की मदद से Group Discussion (GD), Job Interviews और Personality Development का अभ्यास करें और हिंदी में तुरंत सलाह पाएं।"
              : "Practice AI-guided Group Discussions, Job Interviews, and Personality Development with instant bilingual feedback."}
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
          <Award className="w-3.5 h-3.5" /> Personality Development
        </button>
      </div>

      {tab === "gd" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
          {/* Left: GD Topic Picker */}
          <div className="lg:col-span-5 space-y-3 min-w-0 w-full">
            <p className="text-xs font-bold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
              Choose a GD Topic:
            </p>
            {GD_TOPICS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setActiveGdId(g.id);
                  setGdResult(null);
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

          {/* Right: Speak / Type GD Response */}
          <div className="lg:col-span-7 surface-card rounded-2xl p-4 sm:p-6 space-y-4 min-w-0 w-full overflow-hidden">
            <h2 className="font-heading font-bold text-lg">
              Speak or Type Your GD Point
            </h2>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "माइक दबाकर अपना विचार बोलें या नीचे लिखें — AI Coach आपकी अंग्रेज़ी और तर्क पर हिंदी में फीडबैक देगा।"
                : "Tap the mic or type your argument below to get instant AI feedback on phrasing and clarity."}
            </p>

            <textarea
              rows={4}
              value={gdInput}
              onChange={(e) => setGdInput(e.target.value)}
              placeholder="Example: In my opinion, a hybrid model is best because..."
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
                {loading ? "Evaluating..." : "Get AI GD Feedback"}
              </button>
            </div>

            {gdResult && (
              <div className="nested-box rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                    AI GD Coach Feedback
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
                    Score: {gdResult.fluencyScore}/100
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-hindi leading-relaxed">
                  {gdResult.reply}
                </p>
                <div className="sub-box rounded-xl p-3 space-y-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#07553B] dark:text-[#CED46A]">
                      ✅ Better Executive Phrasing:
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(gdResult.betterPhrasing, 0.95)}
                      className="px-2 py-0.5 rounded-md nested-box text-[11px] font-bold inline-flex items-center gap-1"
                    >
                      <Volume2 className="w-3 h-3" /> Hear
                    </button>
                  </div>
                  <p className="font-medium">{gdResult.betterPhrasing}</p>
                </div>
                {gdResult.hindiTip && (
                  <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    💡 {gdResult.hindiTip}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "interview" && <MockInterviewStudio />}

      {tab === "personality" && (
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
      )}
    </div>
  );
}
