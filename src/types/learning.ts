export type LearningLevel = "beginner" | "intermediate" | "advanced";

export interface BilingualSentence {
  english: string;
  hindi: string;
  phonetic: string;
  note?: string;
}

export interface LessonQuizQuestion {
  id: string;
  question: string;
  hindiPrompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonItem {
  id: string;
  level: LearningLevel;
  dayNumber: number;
  title: string;
  durationMinutes: number;
  hindiSummary: string;
  focusSkill: string;
  grammarTip: string;
  shadowingLines: BilingualSentence[];
  quiz: LessonQuizQuestion[];
}

export interface FlashcardItem {
  id: string;
  level: LearningLevel;
  category: string;
  phrase: string;
  phonetic: string;
  meaning: string;
  hindiMeaning: string;
  example: string;
  usageTip: string;
}

export interface MistakeFixItem {
  id: string;
  level: LearningLevel;
  wrong: string;
  natural: string;
  englishExplanation?: string;
  hindiExplanation: string;
}

export interface LevelTestQuestion {
  id: string;
  question: string;
  hindi: string;
  options: {
    text: string;
    englishText?: string;
    points: number;
  }[];
}

export interface UserProfileDetails {
  role: string;
  motive: string;
  challenge: string;
  bio: string;
  dailyMinutesGoal: number;
  completedOnboarding: boolean;
  avatarUrl?: string;
}

export interface GameScoreEntry {
  id: string;
  gameType: FunGameType;
  gameTitle: string;
  level: LearningLevel;
  totalMarks: number;
  maxMarks: number;
  percentage: number;
  grade: string;
  overallFeedback: string;
  results: FunTestEvaluatedItem[];
  createdAt: string;
  playerName: string;
}

export interface StudentState {
  name: string;
  assignedLevel: LearningLevel;
  streakDays: number;
  lastActiveDate?: string;
  xpPoints: number;
  completedLessons: string[];
  masteredCards: string[];
  savedPhrases: string[];
  dailyChecklist: {
    lesson: boolean;
    vocab: boolean;
    speaking: boolean;
  };
  practiceMinutesToday: number;
  recentFeedback: {
    id: string;
    mode: string;
    summary: string;
    date: string;
  }[];
  gameHistory?: GameScoreEntry[];
  profile?: UserProfileDetails;
}

export type FunGameType =
  | "sentence-scramble"
  | "hindi-word-write"
  | "hindi-translate"
  | "mistake-rewriter"
  | "vocab-context"
  | "fill-blanks"
  | "situation-reply"
  | "spot-error"
  | "listen-type"
  | "daily-jam";

export interface DialogueLine {
  speaker: "A" | "B";
  name: string;
  english: string;
  hindi: string;
}

export interface DialogueScenario {
  id: string;
  level: LearningLevel;
  title: string;
  setting: string;
  hindiSummary: string;
  lines: DialogueLine[];
  comprehension: {
    question: string;
    options: string[];
    correctIndex: number;
  };
}

export interface ScrambleChip {
  word: string;
  hindi: string;
}

export interface FunTestChallenge {
  id: string;
  gameType: FunGameType;
  level: LearningLevel;
  prompt: string;
  englishPrompt?: string;
  hindiHint: string;
  chips?: string[];
  scrambleChips?: ScrambleChip[];
  options?: string[];
  audioText?: string;
  expectedAnswer: string;
  explanation: string;
}

export interface FunTestEvaluatedItem {
  id: string;
  prompt: string;
  userAnswer: string;
  isCorrect: boolean;
  marksAwarded: number;
  maxMarks: number;
  correctAnswer: string;
  mistakeExplanation: string;
  hindiTip: string;
}
