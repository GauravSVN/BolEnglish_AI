"use client";

import { Suspense, useEffect, useState, use } from "react";
import Link from "next/link";
import { notFound, useSearchParams } from "next/navigation";
import { CheckCircle2, Sparkles } from "lucide-react";
import { LESSONS, LEVEL_METADATA } from "@/data/curriculum";
import { DIALOGUES } from "@/data/dialogues";
import { ALL_46_TOPICS } from "@/data/pdf-topics";
import { LearningLevel } from "@/types/learning";
import { LevelBadge } from "@/components/LevelBadge";
import { ShadowingPlayer } from "@/components/ShadowingPlayer";
import { DialoguePractice } from "@/components/DialoguePractice";
import { StorytellingStudio } from "@/components/StorytellingStudio";
import { MasteryTopicHub } from "@/components/MasteryTopicHub";
import { STORY_PASSAGES } from "@/data/pdf-stories-interviews";
import { useApp } from "@/context/AppContext";

const VALID_LEVELS: LearningLevel[] = ["beginner", "intermediate", "advanced"];

type CourseTab = "topics" | "lessons" | "dialogues" | "stories";

function CourseLevelInner({ level }: { level: LearningLevel }) {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as CourseTab | null;
  const topicParam = searchParams.get("topic") || undefined;

  const { bilingual, student, completeLesson } = useApp();
  const trackLessons = LESSONS.filter((l) => l.level === level);
  const trackDialogues = DIALOGUES.filter((d) => d.level === level);
  const levelTopicsCount = ALL_46_TOPICS.filter((t) => t.level === level).length;
  const [courseMode, setCourseMode] = useState<CourseTab>(
    tabParam && ["topics", "lessons", "dialogues", "stories"].includes(tabParam)
      ? tabParam
      : "topics"
  );
  const [selectedId, setSelectedId] = useState(trackLessons[0]?.id ?? "");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (tabParam && ["topics", "lessons", "dialogues", "stories"].includes(tabParam)) {
      setCourseMode(tabParam);
    } else if (topicParam) {
      setCourseMode("topics");
    }
  }, [tabParam, topicParam]);

  const activeLesson =
    trackLessons.find((l) => l.id === selectedId) ?? trackLessons[0];

  const selectLesson = (id: string) => {
    setSelectedId(id);
    setAnswers({});
    setQuizSubmitted(false);
  };

  const handleSubmitQuiz = () => {
    if (!activeLesson) return;
    const correctCount = activeLesson.quiz.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const pct = Math.round((correctCount / activeLesson.quiz.length) * 100);
    setQuizSubmitted(true);
    completeLesson(activeLesson.id, level, pct);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <LevelBadge level={level} suffix={LEVEL_METADATA[level].title} />
          <h1 className="font-heading text-2xl sm:text-3xl font-bold mt-2">
            Structured Daily Path (15 Min/Day)
          </h1>
          <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {LEVEL_METADATA[level].problemSolved}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <div className="surface-card inline-flex flex-wrap p-1.5 rounded-xl gap-1">
            <button
              onClick={() => setCourseMode("topics")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                courseMode === "topics"
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              Syllabus Topics ({levelTopicsCount})
            </button>
            <button
              onClick={() => setCourseMode("lessons")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                courseMode === "lessons"
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              Daily Path ({trackLessons.length})
            </button>
            <button
              onClick={() => setCourseMode("dialogues")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                courseMode === "dialogues"
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              Dialogues ({trackDialogues.length})
            </button>
            <button
              onClick={() => setCourseMode("stories")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                courseMode === "stories"
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              Stories ({STORY_PASSAGES.length})
            </button>
          </div>

          <div className="surface-card inline-flex p-1.5 rounded-xl gap-1">
            {VALID_LEVELS.map((lvl) => (
              <Link
                key={lvl}
                href={`/courses/${lvl}`}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize ${
                  lvl === level
                    ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                    : "text-[#3E564D] dark:text-[#9EB5AB]"
                }`}
              >
                {lvl}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {courseMode === "topics" ? (
        <MasteryTopicHub lockedLevel={level} initialTopicId={topicParam} />
      ) : courseMode === "dialogues" ? (
        <DialoguePractice dialogues={trackDialogues} />
      ) : courseMode === "stories" ? (
        <StorytellingStudio />
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start min-w-0">
        {/* Left: Day List */}
        <div className="lg:col-span-4 space-y-3 min-w-0 w-full">
          {trackLessons.map((lesson) => {
            const isSelected = lesson.id === activeLesson.id;
            const isDone = student.completedLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                onClick={() => selectLesson(lesson.id)}
                className={`w-full text-left rounded-2xl p-4 flex items-center justify-between gap-3 transition-all ${
                  isSelected ? "surface-card-featured" : "surface-card"
                }`}
              >
                <div>
                  <p className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]">
                    Day 0{lesson.dayNumber} • {lesson.durationMinutes} min • {lesson.focusSkill}
                  </p>
                  <p className="font-heading font-bold text-sm mt-0.5">
                    {lesson.title}
                  </p>
                </div>
                <span className="text-xs font-bold shrink-0 text-[#07553B] dark:text-[#CED46A]">
                  {isDone ? "✓ Done" : "Open"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Active Lesson Content */}
        {activeLesson && (
          <div className="lg:col-span-8 space-y-6 min-w-0 w-full">
            <div className="surface-card rounded-2xl p-6 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                    Day 0{activeLesson.dayNumber} • {activeLesson.focusSkill}
                  </span>
                  {student.completedLessons.includes(activeLesson.id) && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                      <CheckCircle2 className="w-4 h-4" /> Completed (+25 XP)
                    </span>
                  )}
                </div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold">
                  {activeLesson.title}
                </h2>
                {bilingual && (
                  <p className="text-sm font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    {activeLesson.hindiSummary}
                  </p>
                )}
              </div>

              <div className="bg-[#CED46A]/25 dark:bg-[#CED46A]/10 border border-[#07553B]/25 dark:border-[#CED46A]/35 rounded-xl p-4 text-xs sm:text-sm">
                <strong className="text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1">
                  <Sparkles className="w-4 h-4" /> Speaking Grammar Tip:
                </strong>{" "}
                {activeLesson.grammarTip}
              </div>

              <ShadowingPlayer lines={activeLesson.shadowingLines} />
            </div>

            {/* Quick Lesson Quiz */}
            <div className="surface-card rounded-2xl p-6 space-y-5">
              <h3 className="font-heading font-bold text-lg">
                Quick Check Quiz (Unlock Day Completion)
              </h3>
              <div className="space-y-4">
                {activeLesson.quiz.map((q, idx) => (
                  <div key={q.id} className="nested-box rounded-xl p-4 space-y-2.5">
                    <p className="font-semibold text-sm">
                      {idx + 1}. {q.question}
                    </p>
                    {bilingual && (
                      <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                        {q.hindiPrompt}
                      </p>
                    )}
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const chosen = answers[q.id] === optIdx;
                        const isCorrect = q.correctIndex === optIdx;
                        let borderCls = "sub-box";
                        if (quizSubmitted && isCorrect) {
                          borderCls =
                            "bg-[#CED46A]/45 border-2 border-[#07553B] dark:bg-[#CED46A]/20 dark:border-[#CED46A]";
                        } else if (quizSubmitted && chosen && !isCorrect) {
                          borderCls =
                            "bg-rose-50 dark:bg-rose-500/15 border border-rose-400";
                        } else if (chosen) {
                          borderCls =
                            "sub-box border-2 border-[#07553B] dark:border-[#CED46A]";
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() =>
                              !quizSubmitted &&
                              setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium ${borderCls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-xs text-[#07553B] dark:text-[#CED46A] font-semibold pt-1">
                        💡 {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-sm font-bold"
                >
                  {quizSubmitted ? "Completed ✓" : "Submit Quiz & Complete Day"}
                </button>
                <Link
                  href="/practice-lab"
                  className="px-4 py-2.5 rounded-xl nested-box text-xs font-bold text-[#07553B] dark:text-[#CED46A]"
                >
                  Speak This in AI Practice Lab →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      )}
    </div>
  );
}

export default function CourseLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level: rawLevel } = use(params);
  if (!VALID_LEVELS.includes(rawLevel as LearningLevel)) {
    notFound();
  }
  const level = rawLevel as LearningLevel;
  return (
    <Suspense fallback={<div className="surface-card rounded-2xl p-8 text-sm">Loading syllabus...</div>}>
      <CourseLevelInner level={level} />
    </Suspense>
  );
}
