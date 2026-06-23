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
    <div className="rounded-2xl border border-black/6 bg-white/90 px-3.5 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
      <p className="text-[11px] font-semibold text-ink/40">
        {panelCopy.confirmTitle}{" "}
        <span className="font-mono text-ink/40">
          ({actionIndex + 1}/{totalActions})
        </span>
      </p>
      <p className="mt-1 text-[13px] font-medium text-ink">{act}</p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{hint}</p>
      {resolvedStumbleLabel && (
        <p className="mt-2 rounded-xl border border-primary/10 bg-primary/5 px-3 py-2 text-[13px] leading-relaxed text-primary">
          {formatResolveInlineMessage(
            panelCopy.resolveInlineTemplate,
            resolvedStumbleLabel,
          )}
        </p>
      )}
      {flag && (
        <p className="mt-2 border-t border-black/6 pt-2 text-[11px] text-ink/50">
          {panelCopy.flagPreviewPrefix} {flag.q}
        </p>
      )}
    </div>
  );
}
