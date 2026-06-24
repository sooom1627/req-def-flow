"use client";

import type { ReactNode } from "react";

import { FlagsSummaryPanel } from "@/src/features/interactive-note/components/blueprint/flags-summary-panel";
import { PanelTaskHeader } from "@/src/features/interactive-note/components/blueprint/panel-task-header";
import { ServiceBlueprint } from "@/src/features/interactive-note/components/blueprint/service-blueprint";
import { ToBeNarrativePanel } from "@/src/features/interactive-note/components/blueprint/to-be-narrative-panel";
import { StumbleResolutionCard } from "@/src/features/interactive-note/components/blueprint/stumble-resolution-card";
import { WriteActionPanel } from "@/src/features/interactive-note/components/blueprint/write-action-panel";
import type { PhaseSlot } from "@/src/features/interactive-note/components/phase-view";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { PhaseFooterActions } from "@/src/features/interactive-note/components/phase-footer-actions";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { useNoteNavigation } from "@/src/features/interactive-note/hooks/use-note-navigation";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import {
  getResolvedStumbleLabel,
  getStumbleResolutions,
} from "@/src/features/interactive-note/lib/stumble-resolutions";
import type { WriteBlueprintPhase } from "@/src/features/interactive-note/schema/content-schema";

type WriteBlueprintPhaseViewProps = {
  phase: WriteBlueprintPhase;
  slot: PhaseSlot;
};

function getCurrentStepIndex(completedIndexes: number[]): number {
  if (completedIndexes.length === 0) return 0;
  const maxCompleted = Math.max(...completedIndexes);
  return Math.min(maxCompleted + 1, 3);
}

function WriteBlueprintPanelContent({ phase }: { phase: WriteBlueprintPhase }) {
  const { state, content } = useNoteState();
  const { completedStepIndexes, zoomLevel, writtenActionIndexes } =
    state.progress.reqWrite;
  const currentStepIndex = getCurrentStepIndex(completedStepIndexes);
  const { panelCopy } = phase;
  const stumbleResolutions = getStumbleResolutions(content, state.progress);

  const nextUnwrittenIndex = phase.writeActions.findIndex(
    (_, index) => !writtenActionIndexes.includes(index),
  );
  const activeColumnId =
    nextUnwrittenIndex >= 0
      ? (phase.writeActions[nextUnwrittenIndex]?.columnId ?? null)
      : null;

  const writtenColumnIds = phase.writeActions
    .filter((_, index) => writtenActionIndexes.includes(index))
    .map((action) => action.columnId);

  const flagsByColumnId = phase.writeActions.reduce<
    Record<string, (typeof state.progress.reqWrite.flags)[number]>
  >((acc, action, index) => {
    if (action.flag && writtenActionIndexes.includes(index)) {
      acc[action.columnId] = action.flag;
    }
    return acc;
  }, {});

  const totalActions = phase.writeActions.length;
  const allActionsWritten = writtenActionIndexes.length === totalActions;
  const isLastAction = nextUnwrittenIndex === totalActions - 1;
  const nextAction =
    nextUnwrittenIndex >= 0 ? phase.writeActions[nextUnwrittenIndex] : null;
  const resolvedStumbleLabel = getResolvedStumbleLabel(
    content,
    state.progress,
    nextAction?.resolvesStumbleId,
  );

  return (
    <div className="space-y-4">
      {currentStepIndex === 0 && (
        <div className="space-y-4">
          <StumbleResolutionCard
            title={panelCopy.resolveTableTitle}
            resolutions={stumbleResolutions}
          />
          {stumbleResolutions.length > 0 && (
              <div className="flex justify-center py-0.5" aria-hidden>
                <span className="text-[15px] font-medium leading-none text-ink/30">↓</span>
              </div>
          )}
          <ToBeNarrativePanel narrative={phase.toBe.narrative} />
        </div>
      )}

      {currentStepIndex === 1 && (
        <ServiceBlueprint blueprint={phase.blueprint} zoomLevel={1} mode="to_be" />
      )}

      {currentStepIndex === 2 && (
        <div className="space-y-3">
          {zoomLevel >= 3 && nextUnwrittenIndex >= 0 && nextAction && (
            <WriteActionPanel
              actionIndex={nextUnwrittenIndex}
              totalActions={totalActions}
              act={nextAction.act}
              flag={nextAction.flag}
              panelCopy={panelCopy}
              isLast={isLastAction}
              resolvedStumbleLabel={resolvedStumbleLabel}
            />
          )}

          {zoomLevel === 3 && allActionsWritten && (
            <PanelTaskHeader
              title={panelCopy.allDoneTitle}
              body={panelCopy.allDoneBody}
            />
          )}

          <p className="text-[13px] text-ink/60">
            深掘り:{" "}
            <span className="font-medium text-ink">
              {content.engine.zoomLevels[zoomLevel - 1]}
            </span>
          </p>

          <ServiceBlueprint
            blueprint={phase.blueprint}
            zoomLevel={zoomLevel}
            mode="to_be"
            writtenColumnIds={writtenColumnIds}
            activeColumnId={activeColumnId}
            flagsByColumnId={flagsByColumnId}
          />
        </div>
      )}

      {currentStepIndex === 3 && (
        <FlagsSummaryPanel flags={state.progress.reqWrite.flags} />
      )}
    </div>
  );
}

export function WriteBlueprintPhaseFooter({ phase }: { phase: WriteBlueprintPhase }) {
  const {
    state,
    content,
    writeAction,
    reqWriteZoomDeeper,
    completeReqWriteStep,
    goBackReqWrite,
    canGoBackReqWrite,
  } = useNoteState();
  const { handleCompletePhase } = useNoteNavigation();
  const { completedStepIndexes, zoomLevel, writtenActionIndexes } =
    state.progress.reqWrite;
  const currentStepIndex = getCurrentStepIndex(completedStepIndexes);

  const nextUnwrittenIndex = phase.writeActions.findIndex(
    (_, index) => !writtenActionIndexes.includes(index),
  );
  const totalActions = phase.writeActions.length;
  const isLastAction = nextUnwrittenIndex === totalActions - 1;
  const canZoomDeeper =
    currentStepIndex === 2 && zoomLevel < 3 && completedStepIndexes.includes(1);
  const allActionsWritten = writtenActionIndexes.length === totalActions;
  const isComplete = isPhaseComplete(phase, state.progress);
  const backLabel = content.ui.labels.prevStep;

  const confirmLabel = isLastAction
    ? content.ui.labels.confirmWriteActionLast
    : content.ui.labels.confirmWriteAction;

  const wrapNext = (nextButton: ReactNode) => (
    <PhaseFooterActions
      canGoBack={canGoBackReqWrite}
      backLabel={backLabel}
      onGoBack={goBackReqWrite}
      nextButton={nextButton}
    />
  );

  if (currentStepIndex === 0 && phase.steps[0]?.nextLabel) {
    return wrapNext(
      <NextStepButton
        label={phase.steps[0].nextLabel}
        onClick={() => completeReqWriteStep(0)}
      />,
    );
  }

  if (currentStepIndex === 1 && phase.steps[1]?.nextLabel) {
    return wrapNext(
      <NextStepButton
        label={phase.steps[1].nextLabel}
        onClick={() => completeReqWriteStep(1)}
      />,
    );
  }

  if (currentStepIndex === 2) {
    const stepNextLabel = phase.steps[2]?.nextLabel ?? "";

    if (allActionsWritten && zoomLevel >= 3) {
      return wrapNext(
        <NextStepButton
          label={stepNextLabel}
          onClick={() => completeReqWriteStep(2)}
        />,
      );
    }

    if (zoomLevel >= 3 && nextUnwrittenIndex >= 0) {
      const action = phase.writeActions[nextUnwrittenIndex];

      return wrapNext(
        <NextStepButton
          label={confirmLabel}
          disabled={!action}
          onClick={() => {
            if (!action) return;
            writeAction(nextUnwrittenIndex, action.flag);
          }}
        />,
      );
    }

    return wrapNext(
      <NextStepButton
        label={phase.panelCopy.zoomDeeperLabel}
        disabled={!canZoomDeeper}
        onClick={reqWriteZoomDeeper}
      />,
    );
  }

  if (currentStepIndex === 3) {
    return wrapNext(
      <NextStepButton
        label="次のフェーズへ"
        disabled={!isComplete}
        onClick={() => handleCompletePhase(phase.id)}
      />,
    );
  }

  return null;
}

export function WriteBlueprintPhaseView({ phase, slot }: WriteBlueprintPhaseViewProps) {
  const { state } = useNoteState();
  const { completedStepIndexes, flags } = state.progress.reqWrite;
  const currentStepIndex = getCurrentStepIndex(completedStepIndexes);
  const isComplete = isPhaseComplete(phase, state.progress);

  const summary = isComplete
    ? `${flags.length}件の論点を旗として立て、${phase.writeActions.length}アクションを確定しました`
    : undefined;

  if (slot === "panel") {
    return <WriteBlueprintPanelContent phase={phase} />;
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
        {phase.steps.map((step, index) => {
          const isCompleted = completedStepIndexes.includes(index);
          const isCurrent = index === currentStepIndex;
          const isFuture = index > currentStepIndex;

          return (
            <li key={step.id} className="py-3 first:pt-0 last:pb-0">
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
                    {step.label}
                  </p>
                  {isCurrent && step.hint && (
                    <p className="mt-1 text-[13px] text-ink/60">{step.hint}</p>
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
