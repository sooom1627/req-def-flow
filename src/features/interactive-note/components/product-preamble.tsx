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
          className="rounded-full border border-black/6 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-ink/60 shadow-[0_1px_0_rgb(255_255_255/0.75)_inset]"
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
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
          {NOTE_META.productName}
        </p>
        <div className="max-w-[560px] space-y-2">
          <h1 className="text-[28px] font-semibold leading-[1.08] tracking-[-0.045em] text-ink sm:text-[34px]">
            {meta.title}
          </h1>
          <p className="max-w-[520px] text-[14px] leading-relaxed text-ink/70">
            {meta.subtitle}
          </p>
        </div>
        <MetaChips />
      </div>

      <div className="fine-card rounded-2xl px-4 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold text-ink/40">この体験で学ぶこと</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/80">
              {meta.premise.overview}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/60">
              {meta.premise.challenge}
            </p>
          </div>
          <div className="hidden shrink-0 rounded-xl border border-black/6 bg-white/70 px-3 py-2 text-right sm:block">
            <p className="font-mono text-[18px] font-semibold tracking-[-0.04em] text-ink">
              5
            </p>
            <p className="text-[10px] font-medium text-ink/40">phases</p>
          </div>
        </div>
        <p className="mt-3 border-t border-black/6 pt-3 text-[12px] leading-relaxed text-ink/50">
          {meta.audience} / {meta.value}
        </p>
      </div>

      <div className="rounded-2xl border border-black/6 bg-white/78 px-4 py-4 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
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
        <div className="mt-3 grid gap-3 border-t border-black/6 pt-3 sm:grid-cols-2">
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
        <div className="mt-3 rounded-xl border border-black/6 bg-surface-muted/80 px-3 py-2.5">
          <p className="text-[13px] text-ink/70">目指す姿: {caseData.toBe}</p>
          <p className="mt-0.5 text-[12px] text-ink/50">KPI: {caseData.kpi}</p>
        </div>
      </div>
    </div>
  );
}
