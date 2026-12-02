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
    title: "2. Courses & Real-Life Dialogues",
    href: "/courses",
    en: "Follow Day-by-Day 15-min lessons with slow (0.75x) / normal (1.0x) Listen & Repeat audio, quizzes, and 2-person real-life dialogues.",
    hi: "दिन-प्रतिदिन 15 मिनट के पाठ पढ़ें, 0.75x धीमी स्पीड से दोहराएं और 2 लोगों की असली बातचीत (Dialogues) सुनें।",
  },
  {
    icon: "🎙️",
    title: "3. AI Practice Lab (Voice Call, Pronunciation & Custom Goal)",
    href: "/practice-lab",
    en: "Speak via mic in Roleplays, try Hands-Free Voice Call, check Word-by-Word Pronunciation clarity, or generate a Custom Interview Pack.",
    hi: "माइक से AI के साथ बात करें, Voice Call मोड आज़माएं, Pronunciation चेक करें या अपने जॉब रोल के हिसाब से कस्टम सवाल बनाएं।",
  },
  {
    icon: "🃏",
    title: "4. Daily Vocabulary & Mistake Fixer",
    href: "/vocabulary",
    en: "Learn 8 fresh daily-use phrases that auto-rotate every day, save favorites to your Dashboard, and fix common Indian-English errors.",
    hi: "हर दिन बदलने वाले नए शब्द सीखें, पसंदीदा शब्दों को Dashboard में Save करें और रोज़मर्रा की गलतियाँ सुधारें।",
  },
  {
    icon: "🎮",
    title: "5. Fun Practice Games & Daily 1-Min JAM",
    href: "/fun-tests",
    en: "Pick your level and play 10 interactive tests (Sentence Scramble, Hindi→English, Spot Error, Listen & Write, Daily JAM) with AI Marks, Grade & WhatsApp Q&A share.",
    hi: "अपना लेवल चुनकर 10 मज़ेदार टेस्ट खेलें — AI आपको Marks और Grade देगा, जिन्हें आप सवाल-जवाब सहित शेयर कर सकते हैं।",
  },
  {
    icon: "📊",
    title: "6. Dashboard, Profile & Certificate",
    href: "/dashboard",
    en: "Upload your profile photo in 1 click, save your English motive, revise due phrases, open full Game Score History, and download your Certificate.",
    hi: "1 क्लिक में प्रोफ़ाइल फ़ोटो लगाएं, Saved Words दोहराएं, पूरे Game Score History देखें और अपना Certificate डाउनलोड करें।",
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
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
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
