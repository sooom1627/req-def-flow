"use client";

import type { Flag } from "@/src/features/interactive-note/schema/content-schema";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import type { WriteBlueprintPhase } from "@/src/features/interactive-note/schema/content-schema";

type FlagsSummaryPanelProps = {
  phase: WriteBlueprintPhase;
  flags: Flag[];
};

export function FlagsSummaryPanel({ phase, flags }: FlagsSummaryPanelProps) {
  const { state, completePhase } = useNoteState();
  const isComplete = isPhaseComplete(phase, state.progress);

  return (
    <div className="rounded-lg bg-paper/60 px-4 py-3">
      <p className="text-[11px] font-semibold text-ink/50">論点（出口）</p>
      {flags.length === 0 ? (
        <p className="mt-2 text-[13px] italic text-ink/60">
          書き切りの途中で立った論点はありません
        </p>
      ) : (
        <ul className="mt-2 space-y-2">
          {flags.map((flag) => (
            <li
              key={flag.id}
              className="rounded-lg border border-black/6 bg-white px-3 py-2 text-[13px] text-ink/70"
            >
              {flag.q}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-[13px] text-ink/60">
        {phase.writeActions.length}アクションを書き切りました。この場では論点を解きません。
      </p>
      {isComplete && (
        <button
          type="button"
          onClick={() => completePhase(phase.id)}
          className="mt-3 h-7 rounded-full bg-black/5 px-4 text-[11px] font-semibold text-primary transition-colors hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
        >
          次のフェーズへ
        </button>
      )}
    </div>
  );
}
