"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MasteryTopicHub } from "@/components/MasteryTopicHub";
import { SpokenSkill } from "@/types/learning";

const VALID_SKILLS: SpokenSkill[] = ["listening", "speaking", "reading", "writing"];

function MasteryInner() {
  const searchParams = useSearchParams();
  const rawSkill = searchParams.get("skill") as SpokenSkill | null;
  const initialSkill =
    rawSkill && VALID_SKILLS.includes(rawSkill) ? rawSkill : undefined;

  return <MasteryTopicHub initialSkill={initialSkill} />;
}

export default function MasteryPage() {
  return (
    <Suspense fallback={<div className="surface-card rounded-2xl p-8 text-sm">Loading Spoken Rules Hub...</div>}>
      <MasteryInner />
    </Suspense>
  );
}
