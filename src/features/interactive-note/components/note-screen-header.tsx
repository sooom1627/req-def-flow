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
            className="flex size-[30px] shrink-0 items-center justify-center rounded-[6px] border border-black/[0.08] bg-white text-ink/60 shadow-sm transition-colors hover:bg-black/[0.03] hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="size-[15px]"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            >
              <path d="M4 6.5h12" />
              <path d="M4 10h12" />
              <path d="M4 13.5h12" />
            </svg>
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center rounded-[4px] bg-black/[0.04] px-1.5 py-0.5 text-[9px] font-medium text-ink/50">
                Interactive note
              </span>
            </div>
            <h1 className="mt-0.5 min-w-0 truncate text-[14px] font-semibold tracking-[-0.01em] text-ink sm:text-[15px]">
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
