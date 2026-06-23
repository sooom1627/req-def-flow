"use client";

import { PhaseProgressBar } from "@/src/features/interactive-note/components/phase-progress-bar";
import { ResetButton } from "@/src/features/interactive-note/components/reset-button";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function LessonHeader() {
  const { content, viewMode } = useNoteState();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <h1 className="min-w-0 truncate text-[15px] font-semibold tracking-[-0.01em] text-ink sm:text-[17px]">
          {content.meta.title}
        </h1>
        <ResetButton />
      </div>
      {(viewMode === "lesson" || viewMode === "complete") && <PhaseProgressBar />}
    </div>
  );
}
