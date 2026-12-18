"use client";

import Link from "next/link";
import { X, Compass } from "lucide-react";
import { useApp } from "@/context/AppContext";

const GUIDE_ITEMS = [
  {
    icon: "🎯",
    title: "1. Level Test",
    href: "/level-test",
    en: "Take a quick 7-question dynamic test (new questions every time) to find out if you are Beginner, Intermediate, or Advanced.",
    hi: "हर बार नए 7 सवालों का टेस्ट देकर जानें कि आप Beginner, Intermediate या Advanced किस लेवल पर हैं।",
  },
  {
    icon: "📚",
    title: "2. Courses, 30 Dialogues & 10 Stories",
    href: "/courses",
    en: "Follow Day-by-Day 15-min lessons with 0.75x / 1.0x Listen & Repeat audio, 30 real-life dialogues, and 10 AI-checked Storytelling exercises.",
    hi: "दिन-प्रतिदिन 15 मिनट के पाठ, 0.75x/1.0x ऑडियो, 30 असली बातचीत (Dialogues) और 10 AI कहानियाँ (Stories) सुनें व दोहराएं।",
  },
  {
    icon: "🧠",
    title: "3. 46 Spoken Rules Hub (Listening, Speaking, Reading, Writing)",
    href: "/mastery",
    en: "Filter all 46 practical rules by Listening, Speaking, Reading, or Writing — with Clock reader, Soundboard, Position Grid, Tenses, Modals & AI Story Examples.",
    hi: "सभी 46 व्यावहारिक नियम Listening, Speaking, Reading और Writing के हिसाब से फ़िल्टर करें — AI हर नियम को बार-बार नई कहानी से भी समझाता है।",
  },
  {
    icon: "🎙️",
    title: "4. AI Lab: Speaking, Voice Call, Reading, Writing & Interviews",
    href: "/practice-lab",
    en: "Practice Speaking via mic, Hands-Free Voice Call, Reading Aloud pronunciation check, Daily Writing Rules Coach, 12 Interviews + Extempore Word-Chain.",
    hi: "माइक से Speaking, Voice Call, Reading उच्चारण चेक, Daily Writing Coach, और 12 असली इंटरव्यू व Extempore अभ्यास करें।",
  },
  {
    icon: "🃏",
    title: "5. Unlimited Vocabulary, A-Z Dictionary & Idioms",
    href: "/vocabulary",
    en: "Daily rotating AI flashcards, Mistake Fixer, A-Z Spoken Dictionary (with AI lookup), 61+ Idioms & Proverbs, Phrasal Verbs, and Confusing Words.",
    hi: "हर दिन नए AI शब्द, A-Z स्पोकन डिक्शनरी, मुहावरे-कहावतें, Phrasal Verbs, समान शब्द और 1-Word Substitution सीखें।",
  },
  {
    icon: "🎮",
    title: "6. 17 Interactive Practice Games & Daily 1-Min JAM",
    href: "/fun-tests",
    en: "Play Sentence Scramble, Position Grid, Verbs/Articles Blitz, Sentence Correction, Causatives, Idioms Match, Confusing Words & Daily JAM with AI Grade.",
    hi: "17 इंटरैक्टिव गेम्स खेलें (Position Grid, Sentence Correction, Causatives, Idioms, Daily JAM) और तुरंत AI Marks व Grade पाएं।",
  },
  {
    icon: "📊",
    title: "7. Dashboard, Profile & Certificate",
    href: "/dashboard",
    en: "Track real daily calendar streaks, revise saved phrases, inspect full Game Score History, and download your Certificate.",
    hi: "रोज़ की असली स्ट्रीक ट्रैक करें, Saved Words दोहराएं, पूरे Game Score History देखें और अपना Certificate डाउनलोड करें।",
  },
];

export function AppGuideModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { bilingual } = useApp();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="surface-card max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl p-6 space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CED46A] text-[#07553B]">
              <Compass className="w-3.5 h-3.5" /> Quick App Guide
            </span>
            <h2 className="font-heading text-xl font-bold">
              How to Use BolEnglish AI
            </h2>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual
                ? "हर फीचर को इस्तेमाल करने का आसान तरीका — किसी भी कार्ड पर क्लिक करके सीधे खुलें।"
                : "Brief guide to every feature — tap any card below to jump straight in."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
            className="nested-box w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          {GUIDE_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="block nested-box rounded-xl p-3.5 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-heading font-bold text-sm text-[#07553B] dark:text-[#CED46A]">
                  {item.icon} {item.title}
                </p>
                <span className="text-[11px] font-bold text-[#07553B] dark:text-[#CED46A] shrink-0">
                  Open →
                </span>
              </div>
              <p className="text-xs text-[#0B221A] dark:text-[#F2F7F4] leading-relaxed">
                {item.en}
              </p>
              {bilingual && (
                <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                  {item.hi}
                </p>
              )}
            </Link>
          ))}
        </div>

        <div className="nested-box rounded-xl p-3 text-xs text-[#3E564D] dark:text-[#9EB5AB]">
          <strong>Tip:</strong> Use the top-right{" "}
          <strong>{bilingual ? "EN + हिंदी" : "EN / EN + हिंदी"}</strong> pill
          anytime to switch between English-only and English + Hindi mode, and
          tap <strong>Add to Home Screen</strong> in your mobile browser to
          install BolEnglish AI as an app!
        </div>
      </div>
    </div>
  );
}
