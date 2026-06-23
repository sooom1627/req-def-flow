"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

const DEFAULT_SAMPLE_NOTE =
  "このノートで学ぶのは開発の進め方です。題材は、流れを体験するための例です。";

export function ProductPreamble() {
  const { content } = useNoteState();
  const { meta, case: caseData } = content;
  const sampleNote = meta.sampleNote ?? DEFAULT_SAMPLE_NOTE;

  return (
    <div className="min-w-0 flex-1">
      <div className="rounded-xl border border-black/[0.08] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <p className="text-[11px] font-semibold text-ink/40">今回の題材</p>
        {meta.theme && (
          <span className="mt-2 inline-block rounded-full border border-primary/10 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
            {meta.theme}
          </span>
        )}
        <h2 className="mt-2 text-[15px] font-semibold tracking-[-0.01em] text-ink">
          {caseData.name}
        </h2>
        <p className="mt-2 text-[12px] leading-relaxed text-ink/50">{sampleNote}</p>
        <div className="mt-3 grid gap-3 border-t border-black/[0.08] pt-3">
          <div>
            <p className="text-[11px] font-semibold text-ink/40">概要</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {caseData.overview}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-ink/40">現状の事象</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {caseData.challenge}
            </p>
          </div>
        </div>
        <div className="mt-3 rounded-lg border border-black/[0.08] bg-surface-muted px-3 py-2.5">
          <p className="text-[13px] text-ink/70">目指す姿: {caseData.toBe}</p>
          <p className="mt-0.5 text-[12px] text-ink/50">KPI: {caseData.kpi}</p>
        </div>
      </div>
    </div>
  );
}
