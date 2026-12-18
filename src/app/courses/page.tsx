"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { LESSONS, LEVEL_METADATA } from "@/data/curriculum";
import { ALL_46_TOPICS, PDF_MODULES } from "@/data/pdf-topics";
import { LevelBadge } from "@/components/LevelBadge";
import { useApp } from "@/context/AppContext";
import { LearningLevel, PdfModuleId } from "@/types/learning";

const LEVELS: LearningLevel[] = ["beginner", "intermediate", "advanced"];

export default function CoursesHubPage() {
  const { bilingual, student } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<"all" | LearningLevel>("all");
  const [selectedModule, setSelectedModule] = useState<"all" | PdfModuleId>("all");

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_46_TOPICS.filter((topic) => {
      if (selectedLevel !== "all" && topic.level !== selectedLevel) return false;
      if (selectedModule !== "all" && topic.module !== selectedModule) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.hindiTitle.toLowerCase().includes(q) ||
        topic.coreRuleEn.toLowerCase().includes(q) ||
        String(topic.lessonNumber) === q
      );
    });
  }, [searchQuery, selectedLevel, selectedModule]);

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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-0">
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
              } rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5 min-w-0 w-full overflow-hidden`}
            >
              <div className="space-y-3 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <LevelBadge level={lvl} />
                  <span className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                    {levelPdfTopics.length} PDF Topics • {doneCount}/{trackLessons.length} Days
                  </span>
                </div>
                <h2 className="font-heading text-xl font-bold">{meta.title}</h2>
                <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  {bilingual ? meta.hindiSubtitle : meta.subtitle}
                </p>

                <div className="space-y-1.5 pt-1 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#07553B] dark:text-[#CED46A]">
                    Jump Directly to Any {lvl} Topic:
                  </p>
                  <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1 min-w-0">
                    {levelPdfTopics.map((topic) => (
                      <Link
                        key={topic.id}
                        href={`/courses/${lvl}?tab=topics&topic=${topic.id}`}
                        className="nested-box px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors min-w-0"
                      >
                        <span className="font-semibold truncate min-w-0 flex-1">
                          #{topic.lessonNumber} {topic.title}
                        </span>
                        <span className="shrink-0 text-[#07553B] dark:text-[#CED46A] font-bold">
                          Jump →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-1 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#3E564D] dark:text-[#9EB5AB]">
                    15-Min Daily Path:
                  </p>
                  {trackLessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="sub-box px-3 py-1.5 rounded-xl text-xs flex items-center justify-between gap-2 min-w-0"
                    >
                      <span className="font-semibold truncate min-w-0 flex-1">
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

      {/* Complete 46-Lesson PDF Course Catalog */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A]/30 text-[#07553B] dark:text-[#CED46A] mb-1">
              Complete PDF Syllabus ({ALL_46_TOPICS.length} Courses)
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold">
              All {ALL_46_TOPICS.length} Spoken English Courses (Lesson 1 to {ALL_46_TOPICS.length})
            </h2>
            <p className="text-xs sm:text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "PDF बुक के सभी 46 अध्याय (Lessons 1–46) यहाँ क्रम से दिए गए हैं — किसी भी कोर्स पर क्लिक करके तुरंत अभ्यास शुरू करें।"
                : "Browse every single lesson from the Spoken English eBook in exact order (Lessons 1–46) and jump straight into interactive study."}
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#3E564D] dark:text-[#9EB5AB]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lesson # or topic..."
              className="w-full min-w-0 pl-9 pr-3 py-2 rounded-xl text-xs surface-card focus:outline-none focus:ring-2 focus:ring-[#07553B] dark:focus:ring-[#CED46A]"
            />
          </div>
        </div>

        {/* Level & Module Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {(["all", ...LEVELS] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors ${
                selectedLevel === lvl
                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                  : "surface-card text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              {lvl === "all"
                ? `All Levels (${ALL_46_TOPICS.length})`
                : `${lvl} (${ALL_46_TOPICS.filter((t) => t.level === lvl).length})`}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedModule("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              selectedModule === "all"
                ? "bg-[#CED46A] text-[#04140E]"
                : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            All Modules
          </button>
          {PDF_MODULES.map((mod) => (
            <button
              key={mod.id}
              onClick={() => setSelectedModule(mod.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                selectedModule === mod.id
                  ? "bg-[#CED46A] text-[#04140E]"
                  : "nested-box text-[#3E564D] dark:text-[#9EB5AB]"
              }`}
            >
              {mod.title} ({mod.lessonRange})
            </button>
          ))}
        </div>

        {filteredTopics.length === 0 ? (
          <div className="surface-card rounded-2xl p-6 text-center text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            No courses match your filter. Try clearing the search or selecting &quot;All Levels&quot;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0">
            {filteredTopics.map((topic) => {
              const mod = PDF_MODULES.find((m) => m.id === topic.module);
              return (
                <Link
                  key={topic.id}
                  href={`/courses/${topic.level}?tab=topics&topic=${topic.id}`}
                  className="surface-card rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors min-w-0 w-full overflow-hidden"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#07553B]/10 text-[#07553B] dark:bg-[#CED46A]/15 dark:text-[#CED46A]">
                        Lesson {topic.lessonNumber}
                      </span>
                      <LevelBadge level={topic.level} />
                    </div>
                    <h3 className="font-heading font-bold text-base leading-snug">
                      {topic.title}
                    </h3>
                    <p className="text-xs font-medium text-[#07553B] dark:text-[#CED46A]">
                      {topic.hindiTitle}
                    </p>
                    <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB] line-clamp-2">
                      {bilingual ? topic.coreRuleHi : topic.coreRuleEn}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#07553B]/10 dark:border-[#CED46A]/10 text-[11px] font-bold">
                    <span className="text-[#3E564D] dark:text-[#9EB5AB]">
                      {mod ? mod.badge : topic.module}
                    </span>
                    <span className="text-[#07553B] dark:text-[#CED46A]">
                      Open Course →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
