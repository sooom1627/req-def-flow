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
      className="mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-sm border border-black/[0.08] bg-white px-1.5 py-0.5 shadow-sm"
    >
      <span
        className="inline-flex size-[14px] shrink-0 items-center justify-center rounded-sm text-[9px] font-bold text-white"
        style={{ backgroundColor: requirementsColor }}
        aria-hidden
      >
        ?
      </span>
      <span
        className="truncate text-[10.5px] font-medium leading-tight text-ink/70"
      >
        {flag.q}
      </span>
    </span>
  );
}
