"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function IntroBanner() {
  const { content } = useNoteState();
  const { intro } = content.meta;

  return (
    <div className="rounded-lg bg-paper/80 px-4 py-3">
      <p className="text-[13px] leading-relaxed text-ink">
        <span className="font-semibold">{intro.term}</span>
        <span className="text-ink/60"> — </span>
        {intro.plain}
      </p>
    </div>
  );
}
