"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Mic, MicOff, Sparkles, Volume2 } from "lucide-react";
import { STORY_PASSAGES } from "@/data/pdf-stories-interviews";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

interface StoryFeedback {
  score: number;
  strength: string;
  polishedVersion: string;
  hindiTip: string;
  provider?: string;
}

type SpeechRecConstructor = new () => {
  lang: string;
  interimResults: boolean;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export function StorytellingStudio() {
  const { bilingual, recordPracticeSession } = useApp();
  const [selectedId, setSelectedId] = useState(STORY_PASSAGES[0].id);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [retellText, setRetellText] = useState("");
  const [listening, setListening] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [feedback, setFeedback] = useState<StoryFeedback | null>(null);
  const recRef = useRef<{ stop: () => void } | null>(null);

  const story =
    STORY_PASSAGES.find((s) => s.id === selectedId) || STORY_PASSAGES[0];

  const handleSelectStory = (id: string) => {
    setSelectedId(id);
    setPickedOption(null);
    setRetellText("");
    setFeedback(null);
  };

  const toggleMic = () => {
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: SpeechRecConstructor;
      webkitSpeechRecognition?: SpeechRecConstructor;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.onresult = (ev) => {
      const spoken = ev.results?.[0]?.[0]?.transcript || "";
      if (spoken) setRetellText((prev) => (prev ? `${prev} ${spoken}` : spoken));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const evaluateRetell = async () => {
    if (!retellText.trim()) return;
    setEvaluating(true);
    try {
      const res = await fetch("/api/topic-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "story-check",
          storyTitle: story.title,
          userSpeech: retellText,
          bilingual,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setFeedback(data as StoryFeedback);
        recordPracticeSession(
          "Storytelling Studio",
          story.level,
          `Retold "${story.title}" (Score ${data.score}/10)`,
          300
        );
      }
    } catch {
      // handled gracefully
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Compact Horizontal Story Selector */}
      <div className="surface-card rounded-2xl p-4 space-y-2.5">
        <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
          🎧 Choose 1 of {STORY_PASSAGES.length} Listening & Retelling Stories
        </p>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {STORY_PASSAGES.map((item) => {
            const active = item.id === story.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectStory(item.id)}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  active
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                Story {item.number}: {item.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Story Card + AI Retell Evaluator */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 surface-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
                {story.category} • Story #{story.number}
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold">
                {story.title}
              </h2>
              {bilingual && (
                <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A] font-semibold">
                  {story.hindiTitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => speakEnglish(story.enText, 0.75)}
                className="px-3 py-2 rounded-xl nested-box text-xs font-bold inline-flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> 0.75x Slow
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(story.enText, 1.0)}
                className="px-3.5 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Volume2 className="w-3.5 h-3.5" /> Play Story
              </button>
            </div>
          </div>

          <div className="nested-box rounded-xl p-4 text-sm leading-relaxed">
            {story.enText}
          </div>

          {bilingual && (
            <div className="bg-[#CED46A]/20 dark:bg-[#CED46A]/10 border border-[#07553B]/25 rounded-xl p-4 text-xs sm:text-sm font-hindi leading-relaxed">
              <strong className="text-[#07553B] dark:text-[#CED46A]">
                कहानी का सार:
              </strong>{" "}
              {story.hiSummary}
            </div>
          )}

          {/* Key Words from Story */}
          <div className="grid sm:grid-cols-3 gap-2.5">
            {story.keyVocab.map((kv, i) => (
              <button
                key={i}
                type="button"
                onClick={() => speakEnglish(kv.word, 0.85)}
                className="sub-box rounded-xl p-3 text-left space-y-1 hover:border-[#07553B]"
              >
                <p className="font-bold text-xs text-[#07553B] dark:text-[#CED46A]">
                  🔊 {kv.word}
                </p>
                <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">
                  {bilingual ? `${kv.enMeaning} (${kv.hiMeaning})` : kv.enMeaning}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Quick Check + AI Retell Practice */}
        <div className="lg:col-span-5 space-y-5">
          <div className="surface-card rounded-2xl p-5 space-y-3">
            <p className="text-xs font-bold uppercase text-[#07553B] dark:text-[#CED46A]">
              Comprehension Check
            </p>
            <p className="text-sm font-semibold">{story.comprehension.question}</p>
            <div className="space-y-2">
              {story.comprehension.options.map((opt, idx) => {
                const isChosen = pickedOption === idx;
                const isCorrect = story.comprehension.correctIndex === idx;
                let cls = "sub-box";
                if (pickedOption !== null) {
                  if (isCorrect)
                    cls = "bg-[#CED46A]/45 border-2 border-[#07553B] dark:text-[#04140E]";
                  else if (isChosen) cls = "bg-rose-50 border border-rose-400 text-rose-900";
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPickedOption(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between gap-2 ${cls}`}
                  >
                    <span>{opt}</span>
                    {pickedOption !== null && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-5 space-y-3">
            <p className="text-xs font-bold uppercase text-[#07553B] dark:text-[#CED46A]">
              🎤 AI Retell Challenge
            </p>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              {story.retellPrompt}
            </p>
            <textarea
              rows={4}
              value={retellText}
              onChange={(e) => setRetellText(e.target.value)}
              placeholder="Tap Mic or type the story gist in your own English sentences..."
              className="w-full p-3 rounded-xl nested-box text-xs focus:outline-none focus:ring-2 focus:ring-[#07553B]"
            />
            <div className="flex items-center gap-2">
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
                {listening ? "Stop Mic" : "Speak Story"}
              </button>
              <button
                type="button"
                disabled={evaluating || !retellText.trim()}
                onClick={evaluateRetell}
                className="flex-1 px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {evaluating ? "Evaluating..." : "Check Retell with AI"}
              </button>
            </div>

            {feedback && (
              <div className="nested-box rounded-xl p-3.5 space-y-2 text-xs">
                <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
                  Score: {feedback.score}/10 • {feedback.strength}
                </p>
                <p>
                  <strong>Polished Version:</strong> {feedback.polishedVersion}
                </p>
                <p className="text-[#3E564D] dark:text-[#9EB5AB]">
                  💡 {feedback.hindiTip}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
