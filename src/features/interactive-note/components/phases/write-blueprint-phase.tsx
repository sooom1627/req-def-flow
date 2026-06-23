"use client";

import { FlagsSummaryPanel } from "@/src/features/interactive-note/components/blueprint/flags-summary-panel";
import { ServiceBlueprint } from "@/src/features/interactive-note/components/blueprint/service-blueprint";
import { ToBeNarrativePanel } from "@/src/features/interactive-note/components/blueprint/to-be-narrative-panel";
import type { PhaseSlot } from "@/src/features/interactive-note/components/interactive-note";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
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
  const { state, content, writeAction } = useNoteState();
  const { completedStepIndexes, zoomLevel, writtenActionIndexes } =
    state.progress.reqWrite;
  const currentStepIndex = getCurrentStepIndex(completedStepIndexes);

  const nextUnwrittenIndex = phase.writeActions.findIndex(
    (_, index) => !writtenActionIndexes.includes(index),
  );
  const activeColumnId =
    nextUnwrittenIndex >= 0
      ? phase.writeActions[nextUnwrittenIndex]?.columnId ?? null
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
          <ServiceBlueprint
            blueprint={phase.blueprint}
            zoomLevel={zoomLevel}
            mode="to_be"
            writtenColumnIds={writtenColumnIds}
            activeColumnId={activeColumnId}
            flagsByColumnId={flagsByColumnId}
          />

          {zoomLevel >= 2 && nextUnwrittenIndex >= 0 && (
            <div className="rounded-lg border border-black/6 bg-white px-3 py-2.5">
              <p className="text-[13px] text-ink">
                {phase.writeActions[nextUnwrittenIndex]?.act}
              </p>
              {phase.writeActions[nextUnwrittenIndex]?.flag && (
                <p className="mt-1 text-[11px] text-ink/40">
                  論点: {phase.writeActions[nextUnwrittenIndex]?.flag?.q}
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  const action = phase.writeActions[nextUnwrittenIndex];
                  if (!action) return;
                  writeAction(nextUnwrittenIndex, action.flag);
                }}
                className="mt-2 h-7 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
              >
                {content.ui.labels.confirmWriteAction}
              </button>
            </div>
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
  const { state, completeReqWriteStep, reqWriteZoomDeeper, completePhase } =
    useNoteState();
  const { completedStepIndexes, zoomLevel, writtenActionIndexes } =
    state.progress.reqWrite;
  const currentStepIndex = getCurrentStepIndex(completedStepIndexes);

  const canZoomDeeper =
    currentStepIndex === 2 && zoomLevel < 3 && completedStepIndexes.includes(1);
  const allActionsWritten =
    writtenActionIndexes.length === phase.writeActions.length;
  const canCompleteDetail =
    currentStepIndex === 2 && zoomLevel >= 3 && allActionsWritten;
  const isComplete = isPhaseComplete(phase, state.progress);

  if (currentStepIndex === 0 && phase.steps[0]?.nextLabel) {
    return (
      <div className="ml-auto">
        <NextStepButton
          label={phase.steps[0].nextLabel}
          onClick={() => completeReqWriteStep(0)}
        />
      </div>
    );
  }

  if (currentStepIndex === 1 && phase.steps[1]?.nextLabel) {
    return (
      <div className="ml-auto">
        <NextStepButton
          label={phase.steps[1].nextLabel}
          onClick={() => completeReqWriteStep(1)}
        />
      </div>
    );
  }

  if (currentStepIndex === 2) {
    return (
      <div className="flex w-full items-center justify-between gap-3">
        <div>
          {canZoomDeeper && (
            <NextStepButton
              label="もう一段細かく見る"
              variant="secondary"
              onClick={reqWriteZoomDeeper}
            />
          )}
        </div>
        <div>
          {canCompleteDetail && phase.steps[2]?.nextLabel && (
            <NextStepButton
              label={phase.steps[2].nextLabel}
              onClick={() => completeReqWriteStep(2)}
            />
          )}
        </div>
      </div>
    );
  }

  if (currentStepIndex === 3 && isComplete) {
    return (
      <div className="ml-auto">
        <NextStepButton
          label="次のフェーズへ"
          onClick={() => completePhase(phase.id)}
        />
      </div>
    );
  }

  return null;
}

export function WriteBlueprintPhaseView({ phase, slot }: WriteBlueprintPhaseViewProps) {
  const { state, content } = useNoteState();
  const { completedStepIndexes, flags } = state.progress.reqWrite;
  const currentStepIndex = getCurrentStepIndex(completedStepIndexes);
  const isComplete = isPhaseComplete(phase, state.progress);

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
      <div className="mb-4 rounded-lg bg-paper/60 px-3 py-2">
        <p className="text-[11px] font-semibold text-ink/50">{content.engine.name}</p>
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
