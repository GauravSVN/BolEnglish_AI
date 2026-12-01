"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Volume2, Send, Play, Clock, Sparkles } from "lucide-react";
import { LearningLevel } from "@/types/learning";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

interface CoachFeedback {
  avoid: string;
  betterPhrasing: string;
  hindiTip: string;
  fluencyScore: number;
  provider: string;
}

const SCENARIOS: Record<
  string,
  { label: string; level: LearningLevel; opener: string; sampleReply: string }
> = {
  intro: {
    label: "Self-Introduction (Beginner)",
    level: "beginner",
    opener: "Hello! Let us practice introducing yourself. What is your name and where are you from?",
    sampleReply: "Myself Rohan and I am from Indore.",
  },
  interview: {
    label: "Job Interview (Intermediate)",
    level: "intermediate",
    opener: "Welcome! Tell me about yourself and one challenge you solved recently.",
    sampleReply: "I am having 2 years experience in sales, and yesterday I solved a client issue.",
  },
  meeting: {
    label: "Office Meeting (Advanced)",
    level: "advanced",
    opener: "Our client wants delivery two weeks earlier. How would you diplomatically push back?",
    sampleReply: "I appreciate the urgency; however, if we move the deadline up, we should prioritize core features first.",
  },
  jam: {
    label: "60-Sec Timed JAM",
    level: "intermediate",
    opener: 'Your 60-second topic is: "Is AI helpful for students?" Tap the mic and speak freely!',
    sampleReply: "In my opinion, AI helps students practice speaking without hesitation every day.",
  },
};

const CONNECTORS = [
  "In my opinion, ",
  "To be honest, ",
  "On the other hand, ",
  "As a result, ",
  "For example, ",
];

export default function PracticeLabPage() {
  const { bilingual, recordPracticeSession } = useApp();
  const [scenarioKey, setScenarioKey] = useState("interview");
  const [level, setLevel] = useState<LearningLevel>("intermediate");
  const [messages, setMessages] = useState<ChatTurn[]>([
    { role: "assistant", content: SCENARIOS.interview.opener },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<CoachFeedback>({
    avoid: "I am having 2 years experience.",
    betterPhrasing: "I have 2 years of experience.",
    hindiTip: "Experience ya possession batate waqt 'am having' nahi, simple 'have' use karein.",
    fluencyScore: 82,
    provider: "ready",
  });

  // Voice STT + MediaRecorder Self-Playback
  const [isListening, setIsListening] = useState(false);
  const [micStatus, setMicStatus] = useState<string>("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [jamSeconds, setJamSeconds] = useState(0);
  const [jamRunning, setJamRunning] = useState(false);

  const recognitionRef = useRef<unknown>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!jamRunning) return;
    const timer = setInterval(() => {
      setJamSeconds((s) => {
        if (s >= 60) {
          setJamRunning(false);
          return 60;
        }
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [jamRunning]);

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
    setJamRunning(key === "jam");
  };

  const sendToCoach = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const updated: ChatTurn[] = [...messages, { role: "user", content: trimmed }];
    setMessages(updated);
    setInput("");
    setLoading(true);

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
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "Great effort! Keep speaking." },
      ]);
      setFeedback({
        avoid: data.avoid || "None",
        betterPhrasing: data.betterPhrasing || trimmed,
        hindiTip: data.hindiTip || "Keep practicing daily!",
        fluencyScore: data.fluencyScore || 85,
        provider: data.provider || "built-in-coach",
      });
      speakEnglish(data.reply, 1.0);
      recordPracticeSession(
        SCENARIOS[scenarioKey].label,
        level,
        data.betterPhrasing || trimmed,
        Math.max(30, jamSeconds)
      );
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I heard you! Could you explain that in one more sentence?" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const startVoiceCapture = async () => {
    setMicStatus("");
    if (typeof window === "undefined") return;

    // 1. Self-recording playback via MediaRecorder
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
    } catch {
      setMicStatus("Mic permission blocked or unavailable — you can still type below.");
    }

    // 2. Web Speech API SpeechRecognition
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (SpeechRec) {
      const recognition = new SpeechRec();
      recognition.lang = "en-IN";
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };
      recognition.onerror = () => {
        setIsListening(false);
      };
      recognition.onend = () => {
        setIsListening(false);
      };
      recognition.start();
      recognitionRef.current = recognition;
    } else {
      setMicStatus("Browser SpeechRecognition unavailable — recording audio for self-playback; type text to chat.");
    }

    setIsListening(true);
    setJamRunning(true);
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
    if (rec?.stop) {
      rec.stop();
    }
  };

  const formatClock = (sec: number) =>
    `00:${String(sec).padStart(2, "0")} / 01:00`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            AI Speaking Partner &amp; Practice Lab
          </h1>
          <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            Mic se bolein, apni recording khud sunein, aur instant grammar + Hindi tips paayein.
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
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Conversation Stream */}
        <div className="lg:col-span-8 surface-card rounded-2xl flex flex-col h-[540px] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#B7C7BC] dark:border-[#1D4D3A] flex items-center justify-between bg-[#F4F7F4] dark:bg-[#051711]">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#07553B] dark:bg-[#CED46A]" />
              <span className="font-heading font-bold text-sm">
                AI Coach • {SCENARIOS[scenarioKey].label}
              </span>
            </div>
            <span className="font-mono text-xs px-2.5 py-1 rounded-lg sub-box inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {formatClock(jamSeconds)}
            </span>
          </div>

          <div ref={streamRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, idx) =>
              m.role === "user" ? (
                <div
                  key={idx}
                  className="ml-auto max-w-[85%] bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] rounded-2xl p-4 text-sm shadow-sm font-medium"
                >
                  <p className="text-[11px] opacity-85 mb-1 font-bold">You</p>
                  <p>{m.content}</p>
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
                  <p>{m.content}</p>
                </div>
              )
            )}
            {loading && (
              <div className="max-w-[60%] nested-box rounded-2xl p-3 text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                AI Coach is reviewing your fluency...
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="p-4 border-t border-[#B7C7BC] dark:border-[#1D4D3A] bg-[#F4F7F4] dark:bg-[#051711] space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={isListening ? stopVoiceCapture : startVoiceCapture}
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

              <button
                type="button"
                onClick={() => sendToCoach(SCENARIOS[scenarioKey].sampleReply)}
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
                sendToCoach(input);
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

        {/* Live Feedback & Phrase Helper */}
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
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-300 dark:border-rose-400/30">
                <p className="font-semibold text-[#E11D48] dark:text-[#FB7185]">
                  ❌ Avoid Saying:
                </p>
                <p className="mt-0.5">{feedback.avoid}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#CED46A]/30 dark:bg-[#CED46A]/10 border border-[#07553B]/30 dark:border-[#CED46A]/35">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-[#07553B] dark:text-[#CED46A]">
                    ✅ Say Instead:
                  </p>
                  <button
                    onClick={() => speakEnglish(feedback.betterPhrasing, 0.95)}
                    className="inline-flex items-center gap-1 font-bold text-[#07553B] dark:text-[#CED46A]"
                  >
                    <Play className="w-3 h-3" /> Hear
                  </button>
                </div>
                <p className="mt-0.5 font-medium">{feedback.betterPhrasing}</p>
              </div>
              {bilingual && (
                <p className="nested-box text-[#1E3A2F] dark:text-[#DCE6E1] p-3 rounded-xl font-hindi">
                  <strong>Hindi Tip:</strong> {feedback.hindiTip}
                </p>
              )}
              <p className="text-[10px] text-[#3E564D] dark:text-[#9EB5AB]">
                Coach Engine: {feedback.provider}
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
    </div>
  );
}
