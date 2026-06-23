"use client";

import { MockPreview } from "@/src/features/interactive-note/components/mock-preview";
import type { PhaseSlot } from "@/src/features/interactive-note/components/interactive-note";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import {
  formatMockSlotsSummary,
  getMockSlots,
} from "@/src/features/interactive-note/lib/mock-slots";
import type { MockupPhase } from "@/src/features/interactive-note/schema/content-schema";

type MockupPhaseViewProps = {
  phase: MockupPhase;
  slot: PhaseSlot;
};

export function MockupPhaseFooter({ phase }: { phase: MockupPhase }) {
  const { state, completePhase } = useNoteState();
  const isComplete = isPhaseComplete(phase, state.progress);

  return (
    <NextStepButton
      label="次のフェーズへ"
      disabled={!isComplete}
      onClick={() => completePhase(phase.id)}
    />
  );
}

export function MockupPhaseView({ phase, slot }: MockupPhaseViewProps) {
  const { content, state } = useNoteState();
  const mockSlots = getMockSlots(content, state.progress.reqDecide.decisions);
  const summary = formatMockSlotsSummary(mockSlots);

  if (slot === "panel") {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-stretch gap-4">
          <MockPreview slots={mockSlots} />
          <div className="blueprint-grid flex min-w-[160px] flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-black/10 bg-white/70 px-4 py-6">
            <p className="text-[11px] font-semibold text-ink/40">参考画面</p>
            <p className="mt-1 max-w-[220px] text-center text-[10px] leading-relaxed text-ink/40">
              {phase.referenceSlot.note}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output="画面イメージ"
      summary={summary}
    >
      <p className="text-[13px] text-ink/60">{summary}</p>
    </PhaseShell>
  );
}
