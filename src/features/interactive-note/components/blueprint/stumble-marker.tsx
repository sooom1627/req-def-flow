"use client";

import type { Stumble } from "@/src/features/interactive-note/schema/content-schema";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

type StumbleMarkerProps = {
  stumble: Stumble;
  visible: boolean;
};

export function StumbleMarker({ stumble, visible }: StumbleMarkerProps) {
  const { carryStumble, state, content } = useNoteState();
  const isCarried = state.progress.planning.carriedStumbleIds.includes(stumble.id);
  const stumbleColor = content.ui.palette.stumble;
  const { addStumble, addedStumble } = content.ui.labels;

  if (!visible) return null;

  return (
    <div
      className={`mt-2 rounded-r-md border-l-2 bg-paper/40 px-2 py-1.5 ${
        isCarried ? "opacity-50" : ""
      }`}
      style={{ borderLeftColor: stumbleColor }}
    >
      <p
        className={`text-[11px] leading-snug ${
          isCarried ? "text-ink/40 line-through" : "text-ink/70"
        }`}
      >
        {stumble.label}
      </p>
      {!isCarried && (
        <button
          type="button"
          onClick={() => carryStumble(stumble)}
          className="mt-1.5 h-6 rounded-full bg-black/5 px-2.5 text-[10px] font-semibold hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          style={{ color: stumbleColor }}
        >
          {addStumble}
        </button>
      )}
      {isCarried && (
        <p className="mt-1 text-[10px] text-ink/40">{addedStumble}</p>
      )}
    </div>
  );
}
