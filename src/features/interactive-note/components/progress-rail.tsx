"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import type { PhaseStatus } from "@/src/features/interactive-note/context/note-state-context";

function getSegmentColor(fromStatus: PhaseStatus): string {
  if (fromStatus === "locked") return "bg-rail-locked";
  return "bg-rail-connected";
}

function getTitleClass(status: PhaseStatus): string {
  if (status === "locked") return "text-ink/40";
  if (status === "done") return "text-ink/70";
  return "text-ink";
}

export function ProgressRail() {
  const { content, getPhaseStatus, setActivePhase } = useNoteState();
  const { phases } = content;

  return (
    <aside className="w-[220px] shrink-0 backdrop-frosted border-r border-black/6 px-4 pt-8 pb-5">
      <nav aria-label="フェーズ進捗">
        <ol className="flex flex-col">
          {phases.map((phase, index) => {
            const status = getPhaseStatus(phase.id);
            const isLast = index === phases.length - 1;
            const nodeColor =
              status === "locked" ? "var(--rail-locked)" : phase.color;
            const isClickable = status !== "locked";

            return (
              <li key={phase.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className="mt-1 size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: nodeColor }}
                    aria-hidden
                  />
                  {!isLast && (
                    <span
                      className={`my-1 w-0.5 flex-1 min-h-6 ${getSegmentColor(status)}`}
                      aria-hidden
                    />
                  )}
                </div>
                {isClickable ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActivePhase(phase.id);
                      document
                        .getElementById(`phase-${phase.id}`)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`pb-6 text-left text-[13px] leading-snug hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 ${getTitleClass(status)}`}
                  >
                    {phase.title}
                  </button>
                ) : (
                  <p
                    className={`pb-6 text-[13px] leading-snug ${getTitleClass(status)}`}
                  >
                    {phase.title}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
