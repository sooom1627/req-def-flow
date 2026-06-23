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

function getStatusLabel(status: PhaseStatus): string | null {
  if (status === "locked") return "前のフェーズを完了すると解放されます";
  return null;
}

export function PhaseShell({
  phaseId,
  title,
  color,
  output,
  summary,
  children,
}: PhaseShellProps) {
  const {
    getPhaseStatus,
    isPhaseExpanded,
    expandPhase,
    collapsePhase,
    getPreviousArtifact,
  } = useNoteState();
  const status = getPhaseStatus(phaseId);
  const isExpanded = isPhaseExpanded(phaseId);
  const statusLabel = getStatusLabel(status);
  const previousArtifact =
    status !== "locked" ? getPreviousArtifact(phaseId) : null;

  if (status === "done" && !isExpanded) {
    return (
      <section
        id={`phase-${phaseId}`}
        className="rounded-lg border border-black/6 bg-panel px-4 py-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: color }}
                aria-hidden
              />
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink/70">
                {title}
              </h2>
            </div>
            {summary && (
              <p className="mt-2 text-[13px] leading-relaxed text-ink/60">
                {summary}
              </p>
            )}
            <p className="mt-1 text-[11px] text-ink/40">出口: {output}</p>
          </div>
          <button
            type="button"
            onClick={() => expandPhase(phaseId)}
            className="shrink-0 text-[13px] text-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            見返す
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id={`phase-${phaseId}`}
      className={`relative rounded-lg border border-black/6 bg-panel ${
        status === "locked" ? "overflow-hidden" : ""
      }`}
    >
      <header className="flex items-center gap-2 border-b border-black/6 px-4 py-3">
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden
        />
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
          {title}
        </h2>
        <span className="ml-auto text-[11px] text-ink/40">出口: {output}</span>
      </header>

      <div className={status === "locked" ? "pointer-events-none select-none blur-sm" : ""}>
        <div className="px-4 py-4">
          {previousArtifact && <PreviousArtifactBox artifact={previousArtifact} />}
          {children}
        </div>
      </div>

      {status === "locked" && statusLabel && (
        <div className="absolute inset-0 flex items-center justify-center bg-panel/60 px-6">
          <p className="text-center text-[13px] text-ink/60">{statusLabel}</p>
        </div>
      )}

      {status === "done" && isExpanded && (
        <div className="border-t border-black/6 px-4 py-2">
          <button
            type="button"
            onClick={() => collapsePhase(phaseId)}
            className="text-[13px] text-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            折りたたむ
          </button>
        </div>
      )}
    </section>
  );
}
