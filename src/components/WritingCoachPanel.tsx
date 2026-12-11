"use client";

import { useState } from "react";
import { PenTool, Sparkles, Volume2 } from "lucide-react";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

const WRITING_PROMPTS = [
  {
    id: "wp-leave",
    label: "Sick Leave Message",
    prompt: "Write 2-3 polite lines asking your manager for 1 day sick leave and sharing your handover update.",
    sampleDraft: "Hi Ma'am, I am having fever since yesterday so please grant me leave for today. I already discuss about the report with Rohit.",
  },
  {
    id: "wp-delay",
    label: "Late Arrival Update",
    prompt: "Write a short polite message telling a colleague or client that you are stuck in traffic and running 15 minutes late.",
    sampleDraft: "Sorry I am getting late by 15 minute because heavy traffic jam. Please wait me, I reach soon.",
  },
  {
    id: "wp-intro",
    label: "Self-Introduction Bio",
    prompt: "Write 3 clean lines introducing yourself, your skills, and why you want to improve fluent communication.",
    sampleDraft: "Myself Rahul and I passed out in 2024. I am good in coding and want to return back my confidence in meetings.",
  },
];

interface WritingFeedback {
  score: number;
  correctedVersion: string;
  ruleApplied: string;
  hindiTip: string;
}

export function WritingCoachPanel() {
  const { bilingual, recordPracticeSession } = useApp();
  const [selectedPromptId, setSelectedPromptId] = useState(WRITING_PROMPTS[0].id);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);

  const activePrompt =
    WRITING_PROMPTS.find((p) => p.id === selectedPromptId) || WRITING_PROMPTS[0];

  const handleCheckWriting = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/topic-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "writing-check",
          userSpeech: text,
          bilingual,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setFeedback(data as WritingFeedback);
        recordPracticeSession(
          "Writing Rules Coach",
          "intermediate",
          `Checked daily writing (${data.score}/10)`,
          180
        );
      }
    } catch {
      // handled cleanly
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="surface-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#B7C7BC] dark:border-[#1D4D3A] pb-4">
        <div className="space-y-1">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
            ✍️ LSRW Pillar 4 — Daily Writing Rules
          </span>
          <h2 className="font-heading text-xl font-bold inline-flex items-center gap-2 ml-2">
            <PenTool className="w-5 h-5 text-[#07553B] dark:text-[#CED46A]" />
            Daily Sentence, Message &amp; Email Writing Coach
          </h2>
          <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "रोज़मर्रा के मैसेज, छुट्टी की अर्ज़ी या परिचय लिखें — AI आपकी Tense, Preposition और Redundancy ('return back', 'discuss about') की गलतियाँ सुधार कर साफ़ वाक्य सिखाएगा।"
              : "Write any real-life message, leave note, or self-intro — AI fixes grammar, punctuation, and natural spoken tone cleanly."}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {WRITING_PROMPTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setSelectedPromptId(p.id);
              setFeedback(null);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
              p.id === activePrompt.id
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "nested-box"
            }`}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setText(activePrompt.sampleDraft);
            setFeedback(null);
          }}
          className="px-3 py-1.5 rounded-xl sub-box text-xs font-bold text-[#07553B] dark:text-[#CED46A]"
        >
          Try Sample with Errors →
        </button>
      </div>

      <div className="nested-box rounded-xl p-3.5 text-xs font-semibold text-[#07553B] dark:text-[#CED46A]">
        Task: {activePrompt.prompt}
      </div>

      <textarea
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your own 2-4 daily English lines here..."
        className="w-full p-4 rounded-xl nested-box text-sm focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
      />

      <button
        type="button"
        disabled={loading || !text.trim()}
        onClick={handleCheckWriting}
        className="px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-2 disabled:opacity-50"
      >
        <Sparkles className="w-4 h-4" />
        {loading ? "Checking Rules..." : "Check Writing Rules with AI"}
      </button>

      {feedback && (
        <div className="nested-box rounded-2xl p-4 space-y-2.5 border border-[#07553B]/30 dark:border-[#CED46A]/40">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-xs text-[#07553B] dark:text-[#CED46A]">
              ✅ Writing Clarity Score: {feedback.score}/10
            </span>
            <button
              type="button"
              onClick={() => speakEnglish(feedback.correctedVersion, 0.9)}
              className="px-3 py-1 rounded-lg sub-box text-xs font-bold inline-flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> Hear Clean Version
            </button>
          </div>
          <p className="text-sm font-semibold">
            Natural Clean English: &ldquo;{feedback.correctedVersion}&rdquo;
          </p>
          <p className="text-xs">
            <strong>Rule Applied:</strong> {feedback.ruleApplied}
          </p>
          <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
            💡 {feedback.hindiTip}
          </p>
        </div>
      )}
    </div>
  );
}
