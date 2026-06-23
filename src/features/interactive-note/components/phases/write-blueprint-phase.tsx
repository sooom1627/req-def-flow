"use client";

import { FlagsSummaryPanel } from "@/src/features/interactive-note/components/blueprint/flags-summary-panel";
import { ServiceBlueprint } from "@/src/features/interactive-note/components/blueprint/service-blueprint";
import { ToBeNarrativePanel } from "@/src/features/interactive-note/components/blueprint/to-be-narrative-panel";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import type { WriteBlueprintPhase } from "@/src/features/interactive-note/schema/content-schema";

type WriteBlueprintPhaseViewProps = {
  phase: WriteBlueprintPhase;
};

function getCurrentStepIndex(completedIndexes: number[]): number {
  if (completedIndexes.length === 0) return 0;
  const maxCompleted = Math.max(...completedIndexes);
  return Math.min(maxCompleted + 1, 3);
}

function NextStepButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-auto min-h-7 rounded-full bg-black/5 px-3 py-1.5 text-left text-[11px] font-semibold whitespace-normal text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
    >
      {label}
    </button>
  );
}

export function WriteBlueprintPhaseView({ phase }: WriteBlueprintPhaseViewProps) {
  const {
    state,
    content,
    writeAction,
    completeReqWriteStep,
    reqWriteZoomDeeper,
  } = useNoteState();
  const { completedStepIndexes, zoomLevel, writtenActionIndexes, flags } =
    state.progress.reqWrite;
  const currentStepIndex = getCurrentStepIndex(completedStepIndexes);
  const isComplete = isPhaseComplete(phase, state.progress);

  const canZoomDeeper =
    currentStepIndex === 2 && zoomLevel < 3 && completedStepIndexes.includes(1);
  const allActionsWritten =
    writtenActionIndexes.length === phase.writeActions.length;
  const canCompleteDetail =
    currentStepIndex === 2 && zoomLevel >= 3 && allActionsWritten;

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
    Record<string, (typeof flags)[number]>
  >((acc, action, index) => {
    if (action.flag && writtenActionIndexes.includes(index)) {
      acc[action.columnId] = action.flag;
    }
    return acc;
  }, {});

  const summary = isComplete
    ? `${flags.length}件の論点を旗として立て、${phase.writeActions.length}アクションを書き切りました`
    : undefined;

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

                  {isCurrent && index === 0 && step.nextLabel && (
                    <div className="mt-3">
                      <ToBeNarrativePanel
                        narrative={phase.toBe.narrative}
                        nextLabel={step.nextLabel}
                        onComplete={() => completeReqWriteStep(0)}
                      />
                    </div>
                  )}

                  {isCurrent && index === 1 && step.nextLabel && (
                    <div className="mt-3 space-y-3">
                      <ServiceBlueprint
                        blueprint={phase.blueprint}
                        zoomLevel={1}
                        mode="to_be"
                      />
                      <NextStepButton
                        label={step.nextLabel}
                        onClick={() => completeReqWriteStep(1)}
                      />
                    </div>
                  )}

                  {isCurrent && index === 2 && step.nextLabel && (
                    <div className="mt-3 space-y-3">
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

                      {canZoomDeeper && (
                        <button
                          type="button"
                          onClick={reqWriteZoomDeeper}
                          className="h-7 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
                        >
                          もう一段細かく見る
                        </button>
                      )}

                      {canCompleteDetail && (
                        <NextStepButton
                          label={step.nextLabel}
                          onClick={() => completeReqWriteStep(2)}
                        />
                      )}
                    </div>
                  )}

                  {isCurrent && index === 3 && (
                    <div className="mt-3">
                      <FlagsSummaryPanel phase={phase} flags={flags} />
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
