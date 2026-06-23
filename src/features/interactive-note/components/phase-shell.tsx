"use client";

import type { ReactNode } from "react";
import { PreviousArtifactBox } from "@/src/features/interactive-note/components/previous-artifact-box";
import {
  useNoteState,
  type PhaseStatus,
} from "@/src/features/interactive-note/context/note-state-context";

type PhaseShellProps = {
  phaseId: string;
  title: string;
  color: string;
  output: string;
  summary?: string;
  children: ReactNode;
};

export function PhaseShell({
  phaseId,
  title,
  color,
  output,
  summary,
  children,
}: PhaseShellProps) {
  const { getPhaseStatus, getPreviousArtifact } = useNoteState();
  const status = getPhaseStatus(phaseId);
  const previousArtifact =
    status !== "locked" ? getPreviousArtifact(phaseId) : null;

  return (
    <section id={`phase-${phaseId}`} className="space-y-4">
      {previousArtifact && <PreviousArtifactBox artifact={previousArtifact} />}

      <header className="rounded-xl border border-black/[0.08] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="size-2.5 shrink-0 rounded-full shadow-[0_0_0_3px_rgb(0_0_0/0.04)]"
            style={{ backgroundColor: color }}
            aria-hidden
          />
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
            {title}
          </h2>
          {status === "done" && (
            <span className="rounded-full border border-black/[0.08] bg-white px-2 py-0.5 text-[10px] font-semibold text-ink/50">
              完了
            </span>
          )}
        </div>
        <p className="mt-1.5 text-[11px] font-medium text-ink/40">成果物: {output}</p>
        {summary && (
          <p className="mt-3 border-t border-black/[0.08] pt-3 text-[13px] leading-relaxed text-ink/70">
            {summary}
          </p>
        )}
      </header>

      {children}
    </section>
  );
}

export function getStatusLabel(status: PhaseStatus): string | null {
  if (status === "locked") return "前のフェーズを完了すると解放されます";
  return null;
}
