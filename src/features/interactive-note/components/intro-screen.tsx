"use client";

import { ChangeCaseLink } from "@/src/features/interactive-note/components/change-case-link";
import { IntroBanner } from "@/src/features/interactive-note/components/intro-banner";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { ProductPreamble } from "@/src/features/interactive-note/components/product-preamble";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function IntroScreen() {
  const { startLesson } = useNoteState();

  return (
    <div className="h-full overflow-y-auto bg-canvas">
      <div className="mx-auto max-w-[640px] space-y-6 px-6 py-8">
        <ProductPreamble />
        <IntroBanner />
        <div className="flex flex-col items-center gap-3 pt-2">
          <NextStepButton label="はじめる" onClick={startLesson} />
          <ChangeCaseLink />
        </div>
      </div>
    </div>
  );
}
