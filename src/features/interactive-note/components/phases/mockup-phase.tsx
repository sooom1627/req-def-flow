"use client";

import { MockPreview } from "@/src/features/interactive-note/components/mock-preview";
import type { PhaseSlot } from "@/src/features/interactive-note/components/interactive-note";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import type { MockupPhase } from "@/src/features/interactive-note/schema/content-schema";

type MockupPhaseViewProps = {
  phase: MockupPhase;
  slot: PhaseSlot;
};

export function MockupPhaseView({ phase, slot }: MockupPhaseViewProps) {
  const { state, completePhase } = useNoteState();
  const { decisions } = state.progress.reqDecide;
  const listDecision = decisions.list ?? "未決定";
  const progDecision = decisions.prog ?? "未決定";
  const isComplete = isPhaseComplete(phase, state.progress);

  if (slot === "panel") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-4">
          <MockPreview listDecision={listDecision} progDecision={progDecision} />
          <div className="flex flex-1 min-w-[140px] flex-col items-center justify-center rounded-lg border border-dashed border-black/15 bg-paper/40 px-4 py-6">
            <p className="text-[11px] text-ink/40">実画面見本スロット</p>
            <p className="mt-1 text-[10px] text-ink/30">{phase.referenceSlot.note}</p>
          </div>
        </div>

        {isComplete && (
          <button
            type="button"
            onClick={() => completePhase(phase.id)}
            className="h-7 rounded-full bg-black/5 px-4 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            次のフェーズへ
          </button>
        )}
      </div>
    );
  }

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output="画面イメージ"
      summary={`一覧: ${listDecision} / 進捗: ${progDecision}`}
    >
      <p className="text-[13px] text-ink/60">
        一覧: <span className="font-medium text-ink">{listDecision}</span> / 進捗: <span className="font-medium text-ink">{progDecision}</span>
      </p>
    </PhaseShell>
  );
}
