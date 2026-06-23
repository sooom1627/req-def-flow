"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function ProductPreamble() {
  const { content } = useNoteState();
  const { meta, case: caseData } = content;

  return (
    <div className="min-w-0 flex-1 space-y-4">
      <div className="space-y-1">
        <h1 className="text-[21px] font-semibold tracking-[-0.02em] text-ink">
          {meta.title}
        </h1>
        <p className="text-[13px] text-ink/70">{meta.subtitle}</p>
        <p className="text-[12px] text-ink/50">
          対象: {meta.audience} — {meta.value}
        </p>
      </div>

      <div className="rounded-lg border border-black/6 bg-paper/40 px-4 py-3">
        <p className="text-[11px] font-semibold text-ink/50">前提</p>
        <div className="mt-3 space-y-3">
          <div>
            <p className="text-[11px] font-semibold text-ink/50">このノートについて</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {meta.premise.overview}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-ink/50">ざっくりした課題</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {meta.premise.challenge}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-black/6 bg-panel px-4 py-3">
        <p className="text-[11px] font-semibold text-ink/50">題材プロダクト</p>
        <h2 className="mt-1 text-[15px] font-semibold tracking-[-0.01em] text-ink">
          {caseData.name}
        </h2>
        <div className="mt-3 space-y-3">
          <div>
            <p className="text-[11px] font-semibold text-ink/50">概要</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {caseData.overview}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-ink/50">ざっくりした課題</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {caseData.challenge}
            </p>
          </div>
        </div>
        <div className="mt-3 border-t border-black/6 pt-3">
          <p className="text-[13px] text-ink/70">目指す姿: {caseData.toBe}</p>
          <p className="mt-0.5 text-[12px] text-ink/50">KPI: {caseData.kpi}</p>
        </div>
      </div>
    </div>
  );
}
