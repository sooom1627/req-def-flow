"use client";

import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import type { MockupPhase } from "@/src/features/interactive-note/schema/content-schema";

type MockupPhaseViewProps = {
  phase: MockupPhase;
};

export function MockupPhaseView({ phase }: MockupPhaseViewProps) {
  const { state, completePhase } = useNoteState();
  const { decisions } = state.progress.reqDecide;
  const listDecision = decisions.list ?? "未決定";
  const progDecision = decisions.prog ?? "未決定";
  const isComplete = isPhaseComplete(phase, state.progress);

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output="画面イメージ"
      summary={`一覧: ${listDecision} / 進捗: ${progDecision}`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-4">
          <div className="mx-auto w-[200px] rounded-2xl border border-black/10 bg-white p-3 shadow-sm">
            <div className="mb-2 h-1.5 w-12 rounded-full bg-black/10 mx-auto" />
            <div className="space-y-2">
              <div className="h-3 w-full rounded bg-paper" />
              <div className="h-16 rounded bg-paper/80 flex items-center justify-center text-[10px] text-ink/40">
                list: {listDecision}
              </div>
              <div className="h-8 rounded bg-paper/80 flex items-center justify-center text-[10px] text-ink/40">
                prog: {progDecision}
              </div>
            </div>
          </div>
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
    </PhaseShell>
  );
}
