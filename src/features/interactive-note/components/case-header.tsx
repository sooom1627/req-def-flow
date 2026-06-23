"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function CaseHeader() {
  const { content } = useNoteState();
  const { case: caseData } = content;

  return (
    <div className="space-y-1">
      <p className="text-[11px] text-ink/50">ケース</p>
      <h1 className="text-[21px] font-semibold tracking-[-0.02em] text-ink">
        {caseData.name}
      </h1>
      <p className="text-[13px] text-ink/70">{caseData.toBe}</p>
      <p className="text-[12px] text-ink/50">KPI: {caseData.kpi}</p>
    </div>
  );
}
