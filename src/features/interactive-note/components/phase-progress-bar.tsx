"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function PhaseProgressBar() {
  const { content, viewPhaseId, getPhaseStatus, navigatePhase } = useNoteState();

  return (
    <nav aria-label="フェーズ進捗" className="flex min-w-0 flex-1 items-center gap-0.5">
      {content.phases.map((phase, index) => {
        const status = getPhaseStatus(phase.id);
        const isClickable = status !== "locked";
        const isCurrent = phase.id === viewPhaseId;
        const isLast = index === content.phases.length - 1;

        return (
          <div key={phase.id} className="flex min-w-0 flex-1 items-center gap-0.5">
            <button
              type="button"
              disabled={!isClickable}
              title={phase.title}
              onClick={() => navigatePhase(phase.id)}
              className={`group flex min-w-0 flex-1 flex-col items-center gap-1 rounded-md px-1 py-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 ${
                isClickable ? "cursor-pointer hover:bg-black/3" : "cursor-default"
              }`}
            >
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${
                  status === "locked"
                    ? "bg-rail-locked text-ink/40"
                    : isCurrent
                      ? "ring-2 ring-primary/30 ring-offset-1"
                      : ""
                }`}
                style={
                  status !== "locked"
                    ? {
                        backgroundColor: isCurrent ? phase.color : `${phase.color}33`,
                        color: isCurrent ? "white" : phase.color,
                      }
                    : undefined
                }
              >
                {index + 1}
              </span>
              <span
                className={`hidden max-w-full truncate text-[10px] leading-tight sm:block ${
                  isCurrent
                    ? "font-semibold text-ink"
                    : status === "done"
                      ? "text-ink/60"
                      : "text-ink/30"
                }`}
              >
                {phase.title.split(" — ")[0]}
              </span>
            </button>
            {!isLast && (
              <span
                className={`h-0.5 w-2 shrink-0 sm:w-4 ${
                  status === "done" ? "bg-rail-connected" : "bg-rail-locked"
                }`}
                aria-hidden
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
