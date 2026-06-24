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
      <div className="rounded-lg border border-black/[0.08] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded bg-black/[0.04] text-[10px] text-ink/40" aria-hidden>
            <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
          </span>
          <p className="text-[12px] font-medium text-ink/50">今回の題材</p>
        </div>
        {meta.theme && (
          <span className="mt-3 inline-block rounded-sm bg-black/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-ink/50">
            {meta.theme}
          </span>
        )}
        <h2 className="mt-2 text-[15.5px] font-semibold tracking-[-0.01em] text-ink">
          {caseData.name}
        </h2>
        <p className="mt-2 text-[12.5px] leading-relaxed text-ink/50">{sampleNote}</p>
        <div className="mt-4 grid gap-4 border-t border-black/[0.06] pt-4">
          <div>
            <p className="text-[11.5px] font-medium text-ink/50">概要</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {caseData.overview}
            </p>
          </div>
          <div>
            <p className="text-[11.5px] font-medium text-ink/50">現状の事象</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {caseData.challenge}
            </p>
          </div>
        </div>
        <div className="mt-4 rounded-md border border-black/[0.08] bg-[#fafbfc] px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
          <p className="text-[13px] font-medium text-ink/80">目指す姿: {caseData.toBe}</p>
          <p className="mt-1 text-[12px] text-ink/50">KPI: {caseData.kpi}</p>
        </div>
      </div>
    </div>
  );
}
