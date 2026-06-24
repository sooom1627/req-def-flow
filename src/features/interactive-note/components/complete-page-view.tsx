"use client";

import { CompletionSummary } from "@/src/features/interactive-note/components/completion-summary";
import { LessonLayout } from "@/src/features/interactive-note/components/lesson-layout";
import { NoteScreenHeader } from "@/src/features/interactive-note/components/note-screen-header";

export function CompletePageView() {
  return (
    <LessonLayout header={<NoteScreenHeader />}>
      <div className="w-full overflow-y-auto px-6 py-8 md:px-8">
        <div className="mx-auto max-w-[720px]">
          <CompletionSummary />
        </div>
      </div>
    </LessonLayout>
  );
}
