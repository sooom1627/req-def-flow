"use client";

import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { NoteScreenHeader } from "@/src/features/interactive-note/components/note-screen-header";
import { ProductPreamble } from "@/src/features/interactive-note/components/product-preamble";
import { useCaseSelection } from "@/src/features/interactive-note/context/case-selection-context";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function IntroScreen() {
  const { startLesson } = useNoteState();
  const { clearCase } = useCaseSelection();

  return (
    <div className="flex h-full flex-col overflow-hidden bg-canvas">
      <header className="shrink-0 border-b border-black/6 bg-white px-4 py-3 md:px-6">
        <NoteScreenHeader />
      </header>
      <div className="surface-grid min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto grid min-h-full max-w-[720px] content-center px-6 py-8 md:px-8">
          <div className="space-y-5">
            <ProductPreamble />
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <NextStepButton label="はじめる" onClick={startLesson} />
              <NextStepButton
                label="コース選択に戻る"
                variant="secondary"
                onClick={clearCase}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
