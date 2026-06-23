"use client";

import type { Flag } from "@/src/features/interactive-note/schema/content-schema";

type FlagsSummaryPanelProps = {
  flags: Flag[];
};

export function FlagsSummaryPanel({ flags }: FlagsSummaryPanelProps) {
  return (
    <div className="rounded-xl border border-black/[0.08] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <p className="text-[11px] font-semibold text-ink/40">論点（成果物）</p>
      {flags.length === 0 ? (
        <p className="mt-2 text-[13px] italic text-ink/60">
          確定の途中で残した論点はありません
        </p>
      ) : (
        <ul className="mt-2 space-y-2">
          {flags.map((flag) => (
            <li
              key={flag.id}
              className="rounded-lg border border-black/[0.08] bg-surface-muted px-3 py-2 text-[13px] text-ink/70"
            >
              {flag.q}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
