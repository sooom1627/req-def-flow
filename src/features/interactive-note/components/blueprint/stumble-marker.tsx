"use client";

import type { Stumble } from "@/src/features/interactive-note/schema/content-schema";

type StumbleMarkerProps = {
  stumble: Stumble;
  visible: boolean;
};

export function StumbleMarker({ stumble, visible }: StumbleMarkerProps) {
  if (!visible) return null;

  return (
    <div
      className="mt-2 flex w-full items-start gap-1.5 rounded bg-white px-2 py-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)]"
      title={stumble.label}
    >
      <span
        className="mt-px inline-flex size-[14px] shrink-0 items-center justify-center rounded bg-[#d9554f] text-[9px] font-bold text-white"
        aria-hidden
      >
        !
      </span>
      <span className="min-w-0 flex-1 text-left text-[11px] leading-snug break-words text-ink">
        {stumble.label}
      </span>
    </div>
  );
}
