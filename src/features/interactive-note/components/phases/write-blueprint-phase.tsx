"use client";

import { FlagsSummaryPanel } from "@/src/features/interactive-note/components/blueprint/flags-summary-panel";
import { PanelInfoCard } from "@/src/features/interactive-note/components/blueprint/panel-info-card";
import { PanelTaskHeader } from "@/src/features/interactive-note/components/blueprint/panel-task-header";
import { ServiceBlueprint } from "@/src/features/interactive-note/components/blueprint/service-blueprint";
import { ToBeNarrativePanel } from "@/src/features/interactive-note/components/blueprint/to-be-narrative-panel";
import { StumbleResolutionCard } from "@/src/features/interactive-note/components/blueprint/stumble-resolution-card";
import { WriteActionPanel } from "@/src/features/interactive-note/components/blueprint/write-action-panel";
import type { PhaseSlot } from "@/src/features/interactive-note/components/interactive-note";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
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
  const currentActionNumber =
    nextUnwrittenIndex >= 0 ? nextUnwrittenIndex + 1 : totalActions;
  const progressLabel = `${currentActionNumber}/${totalActions}`;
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
        <ToBeNarrativePanel narrative={phase.toBe.narrative} />
      )}

      {currentStepIndex === 1 && (
        <ServiceBlueprint blueprint={phase.blueprint} zoomLevel={1} mode="to_be" />
      )}

      {currentStepIndex === 2 && (
        <div className="space-y-3">
          <p className="text-[13px] text-ink/60">
            深掘り:{" "}
            <span className="font-medium text-ink">
              {content.engine.zoomLevels[zoomLevel - 1]}
            </span>
          </p>

          {zoomLevel === 2 && (
            <>
              <PanelTaskHeader
                title={panelCopy.zoom2HeaderTitle}
                body={panelCopy.zoom2HeaderBody}
              />
              <PanelInfoCard
                title={panelCopy.zoom2PromptTitle}
                body={panelCopy.zoom2PromptBody}
              />
            </>
          )}

          {zoomLevel === 3 && (
            <PanelInfoCard
              title={panelCopy.zoom3InfoTitle}
              body={panelCopy.zoom3InfoBody}
            />
          )}

          {zoomLevel === 3 && !allActionsWritten && (
            <PanelTaskHeader
              title={panelCopy.confirmHeaderTitle}
              body={
                isLastAction
                  ? panelCopy.confirmHeaderBodyLast
                  : panelCopy.confirmHeaderBody
              }
              progress={progressLabel}
            />
          )}

          {zoomLevel === 3 && allActionsWritten && (
            <PanelTaskHeader
              title={panelCopy.allDoneTitle}
              body={panelCopy.allDoneBody}
            />
          )}

          <ServiceBlueprint
            blueprint={phase.blueprint}
            zoomLevel={zoomLevel}
            mode="to_be"
            writtenColumnIds={writtenColumnIds}
            activeColumnId={activeColumnId}
            flagsByColumnId={flagsByColumnId}
          />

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
        </div>
      )}

      {currentStepIndex === 3 && (
        <FlagsSummaryPanel phase={phase} flags={state.progress.reqWrite.flags} />
      )}
    </div>
  );
}

export function WriteBlueprintPhaseFooter({ phase }: { phase: WriteBlueprintPhase }) {
  const { state, content, writeAction, reqWriteZoomDeeper, completeReqWriteStep, completePhase } =
    useNoteState();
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

  const confirmLabel = isLastAction
    ? content.ui.labels.confirmWriteActionLast
    : content.ui.labels.confirmWriteAction;

  if (currentStepIndex === 0 && phase.steps[0]?.nextLabel) {
    return (
      <NextStepButton
        label={phase.steps[0].nextLabel}
        onClick={() => completeReqWriteStep(0)}
      />
    );
  }

  if (currentStepIndex === 1 && phase.steps[1]?.nextLabel) {
    return (
      <NextStepButton
        label={phase.steps[1].nextLabel}
        onClick={() => completeReqWriteStep(1)}
      />
    );
  }

  if (currentStepIndex === 2) {
    const stepNextLabel = phase.steps[2]?.nextLabel ?? "";

    if (allActionsWritten && zoomLevel >= 3) {
      return (
        <NextStepButton
          label={stepNextLabel}
          onClick={() => completeReqWriteStep(2)}
        />
      );
    }

    if (zoomLevel >= 3 && nextUnwrittenIndex >= 0) {
      const action = phase.writeActions[nextUnwrittenIndex];

      return (
        <NextStepButton
          label={confirmLabel}
          disabled={!action}
          onClick={() => {
            if (!action) return;
            writeAction(nextUnwrittenIndex, action.flag);
          }}
        />
      );
    }

    return (
      <NextStepButton
        label={phase.panelCopy.zoomDeeperLabel}
        disabled={!canZoomDeeper}
        onClick={reqWriteZoomDeeper}
      />
    );
  }

  if (currentStepIndex === 3) {
    return (
      <NextStepButton
        label="次のフェーズへ"
        disabled={!isComplete}
        onClick={() => completePhase(phase.id)}
      />
    );
  }

  return null;
}

export function WriteBlueprintPhaseView({ phase, slot }: WriteBlueprintPhaseViewProps) {
  const { state, content } = useNoteState();
  const { completedStepIndexes, flags } = state.progress.reqWrite;
  const currentStepIndex = getCurrentStepIndex(completedStepIndexes);
  const isComplete = isPhaseComplete(phase, state.progress);
  const stumbleResolutions = getStumbleResolutions(content, state.progress);

  const summary = isComplete
    ? `${flags.length}件の論点を旗として立て、${phase.writeActions.length}アクションを書き切りました`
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
      <StumbleResolutionCard
        title={phase.panelCopy.resolveTableTitle}
        resolutions={stumbleResolutions}
      />

      <div className="mb-4 rounded-2xl border border-black/6 bg-white/70 px-3.5 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
        <p className="text-[11px] font-semibold text-ink/40">{content.engine.name}</p>
        <p className="mt-0.5 text-[13px] text-ink/70">
          {content.engine.loop.join(" → ")}
        </p>
        <p className="mt-1 text-[13px] text-ink/60">{phase.rule}</p>
      </div>

      <ol className="divide-y divide-black/6">
        {phase.steps.map((step, index) => {
          const isCompleted = completedStepIndexes.includes(index);
          const isCurrent = index === currentStepIndex;
          const isFuture = index > currentStepIndex;

          return (
            <li key={step.id} className="py-3 first:pt-0 last:pb-0">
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
