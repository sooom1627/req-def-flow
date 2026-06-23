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
    <div
      className={`mt-2 flex w-full items-start gap-1.5 rounded-r border-l-2 px-2 py-1.5 ${
        isCarried ? "opacity-50" : ""
      }`}
      style={{
        borderLeftColor: stumbleColor,
        backgroundColor: `${stumbleColor}14`,
      }}
      title={stumble.label}
    >
      <span
        className="mt-px inline-flex size-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
        style={{ backgroundColor: stumbleColor }}
        aria-hidden
      >
        !
      </span>
      <span
        className={`min-w-0 flex-1 text-left text-[11px] leading-snug break-words ${
          isCarried ? "text-ink/40 line-through" : "text-ink/80"
        }`}
      >
        {stumble.label}
      </span>
    </div>
  );
}
