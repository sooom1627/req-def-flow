"use client";

import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { NoteScreenHeader } from "@/src/features/interactive-note/components/note-screen-header";
import { ProductPreamble } from "@/src/features/interactive-note/components/product-preamble";
import { useNoteNavigation } from "@/src/features/interactive-note/hooks/use-note-navigation";

export function IntroScreen() {
  const { handleStartLesson, goHome } = useNoteNavigation();

  return (
    <div className="flex h-full flex-col overflow-hidden bg-white">
      <header className="shrink-0 border-b border-black/[0.08] bg-[#fafbfc] px-4 py-3 md:px-6">
        <NoteScreenHeader />
      </header>
      <div className="surface-grid min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto grid min-h-full max-w-[720px] content-center px-6 py-8 md:px-8">
          <div className="space-y-5">
            <ProductPreamble />
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <NextStepButton label="はじめる" onClick={handleStartLesson} />
              <NextStepButton
                label="コース選択に戻る"
                variant="secondary"
                onClick={goHome}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
