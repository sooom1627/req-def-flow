"use client";

import type { Flag } from "@/src/features/interactive-note/schema/content-schema";

type FlagsSummaryPanelProps = {
  flags: Flag[];
};

export function FlagsSummaryPanel({ flags }: FlagsSummaryPanelProps) {
  return (
    <div className="rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <p className="text-[12px] font-medium text-ink/50">論点（成果物）</p>
      {flags.length === 0 ? (
        <p className="mt-3 text-[13px] italic text-ink/60">
          確定の途中で残した論点はありません
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {flags.map((flag) => (
            <li
              key={flag.id}
              className="rounded-md border border-black/[0.08] bg-[#fafbfc] px-3.5 py-2.5 text-[13px] text-ink/70 shadow-[0_1px_2px_rgba(0,0,0,0.01)]"
            >
              {flag.q}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
