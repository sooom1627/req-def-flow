"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { useNoteNavigation } from "@/src/features/interactive-note/hooks/use-note-navigation";

export function PhaseProgressBar() {
  const { content, viewPhaseId, getPhaseStatus } = useNoteState();
  const { handleNavigatePhase } = useNoteNavigation();

  return (
    <nav
      aria-label="フェーズ進捗"
      className="flex min-w-0 flex-1 items-start gap-1 rounded-md border border-black/[0.06] bg-[#fafbfc] p-1 shadow-[0_1px_2px_rgba(0,0,0,0.01)]"
    >
      {content.phases.map((phase, index) => {
        const status = getPhaseStatus(phase.id);
        const isClickable = status !== "locked";
        const isCurrent = phase.id === viewPhaseId;
        const isLast = index === content.phases.length - 1;

        return (
          <div key={phase.id} className="flex min-w-0 flex-1 items-center gap-1">
            <button
              type="button"
              disabled={!isClickable}
              title={phase.title}
              onClick={() => handleNavigatePhase(phase.id)}
              className={`group flex min-w-0 flex-1 flex-col items-start gap-1 rounded-[4px] px-2 py-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 ${
                isCurrent
                  ? "bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.04]"
                  : isClickable
                    ? "cursor-pointer hover:bg-black/[0.03]"
                    : "cursor-default opacity-50"
              }`}
            >
              <span
                className={`flex h-1.5 w-full overflow-hidden rounded-full bg-black/6 transition-colors ${
                  status === "locked"
                    ? ""
                    : isCurrent
                      ? "ring-1 ring-primary/20"
                      : ""
                }`}
                style={
                  status !== "locked"
                    ? {
                        backgroundColor: isCurrent ? phase.color : `${phase.color}38`,
                      }
                    : undefined
                }
                aria-hidden
              />
              <span
                className={`flex max-w-full items-center gap-1 truncate text-[10.5px] leading-tight tracking-tight ${
                  isCurrent
                    ? "font-medium text-ink"
                    : status === "done"
                      ? "text-ink/60"
                      : "text-ink/30"
                }`}
              >
                <span className="font-mono text-[9px] text-ink/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="hidden truncate sm:inline">{phase.title.split(" — ")[0]}</span>
              </span>
            </button>
            {!isLast && (
              <span
                className={`mt-2.5 h-px w-2 shrink-0 sm:w-4 ${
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
