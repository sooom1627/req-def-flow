"use client";

import { ProblemPanel } from "@/src/features/interactive-note/components/blueprint/problem-panel";
import { ServiceBlueprint } from "@/src/features/interactive-note/components/blueprint/service-blueprint";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import {
  isProblemComplete,
  renderProblemText,
} from "@/src/features/interactive-note/lib/problem-template";
import type { DiscoveryLoopPhase } from "@/src/features/interactive-note/schema/content-schema";

type DiscoveryLoopPhaseViewProps = {
  phase: DiscoveryLoopPhase;
};

export function DiscoveryLoopPhaseView({ phase }: DiscoveryLoopPhaseViewProps) {
  const { state, content, zoomDeeper } = useNoteState();
  const { zoomLevel } = state.progress.planning;
  const zoomLabel = content.engine.zoomLevels[zoomLevel - 1];
  const canZoomDeeper = zoomLevel < 3;
  const summary = isProblemComplete(phase.problem, state.progress.planning.filledBlanks)
    ? renderProblemText(phase.problem, state.progress.planning.filledBlanks)
    : undefined;

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output={phase.output}
      summary={summary}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] text-ink/60">
            深掘り: <span className="font-medium text-ink">{zoomLabel}</span>
          </p>
          {canZoomDeeper && (
            <button
              type="button"
              onClick={zoomDeeper}
              className="h-7 shrink-0 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-primary transition-colors hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
            >
              もう一段細かく見る
            </button>
          )}
        </div>

        <ServiceBlueprint phase={phase} />
        <ProblemPanel problem={phase.problem} phaseId={phase.id} />
      </div>
    </PhaseShell>
  );
}
