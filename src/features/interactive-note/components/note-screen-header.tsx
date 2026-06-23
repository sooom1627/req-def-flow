"use client";

import { useState } from "react";
import { NoteNavPanel } from "@/src/features/interactive-note/components/note-nav-panel";
import { PhaseProgressBar } from "@/src/features/interactive-note/components/phase-progress-bar";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function NoteScreenHeader() {
  const { content, viewMode } = useNoteState();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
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
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="note-nav-panel"
            onClick={() => setIsMenuOpen(true)}
            className="h-7 shrink-0 rounded-full border border-black/6 bg-white px-3 text-[11px] font-semibold text-ink/60 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset] transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            メニュー
          </button>
        </div>
        {(viewMode === "lesson" || viewMode === "complete") && <PhaseProgressBar />}
      </div>

      <NoteNavPanel
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        viewMode={viewMode}
      />
    </>
  );
}
