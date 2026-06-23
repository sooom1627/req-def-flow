"use client";

import {
  renderProblemText,
} from "@/src/features/interactive-note/lib/problem-template";
import type { Problem, Stumble } from "@/src/features/interactive-note/schema/content-schema";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

type ProblemPanelProps = {
  problem: Problem;
  stumbles: Stumble[];
};

export function ProblemPanel({ problem, stumbles }: ProblemPanelProps) {
  const { state, content, carryStumble } = useNoteState();
  const { filledBlanks, carriedStumbleIds } = state.progress.planning;
  const text = renderProblemText(problem, filledBlanks);
  const hasBlanks = Object.keys(filledBlanks).length > 0;
  const stumbleColor = content.ui.palette.stumble;
  const { addedStumble } = content.ui.labels;

  return (
    <div className="space-y-4 rounded-lg bg-paper/60 px-4 py-3">
      <div>
        <p className="text-[11px] font-semibold text-ink/50">つまずきから選ぶ</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stumbles.map((stumble) => {
            const isCarried = carriedStumbleIds.includes(stumble.id);

            return (
              <button
                key={stumble.id}
                type="button"
                disabled={isCarried}
                onClick={() => carryStumble(stumble)}
                className={`inline-flex max-w-full items-center gap-1 rounded px-2 py-1 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 disabled:cursor-default ${
                  isCarried ? "opacity-50" : "hover:opacity-80"
                }`}
                style={{ backgroundColor: `${stumbleColor}18` }}
              >
                <span
                  className="inline-flex size-3.5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white"
                  style={{ backgroundColor: stumbleColor }}
                  aria-hidden
                >
                  !
                </span>
                <span
                  className={`truncate text-[11px] leading-tight ${
                    isCarried ? "text-ink/40 line-through" : ""
                  }`}
                  style={{ color: isCarried ? undefined : stumbleColor }}
                >
                  {stumble.label}
                </span>
                {isCarried && (
                  <span className="text-[10px] text-ink/40">{addedStumble}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold text-ink/50">課題（出口）</p>
        <p
          className={`mt-2 text-[13px] leading-relaxed ${
            hasBlanks ? "text-ink" : "text-ink/60 italic"
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  );
}
