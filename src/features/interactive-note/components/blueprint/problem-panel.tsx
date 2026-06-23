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
    <div className="space-y-4 rounded-2xl border border-black/6 bg-white/80 px-4 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
      <div>
        <p className="text-[11px] font-semibold text-ink/40">課題（成果物）</p>

        <div className="mt-3 grid gap-3">
          <div className="rounded-xl border border-black/6 bg-surface-muted/80 px-3 py-2.5">
            <p className="text-[11px] font-semibold text-ink/40">{originalChallenge}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/70">
              {originalNarrative}
            </p>
          </div>

          <div className="rounded-xl border border-black/6 bg-white px-3 py-2.5">
            <p className="text-[11px] font-semibold text-ink/40">{discoveredChallenge}</p>
            {hasDiscoveredChallenge ? (
              <p className="mt-1 text-[13px] leading-relaxed text-ink">
                {discoveredParts.map((part, index) =>
                  part.highlight ? (
                    <span
                      key={index}
                      className="rounded-sm px-0.5 font-medium"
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
              <p className="mt-1 text-[13px] leading-relaxed text-ink/60 italic">
                {problem.initial}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
