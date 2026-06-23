"use client";

import { NOTE_META } from "@/src/features/interactive-note/content/note-meta";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

const DEFAULT_SAMPLE_NOTE =
  "このノートで学ぶのは開発の進め方です。題材は、流れを体験するための例です。";

function MetaChips() {
  return (
    <div className="flex flex-wrap gap-2">
      {[NOTE_META.duration, NOTE_META.phases, NOTE_META.audience].map((chip) => (
        <span
          key={chip}
          className="rounded-full bg-black/5 px-2.5 py-0.5 text-[11px] font-medium text-ink/60"
        >
          {chip}
        </span>
      ))}
    </div>
  );
}

export function ProductPreamble() {
  const { content } = useNoteState();
  const { meta, case: caseData } = content;
  const sampleNote = meta.sampleNote ?? DEFAULT_SAMPLE_NOTE;

  return (
    <div className="min-w-0 flex-1 space-y-4">
      <div className="space-y-3">
        <p className="text-[11px] font-semibold text-ink/50">{NOTE_META.productName}</p>
        <div className="space-y-1">
          <h1 className="text-[21px] font-semibold tracking-[-0.02em] text-ink">
            {meta.title}
          </h1>
          <p className="text-[13px] leading-relaxed text-ink/70">{meta.subtitle}</p>
        </div>
        <MetaChips />
      </div>

      <div className="rounded-lg border border-black/6 bg-paper/40 px-4 py-3">
        <p className="text-[11px] font-semibold text-ink/50">この体験で学ぶこと</p>
        <p className="mt-2 text-[13px] leading-relaxed text-ink/80">{meta.premise.overview}</p>
        <p className="mt-2 text-[13px] leading-relaxed text-ink/60">{meta.premise.challenge}</p>
        <p className="mt-3 border-t border-black/6 pt-3 text-[12px] text-ink/50">
          {meta.audience} — {meta.value}
        </p>
      </div>

      <div className="rounded-lg border border-black/6 bg-panel px-4 py-3">
        <p className="text-[11px] font-semibold text-ink/50">今回の題材</p>
        {meta.theme && (
          <span className="mt-2 inline-block rounded-full bg-primary/8 px-2 py-0.5 text-[10px] font-semibold text-primary">
            {meta.theme}
          </span>
        )}
        <h2 className="mt-2 text-[15px] font-semibold tracking-[-0.01em] text-ink">
          {caseData.name}
        </h2>
        <p className="mt-2 text-[12px] leading-relaxed text-ink/50">{sampleNote}</p>
        <div className="mt-3 space-y-3 border-t border-black/6 pt-3">
          <div>
            <p className="text-[11px] font-semibold text-ink/50">概要</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
              {caseData.overview}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-ink/50">現状の事象</p>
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
