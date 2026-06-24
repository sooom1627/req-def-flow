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
    <div className="rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <p className="text-[12px] font-medium text-ink/50">
        {panelCopy.confirmTitle}{" "}
        <span className="font-mono text-ink/40 ml-1">
          {actionIndex + 1}/{totalActions}
        </span>
      </p>
      <p className="mt-2 text-[14.5px] font-medium tracking-[-0.01em] text-ink">{act}</p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{hint}</p>
      {resolvedStumbleLabel && (
        <p className="mt-3 rounded-md border border-primary/20 bg-primary/[0.03] px-3.5 py-2.5 text-[13px] leading-relaxed text-ink/80 shadow-sm">
          {formatResolveInlineMessage(
            panelCopy.resolveInlineTemplate,
            resolvedStumbleLabel,
          )}
        </p>
      )}
      {flag && (
        <div className="mt-4 flex items-start gap-2 border-t border-black/[0.06] pt-4">
          <span className="flex size-[14px] shrink-0 items-center justify-center rounded-[3px] bg-ink/10 text-[9px] font-bold text-ink/60" aria-hidden>?</span>
          <p className="text-[12px] text-ink/60">
            {panelCopy.flagPreviewPrefix} <span className="font-medium text-ink/80">{flag.q}</span>
          </p>
        </div>
      )}
    </div>
  );
}
