"use client";

import Link from "next/link";
import { Volume2, Mic, Headphones, BookOpen, PenTool } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LEVEL_METADATA } from "@/data/curriculum";
import { LevelBadge } from "@/components/LevelBadge";
import { speakEnglish } from "@/lib/speech";
import { LearningLevel } from "@/types/learning";

const LEVELS: LearningLevel[] = ["beginner", "intermediate", "advanced"];

export default function HomePage() {
  const { bilingual } = useApp();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="surface-card rounded-2xl p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#CED46A]/35 dark:bg-[#CED46A]/15 border border-[#07553B]/25 dark:border-[#CED46A]/40 text-[#07553B] dark:text-[#CED46A] text-xs font-bold">
            <span>✨ 100% Free AI Spoken English Platform</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Speak English Confidently —{" "}
            <span className="text-[#07553B] dark:text-[#CED46A]">
              From Zero to Fluent
            </span>
          </h1>

          <p className="text-[#3E564D] dark:text-[#9EB5AB] text-base sm:text-lg leading-relaxed">
            {bilingual
              ? "Bina hesitation ke English bolna seekhein: daily 15-minute structured lessons, real-life roleplays, aur 24/7 AI Speaking Partner ke saath."
              : "Speak English fluently without hesitation through daily 15-minute structured lessons, real-life roleplays, and a 24/7 AI Speaking Partner."}
          </p>

          {bilingual && (
            <p className="text-sm font-hindi bg-[#CED46A]/25 dark:bg-[#CED46A]/10 border border-[#07553B]/25 dark:border-[#CED46A]/35 text-[#07553B] dark:text-[#CED46A] rounded-xl px-4 py-3">
              💡 <strong>Hindi-to-English Bridge:</strong> Shuruat mein har
              mushkil sentence aur grammar rule ka matlab aasaan Hindi mein
              samjhein!
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/level-test"
              className="px-5 py-3 rounded-xl bg-[#07553B] hover:bg-[#05422E] dark:bg-[#CED46A] dark:hover:bg-[#DCE27E] text-white dark:text-[#04140E] font-bold text-sm shadow-md transition-all"
            >
              Take 3-Min Level Test (Free) →
            </Link>
            <Link
              href="/practice-lab"
              className="px-5 py-3 rounded-xl bg-[#CED46A] hover:bg-[#C3CA59] dark:bg-[#07553B] dark:hover:bg-[#0A6B4B] text-[#07553B] dark:text-[#CED46A] border border-[#07553B]/30 dark:border-[#CED46A]/40 font-bold text-sm shadow-sm transition-all inline-flex items-center gap-2"
            >
              <Mic className="w-4 h-4" /> Try AI Speaking Partner
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#3E564D] dark:text-[#9EB5AB] pt-2">
            <span>✓ School &amp; College</span>
            <span>✓ Job Interviews</span>
            <span>✓ Office Professionals</span>
            <span>✓ Homemakers</span>
          </div>
        </div>

        {/* Live AI Coach Preview Card */}
        <div className="lg:col-span-5 nested-box rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3E564D] dark:text-[#9EB5AB]">
              Live AI Coach Preview
            </span>
            <LevelBadge level="intermediate" />
          </div>

          <div className="space-y-3 text-sm">
            <div className="sub-box rounded-xl p-3.5">
              <p className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A] mb-1">
                AI Interviewer
              </p>
              <p>&ldquo;Tell me about a time you solved a tough problem.&rdquo;</p>
            </div>
            <div className="bg-[#07553B]/10 dark:bg-[#07553B]/60 border border-[#07553B]/30 dark:border-[#CED46A]/30 rounded-xl p-3.5 ml-4">
              <p className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A] mb-1">
                You (Spoken)
              </p>
              <p>&ldquo;Yesterday I am facing one issue in my college project...&rdquo;</p>
            </div>
            <div className="bg-[#CED46A]/25 dark:bg-[#CED46A]/10 border border-[#07553B]/30 dark:border-[#CED46A]/35 rounded-xl p-3.5 space-y-1.5">
              <p className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A]">
                ✨ Instant Feedback
              </p>
              <p className="text-xs">
                <span className="text-[#E11D48] dark:text-[#FB7185] line-through font-semibold">
                  I am facing
                </span>{" "}
                →{" "}
                <strong className="text-[#07553B] dark:text-[#CED46A]">
                  I faced
                </strong>{" "}
                (Past Tense)
              </p>
              {bilingual && (
                <p className="text-xs text-[#3E564D] dark:text-[#DCE6E1] font-hindi">
                  Hindi Tip: Kal ki baat ke liye verb ka 2nd form &apos;faced&apos; lagayein.
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() =>
              speakEnglish("Tell me about a time you solved a tough problem.", 1)
            }
            className="w-full py-2.5 rounded-xl sub-box text-xs font-bold text-[#07553B] dark:text-[#CED46A] hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <Volume2 className="w-4 h-4" /> Listen to AI Voice Sample
          </button>
        </div>
      </section>

      {/* 3-Level Tracks */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-heading text-2xl font-bold">
              Choose Your Level Track
            </h2>
            <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "Har level ke student ki alag problem aur alag solution."
                : "Tailored speaking roadmaps designed for every fluency stage."}
            </p>
          </div>
          <Link
            href="/level-test"
            className="text-sm font-bold text-[#07553B] dark:text-[#CED46A] hover:underline"
          >
            Confused? Take 3-Min Level Test →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LEVELS.map((lvl) => {
            const meta = LEVEL_METADATA[lvl];
            const isFeatured = lvl === "intermediate";
            return (
              <div
                key={lvl}
                className={`${
                  isFeatured ? "surface-card-featured relative" : "surface-card"
                } rounded-2xl p-6 flex flex-col justify-between space-y-5 hover:-translate-y-0.5 transition-all`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B] border border-[#07553B]/30 shadow-sm">
                    Most Popular
                  </span>
                )}
                <div className="space-y-3">
                  <LevelBadge level={lvl} />
                  <h3 className="font-heading text-xl font-bold">{meta.title}</h3>
                  <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                    {bilingual ? meta.hindiSubtitle : meta.subtitle}
                  </p>
                  <ul className="text-sm space-y-2 pt-2 text-[#1E3A2F] dark:text-[#DCE6E1]">
                    {(bilingual ? meta.hindiHighlights : meta.highlights).map((h, i) => (
                      <li key={i}>• {h}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/courses/${lvl}`}
                  className={`w-full py-2.5 rounded-xl text-center font-bold text-sm transition-all ${
                    isFeatured
                      ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] shadow-md"
                      : "bg-[#07553B]/10 text-[#07553B] border border-[#07553B]/30 dark:bg-[#07553B] dark:text-[#CED46A] dark:border-[#CED46A]/40"
                  }`}
                >
                  Explore {lvl.charAt(0).toUpperCase() + lvl.slice(1)} Track →
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 Spoken English LSRW Pillars: Listening, Speaking, Reading, Writing */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold">
              Master All 4 Spoken Rules: Listening, Speaking, Reading &amp; Writing
            </h2>
            <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "सिर्फ़ रटने के नियम नहीं — बोलने, सुनने, पढ़ने और लिखने के चारों व्यावहारिक स्पोकन नियम एक साथ अभ्यास करें।"
                : "Practical everyday communication rules built strictly around Listening, Speaking, Reading, and Writing."}
            </p>
          </div>
          <Link
            href="/mastery"
            className="text-sm font-bold text-[#07553B] dark:text-[#CED46A] hover:underline"
          >
            Open All 46 Spoken Rules →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/mastery?skill=listening"
            className="surface-card rounded-2xl p-5 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-all space-y-2"
          >
            <Headphones className="w-6 h-6 text-[#07553B] dark:text-[#CED46A]" />
            <h4 className="font-heading font-bold text-sm">🎧 Listening Rules</h4>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "0.75x धीमी और 1.0x सामान्य स्पीड में शब्द ध्वनि व वाक्य पैटर्न सुनकर समझें।"
                : "Master ear training at 0.75x / 1.0x speed, vowel-consonant sounds, and story comprehension."}
            </p>
          </Link>

          <Link
            href="/practice-lab"
            className="surface-card rounded-2xl p-5 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-all space-y-2"
          >
            <Mic className="w-6 h-6 text-[#07553B] dark:text-[#CED46A]" />
            <h4 className="font-heading font-bold text-sm">🎙️ Speaking Rules</h4>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "12 Tenses, Modals, Question Tags और Live AI Partner के साथ बिना झिझक बोलें।"
                : "Speak naturally with core spoken grammar formulas, polite starters, and 24/7 AI voice coach."}
            </p>
          </Link>

          <Link
            href="/mastery?skill=reading"
            className="surface-card rounded-2xl p-5 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-all space-y-2"
          >
            <BookOpen className="w-6 h-6 text-[#07553B] dark:text-[#CED46A]" />
            <h4 className="font-heading font-bold text-sm">📖 Reading &amp; Sound Rules</h4>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "C/G/TH/S-SH उच्चारण नियम, शब्द भेद और स्पष्ट लय के साथ ज़ोर से पढ़ना सीखें।"
                : "Learn phonics rules (C, G, S/SH, silent letters), word stress, and smooth reading aloud flow."}
            </p>
          </Link>

          <Link
            href="/practice-lab?mode=writing"
            className="surface-card rounded-2xl p-5 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-all space-y-2"
          >
            <PenTool className="w-6 h-6 text-[#07553B] dark:text-[#CED46A]" />
            <h4 className="font-heading font-bold text-sm">✍️ Writing Rules Coach</h4>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "मैसेज, ईमेल व रोज़ के वाक्य लिखें — AI तुरंत दोहराव व ग्रामर सुधार कर देगा।"
                : "Write daily messages or notes and get instant AI fixes removing common errors & redundancies."}
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
