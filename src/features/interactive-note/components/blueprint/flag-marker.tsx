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
    <span
      className="mt-1.5 inline-flex max-w-full items-center gap-1 rounded px-1.5 py-0.5"
      style={{ backgroundColor: `${requirementsColor}18` }}
    >
      <span
        className="inline-flex size-3.5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white"
        style={{ backgroundColor: requirementsColor }}
        aria-hidden
      >
        ?
      </span>
      <span
        className="truncate text-[10px] leading-tight"
        style={{ color: requirementsColor }}
      >
        {flag.q}
      </span>
    </span>
  );
}
