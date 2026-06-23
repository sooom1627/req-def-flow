"use client";

import type { Flag } from "@/src/features/interactive-note/schema/content-schema";
import type { WriteBlueprintPhase } from "@/src/features/interactive-note/schema/content-schema";

type FlagsSummaryPanelProps = {
  phase: WriteBlueprintPhase;
  flags: Flag[];
};

export function FlagsSummaryPanel({ phase, flags }: FlagsSummaryPanelProps) {
  return (
    <div className="rounded-lg bg-paper/60 px-4 py-3">
      <p className="text-[11px] font-semibold text-ink/50">論点（成果物）</p>
      {flags.length === 0 ? (
        <p className="mt-2 text-[13px] italic text-ink/60">
          書き切りの途中で残した論点はありません
        </p>
      ) : (
        <ul className="mt-2 space-y-2">
          {flags.map((flag) => (
            <li
              key={flag.id}
              className="rounded-lg border border-black/6 bg-white px-3 py-2 text-[13px] text-ink/70"
            >
              {flag.q}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-[13px] text-ink/60">
        {phase.writeActions.length}アクションを書き切りました。この場では論点を解きません。
      </p>
    </div>
  );
}
