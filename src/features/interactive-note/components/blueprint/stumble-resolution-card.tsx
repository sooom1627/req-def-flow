"use client";

import type { StumbleResolution } from "@/src/features/interactive-note/lib/stumble-resolutions";

type StumbleResolutionCardProps = {
  title: string;
  resolutions: StumbleResolution[];
};

export function StumbleResolutionCard({
  title,
  resolutions,
}: StumbleResolutionCardProps) {
  if (resolutions.length === 0) return null;

  return (
    <div className="rounded-2xl border border-black/6 bg-white/80 px-3.5 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
      <p className="text-[11px] font-semibold text-ink/40">{title}</p>
      <ul className="mt-2 divide-y divide-black/6">
        {resolutions.map((resolution) => (
          <li
            key={resolution.stumbleId}
            className="flex items-start gap-2 py-2 first:pt-0 last:pb-0"
          >
            <span className="min-w-0 flex-1 text-[13px] text-ink/70">
              {resolution.stumbleLabel}
            </span>
            <span className="shrink-0 text-[11px] text-ink/30" aria-hidden>
              →
            </span>
            <span className="min-w-0 flex-1 text-[13px] font-medium text-ink">
              {resolution.actionAct}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
