"use client";

import {
  isProblemComplete,
  renderProblemText,
} from "@/src/features/interactive-note/lib/problem-template";
import type { Problem } from "@/src/features/interactive-note/schema/content-schema";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

type ProblemPanelProps = {
  problem: Problem;
  phaseId: string;
};

export function ProblemPanel({ problem, phaseId }: ProblemPanelProps) {
  const { state, completePhase } = useNoteState();
  const { filledBlanks } = state.progress.planning;
  const text = renderProblemText(problem, filledBlanks);
  const isComplete = isProblemComplete(problem, filledBlanks);
  const hasBlanks = Object.keys(filledBlanks).length > 0;

  return (
    <div className="rounded-lg bg-paper/60 px-4 py-3">
      <p className="text-[11px] font-semibold text-ink/50">課題（出口）</p>
      <p
        className={`mt-2 text-[13px] leading-relaxed ${
          hasBlanks ? "text-ink" : "text-ink/60 italic"
        }`}
      >
        {text}
      </p>
      {isComplete && (
        <button
          type="button"
          onClick={() => completePhase(phaseId)}
          className="mt-3 h-7 rounded-full bg-black/5 px-4 text-[11px] font-semibold text-primary transition-colors hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
        >
          次のフェーズへ
        </button>
      )}
    </div>
  );
}
