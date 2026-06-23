"use client";

import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import type { WriteBlueprintPhase } from "@/src/features/interactive-note/schema/content-schema";

type WriteBlueprintPhaseViewProps = {
  phase: WriteBlueprintPhase;
};

export function WriteBlueprintPhaseView({ phase }: WriteBlueprintPhaseViewProps) {
  const { state, writeAction, completePhase } = useNoteState();
  const { writtenActionIndexes, flags } = state.progress.reqWrite;
  const isComplete = isPhaseComplete(phase, state.progress);
  const summary = isComplete
    ? `${flags.length}件の論点を旗として立て、${phase.actions.length}アクションを書き切りました`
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
        <p className="text-[13px] text-ink/60">{phase.rule}</p>
        <ol className="divide-y divide-black/6">
          {phase.actions.map((action, index) => {
            const isWritten = writtenActionIndexes.includes(index);
            return (
              <li key={action.act} className="flex items-center justify-between gap-3 py-2.5">
                <span
                  className={`text-[13px] ${isWritten ? "text-ink/50 line-through" : "text-ink"}`}
                >
                  {action.act}
                  {action.flag && !isWritten && (
                    <span className="ml-2 text-[11px] text-ink/40">
                      （論点: {action.flag.q}）
                    </span>
                  )}
                </span>
                {!isWritten && (
                  <button
                    type="button"
                    onClick={() => writeAction(index, action.flag)}
                    className="h-7 shrink-0 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
                  >
                    書き切る
                  </button>
                )}
              </li>
            );
          })}
        </ol>
        {flags.length > 0 && (
          <div className="rounded-lg bg-paper/60 px-3 py-2">
            <p className="text-[11px] font-semibold text-ink/50">立った論点</p>
            <ul className="mt-1 space-y-1">
              {flags.map((flag) => (
                <li key={flag.id} className="text-[13px] text-ink/70">
                  {flag.q}
                </li>
              ))}
            </ul>
          </div>
        )}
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
