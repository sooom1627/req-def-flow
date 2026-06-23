"use client";

import { PhaseProgressBar } from "@/src/features/interactive-note/components/phase-progress-bar";
import { ResetButton } from "@/src/features/interactive-note/components/reset-button";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function LessonHeader() {
  const { content, viewMode } = useNoteState();

  return (
    <div className="mx-auto flex max-w-[1180px] flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/40 sm:block">
            Interactive note
          </p>
          <h1 className="min-w-0 truncate text-[15px] font-semibold tracking-[-0.01em] text-ink sm:text-[17px]">
            {content.case.name}
          </h1>
        </div>
        <ResetButton />
      </div>
      {(viewMode === "lesson" || viewMode === "complete") && <PhaseProgressBar />}
    </div>
  );
}
