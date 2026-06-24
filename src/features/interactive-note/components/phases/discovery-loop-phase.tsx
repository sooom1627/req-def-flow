"use client";

import type { ReactNode } from "react";

import { AsisNarrativePanel } from "@/src/features/interactive-note/components/blueprint/asis-narrative-panel";
import { ProblemPanel } from "@/src/features/interactive-note/components/blueprint/problem-panel";
import { ServiceBlueprint } from "@/src/features/interactive-note/components/blueprint/service-blueprint";
import type { PhaseSlot } from "@/src/features/interactive-note/components/phase-view";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { PhaseFooterActions } from "@/src/features/interactive-note/components/phase-footer-actions";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { useNoteNavigation } from "@/src/features/interactive-note/hooks/use-note-navigation";
import {
  isProblemComplete,
  renderProblemText,
} from "@/src/features/interactive-note/lib/problem-template";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import type { DiscoveryLoopPhase } from "@/src/features/interactive-note/schema/content-schema";

type DiscoveryLoopPhaseViewProps = {
  phase: DiscoveryLoopPhase;
  slot: PhaseSlot;
};

function getCurrentActionIndex(completedIndexes: number[]): number {
  if (completedIndexes.length === 0) return 0;
  const maxCompleted = Math.max(...completedIndexes);
  return Math.min(maxCompleted + 1, 3);
}

function DiscoveryPanelContent({ phase }: { phase: DiscoveryLoopPhase }) {
  const { state, content } = useNoteState();
  const { completedActionIndexes, zoomLevel } = state.progress.planning;
  const currentActionIndex = getCurrentActionIndex(completedActionIndexes);

  return (
    <div className="space-y-4">
      {currentActionIndex === 0 && (
        <AsisNarrativePanel narrative={phase.asis.narrative} />
      )}

      {currentActionIndex === 1 && (
        <ServiceBlueprint blueprint={phase.blueprint} zoomLevel={1} mode="as_is" />
      )}

      {currentActionIndex === 2 && (
        <div className="space-y-3">
          <p className="text-[13px] text-ink/60">
            深掘り:{" "}
            <span className="font-medium text-ink">
              {content.engine.zoomLevels[zoomLevel - 1]}
            </span>
          </p>

          <ServiceBlueprint
            blueprint={phase.blueprint}
            zoomLevel={zoomLevel}
            mode="as_is"
          />
        </div>
      )}

      {currentActionIndex === 3 && (
        <div className="space-y-3">
          <ServiceBlueprint blueprint={phase.blueprint} zoomLevel={3} mode="as_is" />
          <ProblemPanel
            problem={phase.problem}
            stumbles={phase.blueprint.stumbles}
            originalNarrative={phase.asis.narrative}
          />
        </div>
      )}
    </div>
  );
}

export function DiscoveryLoopPhaseFooter({ phase }: { phase: DiscoveryLoopPhase }) {
  const {
    content,
    state,
    zoomDeeper,
    completePlanningAction,
    goBackPlanning,
    canGoBackPlanning,
  } = useNoteState();
  const { handleCompletePhase } = useNoteNavigation();
  const { completedActionIndexes, zoomLevel, filledBlanks } = state.progress.planning;
  const currentActionIndex = getCurrentActionIndex(completedActionIndexes);
  const canZoomDeeper =
    currentActionIndex === 2 && zoomLevel < 3 && completedActionIndexes.includes(1);
  const isPhaseDone = isPhaseComplete(phase, state.progress);
  const backLabel = content.ui.labels.prevStep;

  const wrapNext = (nextButton: ReactNode) => (
    <PhaseFooterActions
      canGoBack={canGoBackPlanning}
      backLabel={backLabel}
      onGoBack={goBackPlanning}
      nextButton={nextButton}
    />
  );

  if (currentActionIndex === 0 && phase.actions[0]?.nextLabel) {
    return wrapNext(
      <NextStepButton
        label={phase.actions[0].nextLabel}
        onClick={() => completePlanningAction(0)}
      />,
    );
  }

  if (currentActionIndex === 1 && phase.actions[1]?.nextLabel) {
    return wrapNext(
      <NextStepButton
        label={phase.actions[1].nextLabel}
        onClick={() => completePlanningAction(1)}
      />,
    );
  }

  if (currentActionIndex === 2) {
    const nextLabel = phase.actions[2]?.nextLabel ?? "";

    if (zoomLevel >= 3) {
      return wrapNext(
        <NextStepButton
          label={nextLabel}
          onClick={() => completePlanningAction(2)}
        />,
      );
    }

    return wrapNext(
      <NextStepButton
        label={phase.panelCopy.zoomDeeperLabel}
        disabled={!canZoomDeeper}
        onClick={zoomDeeper}
      />,
    );
  }

  if (currentActionIndex === 3) {
    const canProceed =
      isPhaseDone && isProblemComplete(phase.problem, filledBlanks);

    return wrapNext(
      <NextStepButton
        label="次のフェーズへ"
        disabled={!canProceed}
        onClick={() => handleCompletePhase(phase.id)}
      />,
    );
  }

  return null;
}

export function DiscoveryLoopPhaseView({ phase, slot }: DiscoveryLoopPhaseViewProps) {
  const { state } = useNoteState();
  const { completedActionIndexes } = state.progress.planning;
  const currentActionIndex = getCurrentActionIndex(completedActionIndexes);

  const summary = isProblemComplete(phase.problem, state.progress.planning.filledBlanks)
    ? renderProblemText(phase.problem, state.progress.planning.filledBlanks)
    : undefined;

  if (slot === "panel") {
    return <DiscoveryPanelContent phase={phase} />;
  }

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output={phase.output}
      summary={summary}
    >
      <ol className="divide-y divide-black/[0.06]">
        {phase.actions.map((action, index) => {
          const isCompleted = completedActionIndexes.includes(index);
          const isCurrent = index === currentActionIndex;
          const isFuture = index > currentActionIndex;

          return (
            <li key={action.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-start gap-2">
                <span
                  className={`mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-[6px] text-[10px] font-medium ${
                    isCompleted
                      ? "bg-black/[0.04] text-ink/40"
                      : isCurrent
                        ? "bg-black/[0.06] text-ink"
                        : "bg-black/[0.02] text-ink/30"
                  }`}
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[13px] ${
                      isCompleted
                        ? "text-ink/50"
                        : isFuture
                          ? "text-ink/30"
                          : "font-medium text-ink"
                    }`}
                  >
                    {action.label}
                  </p>
                  {isCurrent && action.hint && (
                    <p className="mt-1 text-[13px] text-ink/60">{action.hint}</p>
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
