"use client";

import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

export function IntroBanner() {
  const { content } = useNoteState();
  const { intro } = content.meta;

  return (
    <div className="rounded-2xl border border-black/6 bg-white/66 px-4 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
      <p className="text-[13px] leading-relaxed text-ink/80">
        <span className="font-semibold">{intro.term}</span>
        <span className="text-ink/40"> / </span>
        {intro.plain}
      </p>
    </div>
  );
}
