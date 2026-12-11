"use client";

import Link from "next/link";
import { LESSONS, LEVEL_METADATA } from "@/data/curriculum";
import { ALL_46_TOPICS } from "@/data/pdf-topics";
import { LevelBadge } from "@/components/LevelBadge";
import { useApp } from "@/context/AppContext";
import { LearningLevel } from "@/types/learning";

const LEVELS: LearningLevel[] = ["beginner", "intermediate", "advanced"];

export default function CoursesHubPage() {
  const { bilingual, student } = useApp();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            Structured Daily Courses (15 Min/Day)
          </h1>
          <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "Apne level ke hisaab se Day 1, Day 2... step-by-step speaking roadmap follow karein."
              : "Follow your step-by-step Day 1, Day 2... speaking roadmap tailored to your current level."}
          </p>
        </div>
        <div className="text-xs font-semibold text-[#3E564D] dark:text-[#9EB5AB]">
          Your Recommended Track: <LevelBadge level={student.assignedLevel} />
        </div>
      </div>

      {/* Zero-Scroll 46-Topic Mastery Banner */}
      <div className="surface-card-featured rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
            Complete 46-Topic Curriculum
          </span>
          <h2 className="font-heading text-lg sm:text-xl font-bold">
            Interactive 46-Topic Mastery Studio (Grammar, Soundboard, Time &amp; AI Drills)
          </h2>
          <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
            {bilingual
              ? "उच्चारण नियम, 12 Tenses, 19 Modals, Passive, Causatives, 75 WH-शब्द और AI क्विज़ बिना स्क्रॉल किए इंटरैक्टिव कार्ड्स में सीखें।"
              : "Master Soundboard, Clock Time, Classroom Grid, 12 Tenses, Modals, Causatives, and AI Quizzes inside one clean interactive card view."}
          </p>
        </div>
        <Link
          href="/mastery"
          className="px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold whitespace-nowrap self-start sm:self-center"
        >
          Open 46-Topic Studio →
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {LEVELS.map((lvl) => {
          const meta = LEVEL_METADATA[lvl];
          const trackLessons = LESSONS.filter((l) => l.level === lvl);
          const levelPdfTopics = ALL_46_TOPICS.filter((t) => t.level === lvl);
          const doneCount = trackLessons.filter((l) =>
            student.completedLessons.includes(l.id)
          ).length;

          return (
            <div
              key={lvl}
              className={`${
                lvl === student.assignedLevel
                  ? "surface-card-featured"
                  : "surface-card"
              } rounded-2xl p-6 flex flex-col justify-between space-y-5`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <LevelBadge level={lvl} />
                  <span className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                    {levelPdfTopics.length} PDF Topics • {doneCount}/{trackLessons.length} Days
                  </span>
                </div>
                <h2 className="font-heading text-xl font-bold">{meta.title}</h2>
                <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  {bilingual ? meta.hindiSubtitle : meta.subtitle}
                </p>

                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
                    Jump Directly to Any {lvl} Topic:
                  </p>
                  <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
                    {levelPdfTopics.map((topic) => (
                      <Link
                        key={topic.id}
                        href={`/courses/${lvl}?tab=topics&topic=${topic.id}`}
                        className="nested-box px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors"
                      >
                        <span className="font-semibold truncate">
                          #{topic.lessonNumber} {topic.title}
                        </span>
                        <span className="shrink-0 text-[#07553B] dark:text-[#CED46A] font-bold">
                          Jump →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#3E564D] dark:text-[#9EB5AB]">
                    15-Min Daily Path:
                  </p>
                  {trackLessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="sub-box px-3 py-1.5 rounded-xl text-xs flex items-center justify-between gap-2"
                    >
                      <span className="font-semibold truncate">
                        Day {lesson.dayNumber}: {lesson.title}
                      </span>
                      <span className="shrink-0 text-[#07553B] dark:text-[#CED46A] font-bold">
                        {student.completedLessons.includes(lesson.id) ? "✓" : `${lesson.durationMinutes}m`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href={`/courses/${lvl}`}
                className="w-full py-2.5 rounded-xl text-center bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] font-bold text-sm"
              >
                Open {lvl.charAt(0).toUpperCase() + lvl.slice(1)} Syllabus →
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
