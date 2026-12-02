"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  GameScoreEntry,
  LearningLevel,
  StudentState,
  UserProfileDetails,
} from "@/types/learning";
import { createClient } from "@/lib/supabase/client";

const STORAGE_PREFIX = "bolenglish_student_state_v2";
const THEME_KEY = "bolenglish_theme";
const BILINGUAL_KEY = "bolenglish_bilingual";

const DEFAULT_STATE: StudentState = {
  name: "Rahul",
  assignedLevel: "intermediate",
  streakDays: 7,
  xpPoints: 140,
  completedLessons: ["beg-day-1", "int-day-1"],
  masteredCards: ["fc-1"],
  savedPhrases: ["fc-3", "fc-6"],
  dailyChecklist: {
    lesson: true,
    vocab: true,
    speaking: false,
  },
  practiceMinutesToday: 10,
  recentFeedback: [
    {
      id: "rf-1",
      mode: "Job Interview Roleplay",
      summary:
        'Replace "I am having 2 years experience" with "I have 2 years of experience."',
      date: "Today",
    },
  ],
};

interface AppContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  bilingual: boolean;
  toggleBilingual: () => void;
  student: StudentState;
  userEmail: string | null;
  setAssignedLevel: (level: LearningLevel) => void;
  completeLesson: (lessonId: string, level: LearningLevel, score: number) => void;
  toggleMasterCard: (cardId: string) => void;
  toggleSavePhrase: (cardId: string) => void;
  toggleChecklistItem: (key: "lesson" | "vocab" | "speaking") => void;
  recordPracticeSession: (
    mode: string,
    level: LearningLevel,
    summary: string,
    seconds: number
  ) => void;
  saveGameResult: (entry: GameScoreEntry) => void;
  refreshSession: () => Promise<void>;
  applyAuthenticatedUser: (email: string, state: StudentState) => void;
  updateProfile: (name: string, profile: UserProfileDetails) => void;
  signOutUser: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function getStorageKey(email: string | null) {
  return `${STORAGE_PREFIX}_${email ? email.toLowerCase() : "guest"}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [bilingual, setBilingual] = useState(true);
  const [student, setStudent] = useState<StudentState>(DEFAULT_STATE);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const loadLocalGuestState = useCallback(() => {
    const savedState = localStorage.getItem(getStorageKey(null));
    if (savedState) {
      try {
        setStudent({ ...DEFAULT_STATE, ...JSON.parse(savedState) });
        return;
      } catch {
        // ignore invalid json
      }
    }
    setStudent(DEFAULT_STATE);
  }, []);

  const refreshSession = useCallback(async () => {
    const supabase = createClient();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        const email = data.user.email ?? null;
        setUserEmail(email);
        const displayName =
          (data.user.user_metadata?.full_name as string | undefined) ||
          email?.split("@")[0] ||
          "Learner";
        const saved = localStorage.getItem(getStorageKey(email));
        if (saved) {
          try {
            setStudent({ ...DEFAULT_STATE, ...JSON.parse(saved), name: displayName });
            return;
          } catch {
            // fallback
          }
        }
        setStudent((prev) => ({ ...prev, name: displayName }));
        return;
      }
    }

    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.user?.email) {
          setUserEmail(data.user.email);
          if (data.studentState) {
            const merged = { ...DEFAULT_STATE, ...data.studentState };
            setStudent(merged);
            localStorage.setItem(
              getStorageKey(data.user.email),
              JSON.stringify(merged)
            );
          } else {
            const cached = localStorage.getItem(getStorageKey(data.user.email));
            if (cached) {
              try {
                setStudent({ ...DEFAULT_STATE, ...JSON.parse(cached) });
                return;
              } catch {
                // fallback to name from verified session
              }
            }
            setStudent({
              ...DEFAULT_STATE,
              name: data.user.name || data.user.email.split("@")[0] || "Learner",
            });
          }
          return;
        }
      }
    } catch {
      // ignore offline
    }

    setUserEmail(null);
    loadLocalGuestState();
  }, [loadLocalGuestState]);

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }

    const savedBi = localStorage.getItem(BILINGUAL_KEY);
    if (savedBi === "false") setBilingual(false);

    void refreshSession();
  }, [refreshSession]);

  const persistStudent = (next: StudentState) => {
    setStudent(next);
    localStorage.setItem(getStorageKey(userEmail), JSON.stringify(next));
    if (userEmail && !createClient()) {
      void fetch("/api/auth/me", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentState: next }),
      }).catch(() => {});
    }
  };

  const applyAuthenticatedUser = (email: string, state: StudentState) => {
    setUserEmail(email);
    setStudent(state);
    localStorage.setItem(getStorageKey(email), JSON.stringify(state));
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem(THEME_KEY, next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const toggleBilingual = () => {
    const next = !bilingual;
    setBilingual(next);
    localStorage.setItem(BILINGUAL_KEY, String(next));
  };

  const setAssignedLevel = async (level: LearningLevel) => {
    persistStudent({ ...student, assignedLevel: level });
    const supabase = createClient();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        await supabase
          .from("profiles")
          .update({ assigned_level: level })
          .eq("id", data.user.id);
      }
    }
  };

  const completeLesson = async (
    lessonId: string,
    level: LearningLevel,
    score: number
  ) => {
    const already = student.completedLessons.includes(lessonId);
    const nextLessons = already
      ? student.completedLessons
      : [...student.completedLessons, lessonId];
    const nextXp = already ? student.xpPoints : student.xpPoints + 25;
    persistStudent({
      ...student,
      completedLessons: nextLessons,
      xpPoints: nextXp,
      dailyChecklist: { ...student.dailyChecklist, lesson: true },
    });

    const supabase = createClient();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        await supabase.from("lesson_progress").upsert({
          user_id: data.user.id,
          lesson_id: lessonId,
          level,
          quiz_score: score,
        });
      }
    }
  };

  const toggleMasterCard = async (cardId: string) => {
    const exists = student.masteredCards.includes(cardId);
    const nextCards = exists
      ? student.masteredCards.filter((id) => id !== cardId)
      : [...student.masteredCards, cardId];
    persistStudent({
      ...student,
      masteredCards: nextCards,
      xpPoints: exists ? student.xpPoints : student.xpPoints + 10,
      dailyChecklist: { ...student.dailyChecklist, vocab: true },
    });

    const supabase = createClient();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        await supabase.from("user_vocab_progress").upsert({
          user_id: data.user.id,
          card_id: cardId,
          mastered: !exists,
        });
      }
    }
  };

  const toggleSavePhrase = async (cardId: string) => {
    const exists = student.savedPhrases.includes(cardId);
    const nextSaved = exists
      ? student.savedPhrases.filter((id) => id !== cardId)
      : [...student.savedPhrases, cardId];
    persistStudent({ ...student, savedPhrases: nextSaved });

    const supabase = createClient();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        await supabase.from("user_vocab_progress").upsert({
          user_id: data.user.id,
          card_id: cardId,
          saved: !exists,
        });
      }
    }
  };

  const toggleChecklistItem = (key: "lesson" | "vocab" | "speaking") => {
    persistStudent({
      ...student,
      dailyChecklist: {
        ...student.dailyChecklist,
        [key]: !student.dailyChecklist[key],
      },
    });
  };

  const recordPracticeSession = async (
    mode: string,
    level: LearningLevel,
    summary: string,
    seconds: number
  ) => {
    const addedMin = Math.max(1, Math.round(seconds / 60));
    const entry = {
      id: `rf-${Date.now()}`,
      mode,
      summary,
      date: "Just now",
    };
    persistStudent({
      ...student,
      xpPoints: student.xpPoints + 15,
      practiceMinutesToday: student.practiceMinutesToday + addedMin,
      dailyChecklist: { ...student.dailyChecklist, speaking: true },
      recentFeedback: [entry, ...student.recentFeedback].slice(0, 5),
    });

    const supabase = createClient();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        await supabase.from("practice_sessions").insert({
          user_id: data.user.id,
          mode,
          level,
          duration_seconds: seconds,
          ai_feedback_summary: summary,
        });
      }
    }
  };

  const saveGameResult = (entry: GameScoreEntry) => {
    const feedbackItem = {
      id: entry.id,
      mode: `Fun Test (${entry.level}): ${entry.gameTitle}`,
      summary: `Scored ${entry.totalMarks}/${entry.maxMarks} (${entry.grade})`,
      date: "Just now",
    };
    const nextHistory = [entry, ...(student.gameHistory || [])].slice(0, 50);
    persistStudent({
      ...student,
      xpPoints: student.xpPoints + 20,
      practiceMinutesToday: student.practiceMinutesToday + 3,
      dailyChecklist: { ...student.dailyChecklist, speaking: true },
      recentFeedback: [feedbackItem, ...student.recentFeedback].slice(0, 5),
      gameHistory: nextHistory,
    });
  };

  const updateProfile = (name: string, profile: UserProfileDetails) => {
    const cleanName = name.trim() || student.name;
    persistStudent({
      ...student,
      name: cleanName,
      profile,
    });
  };

  const signOutUser = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    await fetch("/api/auth/me", { method: "DELETE" }).catch(() => {});
    setUserEmail(null);
    loadLocalGuestState();
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        bilingual,
        toggleBilingual,
        student,
        userEmail,
        setAssignedLevel,
        completeLesson,
        toggleMasterCard,
        toggleSavePhrase,
        toggleChecklistItem,
        recordPracticeSession,
        saveGameResult,
        refreshSession,
        applyAuthenticatedUser,
        updateProfile,
        signOutUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
