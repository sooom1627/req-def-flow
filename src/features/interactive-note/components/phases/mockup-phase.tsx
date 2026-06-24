"use client";

import type { PhaseSlot } from "@/src/features/interactive-note/components/phase-view";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { useNoteNavigation } from "@/src/features/interactive-note/hooks/use-note-navigation";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import { ReferenceScreenSlot } from "@/src/features/interactive-note/components/wireframes/wireframe-slot";
import { getSelectedWireframeKeys } from "@/src/features/interactive-note/lib/wireframe-key";
import type { MockupPhase } from "@/src/features/interactive-note/schema/content-schema";

type MockupPhaseViewProps = {
  phase: MockupPhase;
  slot: PhaseSlot;
};

export function MockupPhaseFooter({ phase }: { phase: MockupPhase }) {
  const { state } = useNoteState();
  const { handleCompletePhase } = useNoteNavigation();
  const isComplete = isPhaseComplete(phase, state.progress);

  return (
    <NextStepButton
      label="次のフェーズへ"
      disabled={!isComplete}
      onClick={() => handleCompletePhase(phase.id)}
    />
  );
}

export function MockupPhaseView({ phase, slot }: MockupPhaseViewProps) {
  const { content, state } = useNoteState();
  const referenceWireframeKeys = getSelectedWireframeKeys(
    content,
    state.progress.reqDecide.decisions,
  );

  if (slot === "panel") {
    return (
      <div className="space-y-4">
        <ReferenceScreenSlot
          imageUrl={phase.referenceSlot.imageUrl || undefined}
          wireframeKeys={referenceWireframeKeys}
          note={phase.referenceSlot.note}
        />
      </div>
    );
  }

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output="画面イメージ"
    >
      <div className="rounded-lg border border-black/[0.08] bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <p className="text-[13px] leading-relaxed text-ink/70">
          {phase.referenceSlot.note}
        </p>
      </div>
    </PhaseShell>
  );
}
