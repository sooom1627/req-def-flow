"use client";

import type { Stumble } from "@/src/features/interactive-note/schema/content-schema";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

type StumbleMarkerProps = {
  stumble: Stumble;
  visible: boolean;
};

export function StumbleMarker({ stumble, visible }: StumbleMarkerProps) {
  const { state, content } = useNoteState();
  const isCarried = state.progress.planning.carriedStumbleIds.includes(stumble.id);
  const stumbleColor = content.ui.palette.stumble;

  if (!visible) return null;

  return (
    <span
      className={`mt-1.5 inline-flex max-w-full items-center gap-1 rounded px-1.5 py-0.5 ${
        isCarried ? "opacity-50" : ""
      }`}
      style={{ backgroundColor: `${stumbleColor}18` }}
    >
      <span
        className="inline-flex size-3.5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white"
        style={{ backgroundColor: stumbleColor }}
        aria-hidden
      >
        !
      </span>
      <span
        className={`truncate text-[10px] leading-tight ${
          isCarried ? "text-ink/40 line-through" : ""
        }`}
        style={{ color: isCarried ? undefined : stumbleColor }}
      >
        {stumble.label}
      </span>
    </span>
  );
}
