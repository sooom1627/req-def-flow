"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function PhaseStepper() {
  const { content, getPhaseStatus, setActivePhase, expandPhase } =
    useNoteState();

  return (
    <nav aria-label="フェーズ進捗" className="flex items-center gap-1">
      {content.phases.map((phase, index) => {
        const status = getPhaseStatus(phase.id);
        const isClickable = status !== "locked";
        const isLast = index === content.phases.length - 1;

        return (
          <div key={phase.id} className="flex items-center gap-1">
            <button
              type="button"
              disabled={!isClickable}
              onClick={() => {
                if (status === "done") {
                  expandPhase(phase.id);
                } else {
                  setActivePhase(phase.id);
                }
              }}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 ${
                status === "active"
                  ? "bg-primary/10 text-primary"
                  : status === "done"
                    ? "bg-black/5 text-ink/60 hover:bg-black/8"
                    : "text-ink/30 cursor-default"
              }`}
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{
                  backgroundColor:
                    status === "locked" ? "var(--rail-locked)" : phase.color,
                }}
                aria-hidden
              />
              <span className="hidden sm:inline">{phase.title}</span>
              <span className="sm:hidden">{index + 1}</span>
            </button>
            {!isLast && (
              <span
                className={`h-px w-3 shrink-0 ${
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
