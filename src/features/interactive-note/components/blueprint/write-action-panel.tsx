"use client";

import type {
  Flag,
  WritePanelCopy,
} from "@/src/features/interactive-note/schema/content-schema";
import { formatResolveInlineMessage } from "@/src/features/interactive-note/lib/stumble-resolutions";

type WriteActionPanelProps = {
  actionIndex: number;
  totalActions: number;
  act: string;
  flag: Flag | null;
  panelCopy: WritePanelCopy;
  isLast: boolean;
  resolvedStumbleLabel: string | null;
};

export function WriteActionPanel({
  actionIndex,
  totalActions,
  act,
  flag,
  panelCopy,
  isLast,
  resolvedStumbleLabel,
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
      {resolvedStumbleLabel && (
        <p className="mt-1.5 text-[13px] text-primary">
          {formatResolveInlineMessage(
            panelCopy.resolveInlineTemplate,
            resolvedStumbleLabel,
          )}
        </p>
      )}
      {flag && (
        <p className="mt-1.5 text-[11px] text-ink/50">
          {panelCopy.flagPreviewPrefix} {flag.q}
        </p>
      )}
    </div>
  );
}
