"use client";

import { AsisNarrativePanel } from "@/src/features/interactive-note/components/blueprint/asis-narrative-panel";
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

function getCurrentActionIndex(completedIndexes: number[]): number {
  if (completedIndexes.length === 0) return 0;
  const maxCompleted = Math.max(...completedIndexes);
  return Math.min(maxCompleted + 1, 3);
}

export function DiscoveryLoopPhaseView({ phase }: DiscoveryLoopPhaseViewProps) {
  const { state, content, zoomDeeper, completePlanningAction } = useNoteState();
  const { completedActionIndexes, zoomLevel } = state.progress.planning;
  const currentActionIndex = getCurrentActionIndex(completedActionIndexes);
  const canZoomDeeper =
    currentActionIndex === 2 && zoomLevel < 3 && completedActionIndexes.includes(1);
  const canCompleteDetail = currentActionIndex === 2 && zoomLevel >= 3;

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
      <ol className="divide-y divide-black/6">
        {phase.actions.map((action, index) => {
          const isCompleted = completedActionIndexes.includes(index);
          const isCurrent = index === currentActionIndex;
          const isFuture = index > currentActionIndex;

          return (
            <li key={action.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-start gap-2">
                <span
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                    isCompleted
                      ? "bg-black/5 text-ink/40"
                      : isCurrent
                        ? "bg-primary/10 text-primary"
                        : "bg-black/5 text-ink/30"
                  }`}
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[13px] ${
                      isCompleted
                        ? "text-ink/50 line-through"
                        : isFuture
                          ? "text-ink/40"
                          : "font-medium text-ink"
                    }`}
                  >
                    {action.label}
                  </p>

                  {isCurrent && index === 0 && action.completeLabel && (
                    <div className="mt-3">
                      <AsisNarrativePanel
                        narrative={phase.asis.narrative}
                        completeLabel={action.completeLabel}
                        onComplete={() => completePlanningAction(0)}
                      />
                    </div>
                  )}

                  {isCurrent && index === 1 && action.completeLabel && (
                    <div className="mt-3 space-y-3">
                      <ServiceBlueprint phase={phase} zoomLevel={1} />
                      <button
                        type="button"
                        onClick={() => completePlanningAction(1)}
                        className="h-7 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
                      >
                        {action.completeLabel}
                      </button>
                    </div>
                  )}

                  {isCurrent && index === 2 && action.completeLabel && (
                    <div className="mt-3 space-y-3">
                      <p className="text-[13px] text-ink/60">
                        深掘り:{" "}
                        <span className="font-medium text-ink">
                          {content.engine.zoomLevels[zoomLevel - 1]}
                        </span>
                      </p>
                      <ServiceBlueprint phase={phase} />
                      {canZoomDeeper && (
                        <button
                          type="button"
                          onClick={zoomDeeper}
                          className="h-7 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
                        >
                          もう一段細かく見る
                        </button>
                      )}
                      {canCompleteDetail && (
                        <button
                          type="button"
                          onClick={() => completePlanningAction(2)}
                          className="h-7 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
                        >
                          {action.completeLabel}
                        </button>
                      )}
                    </div>
                  )}

                  {isCurrent && index === 3 && (
                    <div className="mt-3 space-y-3">
                      <ServiceBlueprint phase={phase} zoomLevel={3} />
                      <ProblemPanel problem={phase.problem} phaseId={phase.id} />
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </PhaseShell>
  );
}
