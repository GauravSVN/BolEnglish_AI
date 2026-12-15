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
import { getLocalDateKey } from "@/data/vocabulary";

const STORAGE_PREFIX = "bolenglish_student_state_v2";
const THEME_KEY = "bolenglish_theme";
const BILINGUAL_KEY = "bolenglish_bilingual";

function diffCalendarDays(prevKey: string, todayKey: string): number {
  const p = prevKey.split("-").map(Number);
  const t = todayKey.split("-").map(Number);
  if (p.length !== 3 || t.length !== 3) return 0;
  const prevMs = Date.UTC(p[0], p[1] - 1, p[2]);
  const todayMs = Date.UTC(t[0], t[1] - 1, t[2]);
  return Math.round((todayMs - prevMs) / 86_400_000);
}

function applyDailyStreak(
  state: StudentState,
  todayKey = getLocalDateKey()
): { state: StudentState; changed: boolean } {
  if (!state.lastActiveDate) {
    // First real date-tracked day (do not preserve old dummy 7-day seed)
    const isLegacyDummy =
      state.streakDays === 7 &&
      state.xpPoints === 140 &&
      state.completedLessons.length <= 2;
    return {
      state: {
        ...state,
        streakDays: isLegacyDummy ? 1 : Math.max(1, state.streakDays || 1),
        lastActiveDate: todayKey,
      },
      changed: true,
    };
  }

  const diff = diffCalendarDays(state.lastActiveDate, todayKey);
  if (diff <= 0) {
    return { state, changed: false };
  }

  // Next consecutive day -> +1 streak; missed day(s) -> reset to 1
  const nextStreak = diff === 1 ? (state.streakDays || 0) + 1 : 1;
  return {
    state: {
      ...state,
      streakDays: nextStreak,
      lastActiveDate: todayKey,
      practiceMinutesToday: 0,
      dailyChecklist: {
        lesson: false,
        vocab: false,
        speaking: false,
      },
    },
    changed: true,
  };
}

const DEFAULT_STATE: StudentState = {
  name: "Learner",
  assignedLevel: "beginner",
  streakDays: 1,
  lastActiveDate: "",
  xpPoints: 0,
  completedLessons: [],
  masteredCards: [],
  savedPhrases: [],
  dailyChecklist: {
    lesson: false,
    vocab: false,
    speaking: false,
  },
  practiceMinutesToday: 0,
  recentFeedback: [],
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

function pickFresherState(a: StudentState, b: StudentState): StudentState {
  if (!a.lastActiveDate) return b;
  if (!b.lastActiveDate) return a;
  const diff = diffCalendarDays(b.lastActiveDate, a.lastActiveDate);
  if (diff > 0) return a;
  if (diff < 0) return b;
  return (b.streakDays || 0) > (a.streakDays || 0) || (b.xpPoints || 0) > (a.xpPoints || 0)
    ? b
    : a;
}

function getStorageKey(email: string | null) {
  return `${STORAGE_PREFIX}_${email ? email.toLowerCase() : "guest"}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [bilingual, setBilingual] = useState(true);
  const [student, setStudent] = useState<StudentState>(DEFAULT_STATE);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const loadLocalGuestState = useCallback(() => {
    const todayKey = getLocalDateKey();
    const savedState = localStorage.getItem(getStorageKey(null));
    if (savedState) {
      try {
        const parsed = { ...DEFAULT_STATE, ...JSON.parse(savedState) } as StudentState;
        const { state: synced, changed } = applyDailyStreak(parsed, todayKey);
        setStudent(synced);
        if (changed) {
          localStorage.setItem(getStorageKey(null), JSON.stringify(synced));
        }
        return;
      } catch {
        // ignore invalid json
      }
    }
    const fresh: StudentState = { ...DEFAULT_STATE, lastActiveDate: todayKey };
    localStorage.setItem(getStorageKey(null), JSON.stringify(fresh));
    setStudent(fresh);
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
          const todayKey = getLocalDateKey();
          let localCached: StudentState | null = null;
          try {
            const rawLocal = localStorage.getItem(getStorageKey(data.user.email));
            if (rawLocal) {
              localCached = { ...DEFAULT_STATE, ...JSON.parse(rawLocal) } as StudentState;
            }
          } catch {
            localCached = null;
          }

          if (data.studentState || localCached) {
            const serverMerged = data.studentState
              ? ({ ...DEFAULT_STATE, ...data.studentState } as StudentState)
              : null;
            const bestState =
              serverMerged && localCached
                ? pickFresherState(serverMerged, localCached)
                : serverMerged || (localCached as StudentState);
            const { state: synced, changed } = applyDailyStreak(bestState, todayKey);
            setStudent(synced);
            localStorage.setItem(
              getStorageKey(data.user.email),
              JSON.stringify(synced)
            );
            if (changed || !serverMerged || bestState === localCached) {
              void fetch("/api/auth/me", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ studentState: synced }),
              }).catch(() => {});
            }
          } else {
            setStudent({
              ...DEFAULT_STATE,
              name: data.user.name || data.user.email.split("@")[0] || "Learner",
              lastActiveDate: todayKey,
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

  // Automatically increment streak when date rolls over while app stays open or wakes up
  useEffect(() => {
    const syncStreakOnRollover = () => {
      const todayKey = getLocalDateKey();
      setStudent((prev) => {
        const { state: synced, changed } = applyDailyStreak(prev, todayKey);
        if (!changed) return prev;
        try {
          localStorage.setItem(getStorageKey(userEmail), JSON.stringify(synced));
        } catch {
          // ignore
        }
        if (userEmail && !createClient()) {
          void fetch("/api/auth/me", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ studentState: synced }),
          }).catch(() => {});
        }
        return synced;
      });
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") syncStreakOnRollover();
    };
    window.addEventListener("focus", syncStreakOnRollover);
    document.addEventListener("visibilitychange", handleVisibility);
    const timer = setInterval(syncStreakOnRollover, 60_000);
    return () => {
      window.removeEventListener("focus", syncStreakOnRollover);
      document.removeEventListener("visibilitychange", handleVisibility);
      clearInterval(timer);
    };
  }, [userEmail]);

  const persistStudent = (next: StudentState) => {
    const { state: synced } = applyDailyStreak(next, getLocalDateKey());
    setStudent(synced);
    localStorage.setItem(getStorageKey(userEmail), JSON.stringify(synced));
    if (userEmail && !createClient()) {
      void fetch("/api/auth/me", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentState: synced }),
      }).catch(() => {});
    }
  };

  const applyAuthenticatedUser = (email: string, state: StudentState) => {
    const { state: synced, changed } = applyDailyStreak(state, getLocalDateKey());
    setUserEmail(email);
    setStudent(synced);
    localStorage.setItem(getStorageKey(email), JSON.stringify(synced));
    if (changed && !createClient()) {
      void fetch("/api/auth/me", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentState: synced }),
      }).catch(() => {});
    }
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
