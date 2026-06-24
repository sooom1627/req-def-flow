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
    <div className="rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-2 mb-2">
        <span className="flex size-5 items-center justify-center rounded bg-black/[0.04] text-[10px] text-ink/40" aria-hidden>
          <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
        </span>
        <p className="text-[12px] font-medium text-ink/50">{title}</p>
      </div>
      <ul className="mt-3 divide-y divide-black/[0.06] pl-7">
        {resolutions.map((resolution) => (
          <li
            key={resolution.stumbleId}
            className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0"
          >
            <span className="min-w-0 flex-1 text-[13px] text-ink/60">
              {resolution.stumbleLabel}
            </span>
            <span className="shrink-0 text-[11px] text-ink/20 mt-1" aria-hidden>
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
