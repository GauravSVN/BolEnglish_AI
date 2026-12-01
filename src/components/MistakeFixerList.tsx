"use client";

import { Volume2 } from "lucide-react";
import { MistakeFixItem } from "@/types/learning";
import { LevelBadge } from "@/components/LevelBadge";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

export function MistakeFixerList({ items }: { items: MistakeFixItem[] }) {
  const { bilingual } = useApp();

  return (
    <div className="surface-card rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-lg">
          Common Mistake Fixer (Indian English)
        </h3>
      </div>
      <div className="space-y-3 text-sm">
        {items.map((item) => (
          <div key={item.id} className="nested-box p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between gap-2">
              <LevelBadge level={item.level} />
              <button
                onClick={() => speakEnglish(item.natural.split("/")[0].trim(), 0.95)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#07553B] dark:text-[#CED46A]"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen
              </button>
            </div>
            <p className="text-[#E11D48] dark:text-[#FB7185] text-xs font-semibold">
              ❌ Avoid: &ldquo;{item.wrong}&rdquo;
            </p>
            <p className="text-[#07553B] dark:text-[#CED46A] font-bold">
              ✅ Say Instead: &ldquo;{item.natural}&rdquo;
            </p>
            {bilingual && (
              <p className="text-xs font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                {item.hindiExplanation}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
