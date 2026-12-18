"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mic,
  MicOff,
  Volume2,
  Send,
  Play,
  Clock,
  Sparkles,
  PhoneCall,
  PhoneOff,
  Target,
  CheckCircle2,
} from "lucide-react";
import { LearningLevel } from "@/types/learning";
import { speakEnglish, speakHindi, stopSpeaking } from "@/lib/speech";
import { MockInterviewStudio } from "@/components/MockInterviewStudio";
import { WritingCoachPanel } from "@/components/WritingCoachPanel";
import { useApp } from "@/context/AppContext";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

interface CoachFeedback {
  avoid: string;
  mistakeSpot?: string;
  betterPhrasing: string;
  hindiTip: string;
  fluencyScore: number;
  provider: string;
  fillerCount?: number;
}

interface CustomPack {
  title: string;
  questions: string[];
  phrases: { english: string; meaning?: string; hindi: string }[];
  provider: string;
}

const SCENARIOS: Record<
  string,
  { label: string; level: LearningLevel; opener: string; sampleReply: string }
> = {
  intro: {
    label: "Self-Introduction (Beginner)",
    level: "beginner",
    opener:
      "Hello! Let us practice introducing yourself. What is your name and where are you from?",
    sampleReply: "Myself Rohan and I am from Indore.",
  },
  interview: {
    label: "Job Interview (Intermediate)",
    level: "intermediate",
    opener:
      "Welcome! Tell me about yourself and one challenge you solved recently.",
    sampleReply:
      "I am having 2 years experience in sales, and yesterday I solved a client issue.",
  },
  meeting: {
    label: "Office Meeting (Advanced)",
    level: "advanced",
    opener:
      "Our client wants delivery two weeks earlier. How would you diplomatically push back?",
    sampleReply:
      "I appreciate the urgency; however, if we move the deadline up, we should prioritize core features first.",
  },
  jam: {
    label: "Freestyle / Timed JAM",
    level: "intermediate",
    opener:
      'Your speaking topic is: "Is AI helpful for students?" Choose your desired practice time above, tap the mic, and speak freely!',
    sampleReply:
      "In my opinion, AI helps students practice speaking without hesitation every day.",
  },
};

const CONNECTORS = [
  "In my opinion, ",
  "To be honest, ",
  "On the other hand, ",
  "As a result, ",
  "For example, ",
];

const PRONUNCIATION_DRILLS: Record<LearningLevel, { text: string; tip: string }[]> = {
  beginner: [
    {
      text: "Excuse me, could you please repeat that slowly?",
      tip: "Stress 'ex-CUSE', 'PLEASE', and 'SLOW-ly' clearly.",
    },
    {
      text: "Hello, my name is Gaurav and I am learning English.",
      tip: "Pronounce 'lear-ning' smoothly without rushing.",
    },
  ],
  intermediate: [
    {
      text: "I appreciate your feedback and look forward to improving.",
      tip: "Focus on 'ap-PRE-ci-ate' and 'FOR-ward'.",
    },
    {
      text: "I see your point; however, we need a little more time.",
      tip: "Pause slightly after 'point;' before saying 'how-EV-er'.",
    },
  ],
  advanced: [
    {
      text: "To put this in perspective, our team prioritized core quality.",
      tip: "Articulate 'per-SPEC-tive' and 'pri-OR-i-tized' distinctly.",
    },
    {
      text: "At the end of the day, consistent clarity builds executive trust.",
      tip: "Keep steady pacing across 'con-SIS-tent' and 'ex-EC-u-tive'.",
    },
  ],
};

function countFillerWords(text: string): number {
  const matches = text
    .toLowerCase()
    .match(/\b(umm+|uhh+|like|basically|actually|you know)\b/g);
  return matches ? matches.length : 0;
}

type LabModeType =
  | "chat"
  | "call"
  | "pronunciation"
  | "writing"
  | "interviews"
  | "custom";

function PracticeLabInner() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode") as LabModeType | null;
  const { bilingual, recordPracticeSession } = useApp();
  const [labMode, setLabMode] = useState<LabModeType>(
    modeParam &&
      ["chat", "call", "pronunciation", "writing", "interviews", "custom"].includes(modeParam)
      ? modeParam
      : "chat"
  );

  useEffect(() => {
    if (
      modeParam &&
      ["chat", "call", "pronunciation", "writing", "interviews", "custom"].includes(modeParam)
    ) {
      setLabMode(modeParam);
    }
  }, [modeParam]);
  const [scenarioKey, setScenarioKey] = useState("interview");
  const [level, setLevel] = useState<LearningLevel>("intermediate");
  const [messages, setMessages] = useState<ChatTurn[]>([
    { role: "assistant", content: SCENARIOS.interview.opener },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<CoachFeedback>({
    avoid: "I am having 2 years experience.",
    mistakeSpot: "Used 'am having' instead of simple 'have', and missed 'of' before 'experience'.",
    betterPhrasing: "I have 2 years of experience.",
    hindiTip:
      "Experience ya possession batate waqt 'am having' nahi, simple 'have' use karein.",
    fluencyScore: 82,
    provider: "ready",
    fillerCount: 0,
  });

  // Voice STT + MediaRecorder Self-Playback
  const [isListening, setIsListening] = useState(false);
  const [micStatus, setMicStatus] = useState<string>("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [practiceLimitSec, setPracticeLimitSec] = useState<number | null>(null);
  const [jamSeconds, setJamSeconds] = useState(0);
  const [jamRunning, setJamRunning] = useState(false);
  const [timeGoalReached, setTimeGoalReached] = useState(false);

  // Hands-Free Voice Call Mode
  const [callActive, setCallActive] = useState(false);
  const [callStateText, setCallStateText] = useState("Ready to start call");

  // Pronunciation Checker
  const [drillIdx, setDrillIdx] = useState(0);
  const [spokenDrill, setSpokenDrill] = useState("");

  // Custom Goal Generator
  const [customGoal, setCustomGoal] = useState("");
  const [customLoading, setCustomLoading] = useState(false);
  const [customPack, setCustomPack] = useState<CustomPack | null>(null);

  const recognitionRef = useRef<unknown>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!jamRunning) return;
    const timer = setInterval(() => {
      setJamSeconds((s) => {
        const next = s + 1;
        if (practiceLimitSec !== null && next >= practiceLimitSec) {
          setJamRunning(false);
          setTimeGoalReached(true);
          return practiceLimitSec;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [jamRunning, practiceLimitSec]);

  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.scrollTop = streamRef.current.scrollHeight;
    }
  }, [messages]);

  const handleScenarioChange = (key: string) => {
    const sc = SCENARIOS[key];
    setScenarioKey(key);
    setLevel(sc.level);
    setMessages([{ role: "assistant", content: sc.opener }]);
    setJamSeconds(0);
    setTimeGoalReached(false);
    setJamRunning(key === "jam");
  };

  const handleDurationChange = (val: string) => {
    if (val === "unlimited") {
      setPracticeLimitSec(null);
      setTimeGoalReached(false);
      return;
    }
    const sec = Number(val) || 300;
    setPracticeLimitSec(sec);
    setTimeGoalReached(false);
    if (jamSeconds >= sec) {
      setJamSeconds(0);
    }
    setJamRunning(true);
  };

  const sendToCoach = async (text: string, autoListenAfter = false) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    if (!jamRunning && !timeGoalReached) {
      setJamRunning(true);
    }

    const fillerCount = countFillerWords(trimmed);
    const updated: ChatTurn[] = [...messages, { role: "user", content: trimmed }];
    setMessages(updated);
    setInput("");
    setLoading(true);
    if (autoListenAfter) setCallStateText("AI Coach is thinking...");

    try {
      const res = await fetch("/api/ai-speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          level,
          scenario: SCENARIOS[scenarioKey].label,
          history: updated.slice(-6),
        }),
      });

      const data = await res.json();
      const replyText =
        data.reply || "बहुत बढ़िया प्रयास! इसी तरह रोज़ बोलने का अभ्यास जारी रखें।";
      const avoidText = String(
        data.avoid || "कोई बड़ी गलती नहीं — स्वाभाविक वाक्य!"
      );
      const cleanBetter = String(data.betterPhrasing || trimmed);
      const hasMistake =
        avoidText.trim().length > 0 &&
        !/^(none|no mistake|कोई.*गलती नहीं)/i.test(avoidText.trim()) &&
        cleanBetter.toLowerCase().trim() !== trimmed.toLowerCase().trim();

      const spokenFeedbackMessage = hasMistake
        ? `${replyText} सही अंग्रेज़ी वाक्य है: ${cleanBetter}`
        : replyText;

      const chatMessage = hasMistake
        ? `❌ गलती: "${avoidText}"\n✅ ऐसे बोलें: "${cleanBetter}"\n\n${replyText}`
        : replyText;

      setMessages((prev) => [...prev, { role: "assistant", content: chatMessage }]);
      setFeedback({
        avoid: avoidText,
        mistakeSpot: data.mistakeSpot || "",
        betterPhrasing: cleanBetter,
        hindiTip: data.hindiTip || "रोज़ थोड़ा-थोड़ा बोलने का अभ्यास करते रहें!",
        fluencyScore: data.fluencyScore || 85,
        provider: data.provider || "built-in-coach",
        fillerCount,
      });

      if (autoListenAfter && typeof window !== "undefined" && "speechSynthesis" in window) {
        setCallStateText("AI बोल रहा है...");
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(spokenFeedbackMessage);
        u.lang = "hi-IN";
        const voices = window.speechSynthesis.getVoices();
        const hiVoice = voices.find((v) => v.lang.toLowerCase().startsWith("hi"));
        if (hiVoice) u.voice = hiVoice;
        u.onend = () => {
          setCallStateText("Listening to you...");
          void startVoiceCapture(true);
        };
        window.speechSynthesis.speak(u);
      } else {
        speakHindi(spokenFeedbackMessage, 0.98);
      }

      recordPracticeSession(
        SCENARIOS[scenarioKey].label,
        level,
        data.betterPhrasing || trimmed,
        Math.max(30, jamSeconds)
      );
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I heard you! Could you explain that in one more sentence?",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const startVoiceCapture = async (autoSubmitOnEnd = false, forPronunciation = false) => {
    setMicStatus("");
    if (!jamRunning && !timeGoalReached) {
      setJamRunning(true);
    }
    if (typeof window === "undefined") return;

    stopSpeaking();

    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: (ev: {
          results: ArrayLike<ArrayLike<{ transcript: string }>>;
        }) => void;
        onerror: (ev: { error?: string }) => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: (ev: {
          results: ArrayLike<ArrayLike<{ transcript: string }>>;
        }) => void;
        onerror: (ev: { error?: string }) => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const prevRec = recognitionRef.current as { stop?: () => void } | null;
        if (prevRec?.stop) prevRec.stop();
      } catch {
        // ignore previous instance cleanup
      }

      let latestTranscript = "";
      const recognition = new SpeechRec();
      recognition.lang = "en-IN";
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        latestTranscript = transcript;
        if (forPronunciation) {
          setSpokenDrill(transcript);
        } else {
          setInput(transcript);
        }
      };

      recognition.onerror = (ev) => {
        setIsListening(false);
        const errCode = ev?.error || "mic-error";
        if (errCode === "not-allowed" || errCode === "service-not-allowed") {
          setMicStatus("Microphone permission blocked — please allow mic access in browser/app settings.");
        } else if (errCode === "no-speech") {
          setMicStatus("No speech detected — tap 'Tap to Speak' and speak clearly near the mic.");
        } else {
          setMicStatus(`Mic issue (${errCode}) — tap again or type your sentence below.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        const spoken = latestTranscript.trim();
        if (!forPronunciation && spoken) {
          setMicStatus("✓ Checking your pronunciation & grammar...");
          void sendToCoach(spoken, autoSubmitOnEnd);
        } else if (!forPronunciation && !spoken) {
          setMicStatus((prev) =>
            prev || "Didn't catch your voice — tap 'Tap to Speak' again or type below."
          );
        }
      };

      try {
        setMicStatus("🎙️ Listening... Speak your English sentence clearly!");
        setIsListening(true);
        if (!forPronunciation) setJamRunning(true);
        recognition.start();
        recognitionRef.current = recognition;
      } catch {
        setIsListening(false);
        setMicStatus("Could not start microphone — please allow mic permission and try again.");
      }
      return;
    }

    // Fallback when browser SpeechRecognition is unavailable: record audio clip
    if (!forPronunciation && !autoSubmitOnEnd && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        chunksRef.current = [];
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunksRef.current.push(e.data);
        };
        recorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: "audio/webm" });
          setAudioUrl(URL.createObjectURL(blob));
          stream.getTracks().forEach((t) => t.stop());
        };
        recorder.start();
        mediaRecorderRef.current = recorder;
        setIsListening(true);
        setMicStatus("🎙️ Recording audio... Speech-to-text unavailable on this browser, tap Stop & type to check.");
      } catch {
        setMicStatus("Microphone unavailable — please type your English sentence below.");
      }
    } else {
      setMicStatus("Speech recognition unavailable in this browser — type your sentence below.");
    }
  };

  const stopVoiceCapture = () => {
    setIsListening(false);
    setJamRunning(false);
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    const rec = recognitionRef.current as { stop?: () => void } | null;
    if (rec?.stop) rec.stop();
  };

  const startVoiceCall = () => {
    setCallActive(true);
    const opener = SCENARIOS[scenarioKey].opener;
    setCallStateText("AI Interviewer speaking...");
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(opener);
      u.lang = "en-US";
      u.onend = () => {
        setCallStateText("Listening to your reply...");
        void startVoiceCapture(true);
      };
      window.speechSynthesis.speak(u);
    } else {
      void startVoiceCapture(true);
    }
  };

  const endVoiceCall = () => {
    setCallActive(false);
    setCallStateText("Call ended");
    stopVoiceCapture();
    stopSpeaking();
  };

  const handleGenerateCustomPack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoal.trim() || customLoading) return;
    setCustomLoading(true);
    try {
      const res = await fetch("/api/custom-pack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal: customGoal.trim(), level }),
      });
      if (res.ok) {
        setCustomPack(await res.json());
      }
    } finally {
      setCustomLoading(false);
    }
  };

  // Word-by-word pronunciation match
  const activeDrills = PRONUNCIATION_DRILLS[level];
  const currentDrill = activeDrills[drillIdx % activeDrills.length];
  const drillWords = currentDrill.text.split(" ");
  const spokenSet = new Set(
    spokenDrill
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(/\s+/)
      .filter(Boolean)
  );
  const clearWordCount = drillWords.filter((w) =>
    spokenSet.has(w.toLowerCase().replace(/[^\w]/g, ""))
  ).length;
  const clarityPct =
    spokenDrill.trim().length > 0
      ? Math.round((clearWordCount / drillWords.length) * 100)
      : 0;

  const formatMMSS = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const formatClock = (sec: number) =>
    practiceLimitSec === null
      ? `${formatMMSS(sec)} / ∞`
      : `${formatMMSS(sec)} / ${formatMMSS(practiceLimitSec)}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            AI Speaking Partner &amp; Practice Lab
          </h1>
          <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "Roleplay, Hands-Free Voice Call, Pronunciation Clarity aur Custom Job Goal — sab ek jagah."
              : "Roleplay Chat, Hands-Free Voice Call, Pronunciation Clarity, and Custom Goal Packs — all in one lab."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={scenarioKey}
            onChange={(e) => handleScenarioChange(e.target.value)}
            className="surface-card px-3.5 py-2 rounded-xl text-xs font-semibold focus:outline-none"
          >
            {Object.entries(SCENARIOS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as LearningLevel)}
            className="surface-card px-3.5 py-2 rounded-xl text-xs font-semibold capitalize focus:outline-none"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <select
            aria-label="Practice Duration"
            value={practiceLimitSec === null ? "unlimited" : String(practiceLimitSec)}
            onChange={(e) => handleDurationChange(e.target.value)}
            className="surface-card px-3.5 py-2 rounded-xl text-xs font-semibold focus:outline-none"
          >
            <option value="unlimited">⏱️ Unlimited Time (∞)</option>
            <option value="60">⏱️ 1 Min Goal</option>
            <option value="180">⏱️ 3 Min Goal</option>
            <option value="300">⏱️ 5 Min Goal</option>
            <option value="600">⏱️ 10 Min Goal</option>
            <option value="900">⏱️ 15 Min Goal</option>
            <option value="1800">⏱️ 30 Min Goal</option>
          </select>
        </div>
      </div>

      {/* Mode Switcher Bar */}
      <div className="surface-card inline-flex flex-wrap p-1.5 rounded-xl gap-1">
        {[
          { id: "chat", label: "🎙️ Speaking & Roleplay" },
          { id: "call", label: "🎧 Voice Call (Listen+Speak)" },
          { id: "pronunciation", label: "📖 Reading & Pronunciation" },
          { id: "writing", label: "✍️ Writing Rules Coach" },
          { id: "interviews", label: "💼 12 Interviews & Extempore" },
          { id: "custom", label: "🎯 Custom Goal Pack" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setLabMode(tab.id as typeof labMode)}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
              labMode === tab.id
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* MODE 1 & 2: ROLEPLAY CHAT + HANDS-FREE VOICE CALL */}
      {(labMode === "chat" || labMode === "call") && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 surface-card rounded-2xl flex flex-col h-[540px] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#B7C7BC] dark:border-[#1D4D3A] flex items-center justify-between bg-[#F4F7F4] dark:bg-[#051711]">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#07553B] dark:bg-[#CED46A]" />
                <span className="font-heading font-bold text-sm">
                  {labMode === "call"
                    ? `Voice Call • ${callStateText}`
                    : `AI Coach • ${SCENARIOS[scenarioKey].label}`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (timeGoalReached) {
                      setJamSeconds(0);
                      setTimeGoalReached(false);
                      setJamRunning(true);
                    } else {
                      setJamRunning((r) => !r);
                    }
                  }}
                  title="Start / Pause Practice Timer"
                  className="font-mono text-xs px-2.5 py-1 rounded-lg sub-box inline-flex items-center gap-1.5 hover:border-[#07553B] dark:hover:border-[#CED46A]"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatClock(jamSeconds)}</span>
                  <span className="text-[10px] font-sans font-bold text-[#07553B] dark:text-[#CED46A]">
                    {timeGoalReached ? "↺" : jamRunning ? "❚❚" : "▶"}
                  </span>
                </button>
              </div>
            </div>

            {timeGoalReached && (
              <div className="px-5 py-2 bg-[#CED46A]/35 dark:bg-[#CED46A]/15 border-b border-[#07553B]/20 text-xs font-semibold flex flex-wrap items-center justify-between gap-2 text-[#07553B] dark:text-[#CED46A]">
                <span>
                  🎉 {formatMMSS(practiceLimitSec || 0)} practice goal reached!
                  Want to keep practicing?
                </span>
                <button
                  type="button"
                  onClick={() => handleDurationChange("unlimited")}
                  className="underline font-bold"
                >
                  Switch to Unlimited (∞)
                </button>
              </div>
            )}

            <div ref={streamRef} className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((m, idx) =>
                m.role === "user" ? (
                  <div
                    key={idx}
                    className="ml-auto max-w-[85%] bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] rounded-2xl p-4 text-sm shadow-sm font-medium"
                  >
                    <p className="text-[11px] opacity-85 mb-1 font-bold">You</p>
                    <p className="whitespace-pre-line">{m.content}</p>
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="max-w-[85%] nested-box rounded-2xl p-4 text-sm space-y-1.5"
                  >
                    <div className="flex justify-between items-center gap-3">
                      <span className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]">
                        AI Coach
                      </span>
                      <button
                        onClick={() => speakEnglish(m.content, 1.0)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Listen
                      </button>
                    </div>
                    <p className="whitespace-pre-line">{m.content}</p>
                  </div>
                )
              )}
              {loading && (
                <div className="max-w-[60%] nested-box rounded-2xl p-3 text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  AI Coach is reviewing your fluency...
                </div>
              )}
            </div>

            <div className="p-4 border-t border-[#B7C7BC] dark:border-[#1D4D3A] bg-[#F4F7F4] dark:bg-[#051711] space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {labMode === "call" ? (
                  <button
                    type="button"
                    onClick={callActive ? endVoiceCall : startVoiceCall}
                    className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold shadow-sm ${
                      callActive
                        ? "bg-[#E11D48] text-white mic-pulse"
                        : "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    }`}
                  >
                    {callActive ? (
                      <>
                        <PhoneOff className="w-4 h-4" /> End Voice Call
                      </>
                    ) : (
                      <>
                        <PhoneCall className="w-4 h-4" /> Start Hands-Free Call
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={
                      isListening
                        ? stopVoiceCapture
                        : () => void startVoiceCapture(false)
                    }
                    className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold shadow-sm transition-all ${
                      isListening ? "mic-pulse" : ""
                    }`}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-4 h-4" /> Stop Recording
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4" /> Tap to Speak
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    sendToCoach(SCENARIOS[scenarioKey].sampleReply)
                  }
                  className="sub-box px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#07553B] dark:text-[#CED46A]"
                >
                  ⚡ Try Sample Reply
                </button>

                {audioUrl && (
                  <audio
                    controls
                    src={audioUrl}
                    className="h-9 max-w-[210px] ml-auto"
                  />
                )}
              </div>

              {micStatus && (
                <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">
                  {micStatus}
                </p>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendToCoach(input, callActive);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Speak via mic or type your English sentence here..."
                  className="sub-box flex-1 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-[#07553B] dark:focus:border-[#CED46A]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-sm font-bold disabled:opacity-60"
                >
                  <Send className="w-4 h-4" /> Send
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="surface-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-heading font-bold text-sm inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#07553B] dark:text-[#CED46A]" />
                  Instant Grammar &amp; Fluency Coach
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
                  Score: {feedback.fluencyScore}/100
                </span>
              </div>

              <div className="text-xs space-y-2.5">
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-300 dark:border-rose-400/30 space-y-1">
                  <p className="font-semibold text-[#E11D48] dark:text-[#FB7185]">
                    ❌ Exact Mistake / Avoid:
                  </p>
                  <p>{feedback.avoid}</p>
                  {feedback.mistakeSpot && (
                    <p className="text-[11px] text-[#3E564D] dark:text-[#DCE6E1] pt-0.5">
                      <strong>📍 Where &amp; Why:</strong> {feedback.mistakeSpot}
                    </p>
                  )}
                </div>
                <div className="p-3 rounded-xl bg-[#CED46A]/30 dark:bg-[#CED46A]/10 border border-[#07553B]/30 dark:border-[#CED46A]/35">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
                      ✅ Say Instead:
                    </p>
                    <button
                      onClick={() =>
                        speakEnglish(feedback.betterPhrasing, 0.95)
                      }
                      className="inline-flex items-center gap-1 font-bold text-[#07553B] dark:text-[#CED46A]"
                    >
                      <Play className="w-3 h-3" /> Hear
                    </button>
                  </div>
                  <p className="mt-0.5 font-medium">
                    {feedback.betterPhrasing}
                  </p>
                </div>
                <p className="nested-box text-[#1E3A2F] dark:text-[#DCE6E1] p-3 rounded-xl font-hindi">
                  <strong>हिंदी सलाह (Hindi Tip):</strong> {feedback.hindiTip}
                </p>
                <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">
                  Filler Words Detected: <strong>{feedback.fillerCount ?? 0}</strong>{" "}
                  • Engine: {feedback.provider}
                </p>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-5 space-y-3">
              <h3 className="font-heading font-bold text-sm">
                Suggested Power Connectors
              </h3>
              <div className="flex flex-wrap gap-2 text-xs">
                {CONNECTORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setInput((prev) => `${c}${prev}`)}
                    className="nested-box px-2.5 py-1.5 rounded-lg hover:border-[#07553B] dark:hover:border-[#CED46A] font-medium"
                  >
                    &ldquo;{c.trim()}...&rdquo;
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: PRONUNCIATION & WORD-CLARITY CHECKER */}
      {labMode === "pronunciation" && (
        <div className="max-w-3xl surface-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading font-bold text-lg">
                Pronunciation &amp; Word Clarity Checker ({level})
              </h2>
              <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                {bilingual
                  ? "Sentence ko pehle sunein, phir mic par bolein — har word Green (Clear) ya Amber (Unclear) mark hoga!"
                  : "Listen to the sample sentence first, then speak into your mic — every word is highlighted Green (Clear) or Amber (Review)!"}
              </p>
            </div>
            {spokenDrill && (
              <span className="px-3 py-1 rounded-full bg-[#CED46A] text-[#07553B] text-xs font-extrabold">
                Clarity Score: {clarityPct}%
              </span>
            )}
          </div>

          <div className="nested-box p-5 rounded-2xl space-y-3">
            <div className="flex flex-wrap gap-2 text-lg font-bold leading-relaxed">
              {drillWords.map((word, idx) => {
                const clean = word.toLowerCase().replace(/[^\w]/g, "");
                const matched = spokenDrill.trim() && spokenSet.has(clean);
                return (
                  <span
                    key={idx}
                    className={
                      !spokenDrill.trim()
                        ? ""
                        : matched
                        ? "px-1.5 py-0.5 rounded-lg bg-[#CED46A]/45 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]"
                        : "px-1.5 py-0.5 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                    }
                  >
                    {word}
                  </span>
                );
              })}
            </div>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              💡 Stress Tip: {currentDrill.tip}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => speakEnglish(currentDrill.text, 0.75)}
              className="nested-box px-4 py-2.5 rounded-xl text-xs font-bold"
            >
              🐢 Hear Slow (0.75x)
            </button>
            <button
              onClick={() => speakEnglish(currentDrill.text, 1.0)}
              className="nested-box px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1"
            >
              <Volume2 className="w-4 h-4" /> Hear Normal (1.0x)
            </button>
            <button
              onClick={
                isListening
                  ? stopVoiceCapture
                  : () => void startVoiceCapture(false, true)
              }
              className={`relative px-5 py-2.5 rounded-full bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5 ${
                isListening ? "mic-pulse" : ""
              }`}
            >
              <Mic className="w-4 h-4" />
              {isListening ? "Listening... Tap to Stop" : "Speak Sentence"}
            </button>
            <button
              onClick={() => {
                setDrillIdx((i) => i + 1);
                setSpokenDrill("");
              }}
              className="nested-box px-4 py-2.5 rounded-xl text-xs font-bold ml-auto"
            >
              Next Sentence →
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold">
              What Mic Heard (or type to test clarity):
            </label>
            <input
              type="text"
              value={spokenDrill}
              onChange={(e) => setSpokenDrill(e.target.value)}
              placeholder="Tap 'Speak Sentence' or type here..."
              className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
            />
          </div>
        </div>
      )}

      {/* MODE 4: CUSTOM GOAL / INTERVIEW PACK GENERATOR */}
      {labMode === "custom" && (
        <div className="max-w-3xl space-y-6">
          <form
            onSubmit={handleGenerateCustomPack}
            className="surface-card rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-[#07553B] dark:text-[#CED46A]">
              <Target className="w-5 h-5" />
              <h2 className="font-heading font-bold text-lg">
                Custom Job Role / Interview Pack Generator
              </h2>
            </div>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? 'Apna exact job role ya speaking goal likhein (e.g., "B.Tech Fresher Software Interview", "Bank PO GD", "Sales Manager") — AI turant 5 custom sawal aur 5 power phrases banayega!'
                : 'Enter your exact job role or speaking goal (e.g., "B.Tech Fresher Software Interview", "Product Manager", "Client Pitch") — AI will generate 5 tailored questions and 5 power phrases!'}
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                required
                value={customGoal}
                onChange={(e) => setCustomGoal(e.target.value)}
                placeholder="Enter your job role, exam, or speaking situation..."
                className="nested-box flex-1 px-4 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
              />
              <button
                type="submit"
                disabled={customLoading}
                className="px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold disabled:opacity-60"
              >
                {customLoading ? "Generating Pack..." : "Generate Custom Pack →"}
              </button>
            </div>
          </form>

          {customPack && (
            <div className="surface-card-featured rounded-2xl p-6 space-y-5">
              <h3 className="font-heading font-bold text-lg">
                {customPack.title}
              </h3>

              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                  5 Tailored Questions (Click any question to practice in Roleplay Chat):
                </p>
                {customPack.questions.map((q, idx) => (
                  <div
                    key={idx}
                    className="nested-box p-3.5 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <span className="font-medium">
                      {idx + 1}. {q}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMessages([{ role: "assistant", content: q }]);
                        setLabMode("chat");
                        speakEnglish(q, 1.0);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold shrink-0"
                    >
                      Practice Now →
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                  5 Power Phrases to Use:
                </p>
                {customPack.phrases.map((p, idx) => (
                  <div
                    key={idx}
                    className="nested-box p-3.5 rounded-xl flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <p className="font-bold text-sm inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#07553B] dark:text-[#CED46A] shrink-0" />
                        &ldquo;{p.english}&rdquo;
                      </p>
                      {p.meaning && (
                        <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                          {p.meaning}
                        </p>
                      )}
                      {bilingual && p.hindi && (
                        <p className="font-hindi text-[#07553B] dark:text-[#CED46A]">
                          {p.hindi}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(p.english, 0.95)}
                      className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] shrink-0"
                    >
                      🔊 Hear
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {/* MODE 5: 12 REAL MOCK INTERVIEWS & EXTEMPORE WORD CHAIN */}
      {labMode === "interviews" && <MockInterviewStudio />}

      {/* MODE 6: WRITING RULES COACH */}
      {labMode === "writing" && <WritingCoachPanel />}
    </div>
  );
}

export default function PracticeLabPage() {
  return (
    <Suspense fallback={<div className="surface-card rounded-2xl p-8 text-sm">Loading Practice Lab...</div>}>
      <PracticeLabInner />
    </Suspense>
  );
}
