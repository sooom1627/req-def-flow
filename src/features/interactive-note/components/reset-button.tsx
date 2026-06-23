"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function ResetButton() {
  const { resetAll } = useNoteState();

  return (
    <button
      type="button"
      onClick={resetAll}
      className="h-7 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-ink/70 transition-colors hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
    >
      最初から
    </button>
  );
}
