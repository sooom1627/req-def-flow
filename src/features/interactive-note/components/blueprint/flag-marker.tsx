"use client";

import type { Flag } from "@/src/features/interactive-note/schema/content-schema";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

type FlagMarkerProps = {
  flag: Flag;
};

export function FlagMarker({ flag }: FlagMarkerProps) {
  const { content } = useNoteState();
  const requirementsColor = content.ui.palette.requirements;

  return (
    <div
      className="mt-2 rounded-r-md border-l-2 bg-paper/40 px-2 py-1.5"
      style={{ borderLeftColor: requirementsColor }}
    >
      <p className="text-[10px] font-semibold text-ink/40">論点</p>
      <p className="text-[11px] leading-snug text-ink/70">{flag.q}</p>
    </div>
  );
}
