import { LearningLevel } from "@/types/learning";

const STYLES: Record<LearningLevel, { label: string; cls: string }> = {
  beginner: {
    label: "Beginner",
    cls: "bg-[#07553B]/10 text-[#07553B] border border-[#07553B]/25 dark:bg-emerald-500/15 dark:text-[#34D399] dark:border-emerald-400/30",
  },
  intermediate: {
    label: "Intermediate",
    cls: "bg-[#CED46A]/45 text-[#07553B] border border-[#07553B]/25 dark:bg-[#CED46A]/20 dark:text-[#CED46A] dark:border-[#CED46A]/40",
  },
  advanced: {
    label: "Advanced",
    cls: "bg-teal-100 text-[#07553B] border border-teal-300 dark:bg-teal-500/15 dark:text-[#5EEAD4] dark:border-teal-400/30",
  },
};

export function LevelBadge({
  level,
  suffix,
}: {
  level: LearningLevel;
  suffix?: string;
}) {
  const item = STYLES[level];
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${item.cls}`}
    >
      {item.label}
      {suffix ? ` • ${suffix}` : ""}
    </span>
  );
}
