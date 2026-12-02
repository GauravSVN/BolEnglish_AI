"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Shuffle } from "lucide-react";
import { pickRandomLevelTest } from "@/data/level-test";
import { LEVEL_METADATA } from "@/data/curriculum";
import { useApp } from "@/context/AppContext";
import { LevelBadge } from "@/components/LevelBadge";
import { LearningLevel, LevelTestQuestion } from "@/types/learning";

export default function LevelTestPage() {
  const { bilingual, setAssignedLevel } = useApp();
  const [questions, setQuestions] = useState<LevelTestQuestion[]>([]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [resultLevel, setResultLevel] = useState<LearningLevel | null>(null);

  useEffect(() => {
    setQuestions(pickRandomLevelTest(7));
  }, []);

  const handleAnswer = (points: number) => {
    const nextScore = score + points;
    setScore(nextScore);

    if (step + 1 >= questions.length) {
      let assigned: LearningLevel = "beginner";
      if (nextScore >= 17) assigned = "advanced";
      else if (nextScore >= 12) assigned = "intermediate";
      setResultLevel(assigned);
      setAssignedLevel(assigned);
    } else {
      setStep((s) => s + 1);
    }
  };

  const reset = () => {
    setQuestions(pickRandomLevelTest(7));
    setStep(0);
    setScore(0);
    setResultLevel(null);
  };

  const totalQ = questions.length || 7;
  const maxScore = totalQ * 3;
  const pct = resultLevel ? 100 : Math.round(((step + 1) / totalQ) * 100);
  const currentQ = questions[step];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/45 border border-[#07553B]/25 dark:bg-[#CED46A]/15 dark:border-[#CED46A]/40 text-[#07553B] dark:text-[#CED46A]">
          <Shuffle className="w-3.5 h-3.5" /> Dynamic Assessment (New Questions Every Time)
        </span>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold">
          Find Your Exact Speaking Level
        </h1>
        <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
          {bilingual
            ? "Har baar naye sawalon ka test dein aur dekhein ki aap abhi kis level par hain."
            : "Answer fresh questions every time to accurately find your current speaking level."}
        </p>
      </div>

      <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-[#3E564D] dark:text-[#9EB5AB]">
            <span>
              {resultLevel
                ? `Assessment Complete! (Score: ${score}/${maxScore})`
                : `Question ${step + 1} of ${totalQ}`}
            </span>
            <span>{pct}%</span>
          </div>
          <div className="w-full h-2.5 bg-[#E3EAE5] dark:bg-[#04140E] rounded-full overflow-hidden border border-[#B7C7BC] dark:border-[#1D4D3A]">
            <div
              className="h-full bg-gradient-to-r from-[#07553B] to-[#CED46A] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {resultLevel ? (
          <div className="text-center space-y-4 py-4">
            <LevelBadge level={resultLevel} suffix="Recommended Track" />
            <h2 className="font-heading text-2xl font-bold">
              {LEVEL_METADATA[resultLevel].title}
            </h2>
            <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
              Your Fluency Score: {score} / {maxScore} ({Math.round((score / maxScore) * 100)}%)
            </p>
            <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? LEVEL_METADATA[resultLevel].hindiProblemSolved
                : LEVEL_METADATA[resultLevel].problemSolved}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href={`/courses/${resultLevel}`}
                className="px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-sm font-bold"
              >
                Start {resultLevel.charAt(0).toUpperCase() + resultLevel.slice(1)} Day 1 →
              </Link>
              <Link
                href="/practice-lab"
                className="nested-box px-4 py-2.5 rounded-xl text-sm font-bold"
              >
                Try AI Speaking Lab
              </Link>
              <button
                onClick={reset}
                className="nested-box px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-1.5"
              >
                <Shuffle className="w-3.5 h-3.5" /> Retake (New Questions)
              </button>
            </div>
          </div>
        ) : currentQ ? (
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="font-heading text-lg font-bold">
                {step + 1}. {currentQ.question}
              </h3>
              {bilingual && (
                <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB] font-hindi">
                  {currentQ.hindi}
                </p>
              )}
            </div>
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(opt.points)}
                  className="nested-box w-full text-left p-4 rounded-xl hover:border-[#07553B] dark:hover:border-[#CED46A] transition-all text-sm font-medium"
                >
                  {!bilingual && opt.englishText ? opt.englishText : opt.text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
            Loading fresh questions...
          </p>
        )}
      </div>
    </div>
  );
}
