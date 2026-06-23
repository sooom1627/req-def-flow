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
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="メニューを開く"
            aria-expanded={isMenuOpen}
            aria-controls="note-nav-panel"
            onClick={() => setIsMenuOpen(true)}
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-primary/8 text-primary shadow-[0_1px_0_rgb(255_255_255/0.85)_inset] transition-colors hover:bg-primary/12 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            >
              <path d="M4 6.5h12" />
              <path d="M4 10h12" />
              <path d="M4 13.5h12" />
            </svg>
          </button>
          <div className="min-w-0">
            <p className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/40 sm:block">
              Interactive note
            </p>
            <h1 className="min-w-0 truncate text-[15px] font-semibold tracking-[-0.01em] text-ink sm:text-[17px]">
              {content.case.name}
            </h1>
          </div>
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
