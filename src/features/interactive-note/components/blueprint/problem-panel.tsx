"use client";

import {
  hasAnyFilledBlanks,
  mergeStumbleFills,
  splitProblemText,
} from "@/src/features/interactive-note/lib/problem-template";
import type { Problem, Stumble } from "@/src/features/interactive-note/schema/content-schema";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

type ProblemPanelProps = {
  problem: Problem;
  stumbles: Stumble[];
  originalNarrative: string;
};

export function ProblemPanel({
  problem,
  stumbles,
  originalNarrative,
}: ProblemPanelProps) {
  const { state, content } = useNoteState();
  const { filledBlanks } = state.progress.planning;
  const mergedFills = {
    ...mergeStumbleFills(stumbles),
    ...filledBlanks,
  };
  const hasDiscoveredChallenge = hasAnyFilledBlanks(mergedFills);
  const discoveredParts = splitProblemText(problem, mergedFills);
  const stumbleColor = content.ui.palette.stumble;
  const { originalChallenge, discoveredChallenge } = content.ui.labels;

  return (
    <div className="space-y-4 rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div>
        <p className="text-[12px] font-medium text-ink/50">課題（成果物）</p>

        <div className="mt-4 grid gap-3">
          <div className="rounded-md border border-black/[0.08] bg-[#fafbfc] px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
            <p className="text-[11.5px] font-medium text-ink/40">{originalChallenge}</p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/70">
              {originalNarrative}
            </p>
          </div>

          <div className="rounded-md border border-black/[0.08] bg-white px-4 py-3 shadow-sm">
            <p className="text-[11.5px] font-medium text-ink/40">{discoveredChallenge}</p>
            {hasDiscoveredChallenge ? (
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink">
                {discoveredParts.map((part, index) =>
                  part.highlight ? (
                    <span
                      key={index}
                      className="rounded-[3px] px-1 font-semibold"
                      style={{
                        color: stumbleColor,
                        backgroundColor: `${stumbleColor}18`,
                      }}
                    >
                      {part.text}
                    </span>
                  ) : (
                    <span key={index}>{part.text}</span>
                  ),
                )}
              </p>
            ) : (
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/60 italic">
                {problem.initial}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
