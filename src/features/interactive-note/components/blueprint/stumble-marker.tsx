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

  if (!visible) return null;

  return (
    <div className="mt-2 flex flex-col items-center gap-1">
      <span
        className={`inline-block size-2 rounded-full ${isCarried ? "opacity-40" : ""}`}
        style={{ backgroundColor: stumbleColor }}
        aria-hidden
      />
      <button
        type="button"
        disabled={isCarried}
        onClick={() => carryStumble(stumble)}
        className={`max-w-[88px] rounded px-1 py-0.5 text-center text-[10px] leading-tight focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 ${
          isCarried
            ? "text-ink/30 line-through"
            : "text-stumble hover:underline"
        }`}
        style={isCarried ? undefined : { color: stumbleColor }}
        title={stumble.label}
      >
        {isCarried ? "持ち帰り済" : "持ち帰る"}
      </button>
      <p className="max-w-[88px] text-center text-[10px] leading-tight text-ink/50">
        {stumble.label}
      </p>
    </div>
  );
}
