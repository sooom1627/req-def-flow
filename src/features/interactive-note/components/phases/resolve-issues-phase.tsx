"use client";

import type { PhaseSlot } from "@/src/features/interactive-note/components/phase-view";
import { PanelInfoCard } from "@/src/features/interactive-note/components/blueprint/panel-info-card";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { WireframeSlot } from "@/src/features/interactive-note/components/wireframes/wireframe-slot";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { useNoteNavigation } from "@/src/features/interactive-note/hooks/use-note-navigation";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import { getWireframeKey } from "@/src/features/interactive-note/lib/wireframe-key";
import type { ResolveIssuesPhase } from "@/src/features/interactive-note/schema/content-schema";

type ResolveIssuesPhaseViewProps = {
  phase: ResolveIssuesPhase;
  slot: PhaseSlot;
};

export function ResolveIssuesPhaseFooter({ phase }: { phase: ResolveIssuesPhase }) {
  const { state } = useNoteState();
  const { handleCompletePhase } = useNoteNavigation();
  const isComplete = isPhaseComplete(phase, state.progress);

  return (
    <NextStepButton
      label="次のフェーズへ"
      disabled={!isComplete}
      onClick={() => handleCompletePhase(phase.id)}
    />
  );
}

export function ResolveIssuesPhaseView({ phase, slot }: ResolveIssuesPhaseViewProps) {
  const { content, state, decideIssue } = useNoteState();
  const flaggedIds = state.progress.reqWrite.flags.map((f) => f.id);
  const relevantIssues = phase.issues.filter((issue) =>
    flaggedIds.includes(issue.id),
  );
  const { decisions } = state.progress.reqDecide;
  const isComplete = isPhaseComplete(phase, state.progress);
  const summary = isComplete
    ? relevantIssues
        .map((issue) => `${issue.title}: ${decisions[issue.id]}`)
        .join(" / ")
    : undefined;

  if (slot === "panel") {
    return (
      <div className="space-y-4">
        <PanelInfoCard
          title={phase.panelCopy.selectTitle}
          body={phase.panelCopy.selectBody}
        />
        {relevantIssues.length === 0 ? (
          <p className="text-[13px] text-ink/50">
            前のフェーズで残した論点はありません。
          </p>
        ) : (
          relevantIssues.map((issue) => (
            <div key={issue.id} className="space-y-2.5">
              <p className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
                {issue.title}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {issue.options.map((option) => {
                  const isSelected = decisions[issue.id] === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => decideIssue(issue.id, option.key)}
                      className={`rounded-md border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 ${
                        isSelected
                          ? "border-primary/30 bg-primary/[0.03] shadow-sm"
                          : "border-black/[0.08] bg-white hover:bg-black/[0.02]"
                      }`}
                    >
                      <p className="text-[13px] font-medium text-ink">{option.key}</p>
                      <p className="mt-0.5 text-[11.5px] text-ink/50">{option.desc}</p>
                      <div className="mt-2">
                        <WireframeSlot
                          imageUrl={option.imageUrl || undefined}
                          wireframeKey={getWireframeKey(content, issue.id, option.key)}
                          selected={isSelected}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    );
  }

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output="決定"
      summary={summary}
    >
      <p className="text-[13px] text-ink/60">{phase.rule}</p>
      {relevantIssues.length > 0 && (
        <ul className="mt-3 space-y-1">
          {relevantIssues.map((issue) => (
            <li key={issue.id} className="text-[13px] text-ink/70">
              · {issue.title}
              {decisions[issue.id] && (
                <span className="ml-1 text-primary">→ {decisions[issue.id]}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </PhaseShell>
  );
}
