"use client";

import { useState } from "react";
import { Volume2, Search } from "lucide-react";
import { MistakeFixItem } from "@/types/learning";
import { LevelBadge } from "@/components/LevelBadge";
import { speakEnglish } from "@/lib/speech";
import { useApp } from "@/context/AppContext";

export function MistakeFixerList({ items }: { items: MistakeFixItem[] }) {
  const { bilingual } = useApp();
  const [query, setQuery] = useState("");

  const visible = query.trim()
    ? items.filter(
        (m) =>
          m.wrong.toLowerCase().includes(query.toLowerCase()) ||
          m.natural.toLowerCase().includes(query.toLowerCase())
      )
    : items;

  return (
    <div className="surface-card rounded-2xl p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading font-bold text-lg">
          Common Mistake Fixer ({visible.length})
        </h3>
        <div className="relative w-full sm:w-48">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#3E564D] dark:text-[#9EB5AB]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mistake..."
            className="nested-box w-full pl-9 pr-3 py-1.5 rounded-xl text-xs focus:outline-none dark:[color-scheme:dark]"
          />
        </div>
      </div>

      <div className="space-y-3 text-sm max-h-[540px] overflow-y-auto pr-1">
        {visible.map((item) => (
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
            {item.englishExplanation && (
              <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                {item.englishExplanation}
              </p>
            )}
            {bilingual && (
              <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A]">
                {item.hindiExplanation}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
