"use client";

import { useRef, useState } from "react";
import { Briefcase, Mic, MicOff, Shuffle, Sparkles, Volume2 } from "lucide-react";
import { MOCK_INTERVIEWS } from "@/data/pdf-stories-interviews";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

const EXTEMPORE_POOL = [
  ["Camera", "Railway Station", "Tea", "Confidence"],
  ["Umbrella", "Laptop", "Metro", "Deadline"],
  ["Smartphone", "Village", "Solar Energy", "Future"],
  ["Passport", "Library", "Mentor", "Success"],
  ["Alarm Clock", "Interview", "Traffic", "Patience"],
  ["Black", "Mobile", "Games", "Water"],
];

interface EvalFeedback {
  score: number;
  strength: string;
  polishedVersion: string;
  hindiTip: string;
}

type SRType = new () => {
  lang: string;
  interimResults: boolean;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export function MockInterviewStudio() {
  const { bilingual, recordPracticeSession } = useApp();
  const [selectedId, setSelectedId] = useState(MOCK_INTERVIEWS[0].id);
  const [qIdx, setQIdx] = useState(0);
  const [showSample, setShowSample] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<EvalFeedback | null>(null);
  const [wordChain, setWordChain] = useState<string[]>(EXTEMPORE_POOL[5]);
  const recRef = useRef<{ stop: () => void } | null>(null);

  const interview =
    MOCK_INTERVIEWS.find((item) => item.id === selectedId) || MOCK_INTERVIEWS[0];
  const currentQ = interview.qa[qIdx] || interview.qa[0];

  const selectRound = (id: string) => {
    setSelectedId(id);
    setQIdx(0);
    setShowSample(false);
    setUserAnswer("");
    setFeedback(null);
  };

  const shuffleChain = () => {
    const idx = Math.floor(Math.random() * EXTEMPORE_POOL.length);
    setWordChain(EXTEMPORE_POOL[idx]);
  };

  const toggleMic = () => {
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: SRType;
      webkitSpeechRecognition?: SRType;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.onresult = (ev) => {
      const txt = ev.results?.[0]?.[0]?.transcript || "";
      if (txt) setUserAnswer((prev) => (prev ? `${prev} ${txt}` : txt));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const evaluateAnswer = async () => {
    if (!userAnswer.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/topic-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "story-check",
          storyTitle: `Mock Interview: ${interview.title} - Question: ${currentQ.q}`,
          userSpeech: userAnswer,
          bilingual,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setFeedback(data as EvalFeedback);
        recordPracticeSession(
          "Mock Interview Round",
          interview.level,
          `${interview.title} (${data.score}/10)`,
          240
        );
      }
    } catch {
      // handled cleanly
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Compact Interview Selector (All 12 Rounds) */}
      <div className="surface-card rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" /> Select 1 of 12 Real Interviews & Extempore Round
          </p>
          <span className="text-[11px] font-semibold text-[#3E564D] dark:text-[#9EB5AB]">
            Tap Interview #9 for the Extempore Word-Chain Game!
          </span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {MOCK_INTERVIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectRound(item.id)}
              className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                item.id === interview.id
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              #{item.number} {item.role}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interview Stage */}
      <div className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#B7C7BC] dark:border-[#1D4D3A] pb-4">
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B] capitalize">
              {interview.level} • {interview.role}
            </span>
            <h2 className="font-heading text-xl font-bold">{interview.title}</h2>
            {bilingual && (
              <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                {interview.hindiFocus}
              </p>
            )}
          </div>

          {interview.qa.length > 1 && (
            <div className="flex gap-1.5">
              {interview.qa.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setQIdx(idx);
                    setShowSample(false);
                    setFeedback(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    qIdx === idx
                      ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                      : "nested-box"
                  }`}
                >
                  Q{idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Special Extempore Word Chain Game for Interview IX */}
        {interview.number === 9 && (
          <div className="nested-box rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                🎯 Extempore Word Chain — Connect all 4 words into 1 smooth spoken story!
              </p>
              <button
                type="button"
                onClick={shuffleChain}
                className="px-3 py-1.5 rounded-xl bg-[#CED46A] text-[#07553B] text-xs font-bold inline-flex items-center gap-1"
              >
                <Shuffle className="w-3.5 h-3.5" /> New 4 Words
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {wordChain.map((w, i) => (
                <span key={w} className="inline-flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold">
                    {w}
                  </span>
                  {i < wordChain.length - 1 && <span className="text-xs font-bold">→</span>}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Interviewer Prompt */}
        <div className="nested-box rounded-2xl p-4 flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase text-[#07553B] dark:text-[#CED46A]">
              Interviewer Asks:
            </p>
            <p className="font-heading text-base sm:text-lg font-bold">
              &ldquo;{currentQ.q}&rdquo;
            </p>
          </div>
          <button
            type="button"
            onClick={() => speakEnglish(currentQ.q, 0.95)}
            className="p-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] shrink-0"
            title="Hear question aloud"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* User Mic / Answer Area */}
        <div className="space-y-3">
          <textarea
            rows={3}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Tap Mic to speak your interview answer, or type here..."
            className="w-full p-3.5 rounded-xl nested-box text-sm focus:outline-none focus:ring-2 focus:ring-[#07553B]"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleMic}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 ${
                listening
                  ? "bg-rose-600 text-white"
                  : "nested-box text-[#07553B] dark:text-[#CED46A]"
              }`}
            >
              {listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              {listening ? "Stop Mic" : "Answer via Mic"}
            </button>

            <button
              type="button"
              disabled={loading || !userAnswer.trim()}
              onClick={evaluateAnswer}
              className="px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {loading ? "Scoring..." : "Get AI Interview Feedback"}
            </button>

            <button
              type="button"
              onClick={() => setShowSample((s) => !s)}
              className="px-3.5 py-2 rounded-xl nested-box text-xs font-bold"
            >
              {showSample ? "Hide Model Answer" : "Reveal Model Answer"}
            </button>
          </div>
        </div>

        {showSample && (
          <div className="sub-box rounded-xl p-4 space-y-2 border border-[#07553B]/25">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                🌟 Pro Interview Answer:
              </p>
              <button
                type="button"
                onClick={() => speakEnglish(currentQ.sampleA, 0.9)}
                className="text-xs font-bold inline-flex items-center gap-1 text-[#07553B] dark:text-[#CED46A]"
              >
                <Volume2 className="w-3.5 h-3.5" /> Hear Sample
              </button>
            </div>
            <p className="text-sm">{currentQ.sampleA}</p>
            {bilingual && (
              <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                💡 टिप: {currentQ.hiTip}
              </p>
            )}
          </div>
        )}

        {feedback && (
          <div className="nested-box rounded-xl p-4 space-y-2 text-xs">
            <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
              Interview Score: {feedback.score}/10 — {feedback.strength}
            </p>
            <p>
              <strong>Upgraded Phrasing:</strong> {feedback.polishedVersion}
            </p>
            <p className="text-[#3E564D] dark:text-[#9EB5AB]">
              💡 {feedback.hindiTip}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
