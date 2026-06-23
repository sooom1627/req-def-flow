"use client";

import type {
  Flag,
  WritePanelCopy,
} from "@/src/features/interactive-note/schema/content-schema";

type WriteActionPanelProps = {
  actionIndex: number;
  totalActions: number;
  act: string;
  flag: Flag | null;
  panelCopy: WritePanelCopy;
  isLast: boolean;
};

export function WriteActionPanel({
  actionIndex,
  totalActions,
  act,
  flag,
  panelCopy,
  isLast,
}: WriteActionPanelProps) {
  const hint = isLast ? panelCopy.confirmHintLast : panelCopy.confirmHint;

  return (
    <div className="rounded-lg border border-black/6 bg-white px-3 py-2.5">
      <p className="text-[11px] font-semibold text-ink/50">
        {panelCopy.confirmTitle}{" "}
        <span className="text-ink/40">
          ({actionIndex + 1}/{totalActions})
        </span>
      </p>
      <p className="mt-1 text-[13px] font-medium text-ink">{act}</p>
      <p className="mt-1.5 text-[13px] text-ink/60">{hint}</p>
      {flag && (
        <p className="mt-1.5 text-[11px] text-ink/50">
          {panelCopy.flagPreviewPrefix} {flag.q}
        </p>
      )}
    </div>
  );
}
