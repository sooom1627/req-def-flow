"use client";

import { CompletionSummary } from "@/src/features/interactive-note/components/completion-summary";
import { ProductPreamble } from "@/src/features/interactive-note/components/product-preamble";
import { IntroBanner } from "@/src/features/interactive-note/components/intro-banner";
import { PhaseStepper } from "@/src/features/interactive-note/components/phase-stepper";
import { DiscoveryLoopPhaseView } from "@/src/features/interactive-note/components/phases/discovery-loop-phase";
import { MockupPhaseView } from "@/src/features/interactive-note/components/phases/mockup-phase";
import { ResolveIssuesPhaseView } from "@/src/features/interactive-note/components/phases/resolve-issues-phase";
import { RulesPhaseView } from "@/src/features/interactive-note/components/phases/rules-phase";
import { WriteBlueprintPhaseView } from "@/src/features/interactive-note/components/phases/write-blueprint-phase";
import { ResetButton } from "@/src/features/interactive-note/components/reset-button";
import { SplitLayout } from "@/src/features/interactive-note/components/split-layout";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import type { Content } from "@/src/features/interactive-note/schema/content-schema";

export type PhaseSlot = "text" | "panel";

function renderPhase(phase: Content["phases"][number], slot: PhaseSlot) {
  switch (phase.kind) {
    case "discovery_loop":
      return <DiscoveryLoopPhaseView key={`${phase.id}-${slot}`} phase={phase} slot={slot} />;
    case "write_blueprint":
      return <WriteBlueprintPhaseView key={`${phase.id}-${slot}`} phase={phase} slot={slot} />;
    case "resolve_issues":
      return <ResolveIssuesPhaseView key={`${phase.id}-${slot}`} phase={phase} slot={slot} />;
    case "mockup":
      return <MockupPhaseView key={`${phase.id}-${slot}`} phase={phase} slot={slot} />;
    case "rules":
      return <RulesPhaseView key={`${phase.id}-${slot}`} phase={phase} slot={slot} />;
    default: {
      const _exhaustive: never = phase;
      return _exhaustive;
    }
  }
}

function ActivePhasePanel() {
  const { content, getPhaseStatus, isPhaseExpanded } = useNoteState();
  const visiblePhase = content.phases.find((p) => {
    const status = getPhaseStatus(p.id);
    return status === "active" || (status === "done" && isPhaseExpanded(p.id));
  });

  if (!visiblePhase) return null;
  return renderPhase(visiblePhase, "panel");
}

export function InteractiveNote() {
  const { content, isAllPhasesDone } = useNoteState();

  return (
    <SplitLayout>
      <SplitLayout.Text>
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <ProductPreamble />
            <ResetButton />
          </div>
          <IntroBanner />
          <PhaseStepper />
          <div className="space-y-4">
            {content.phases.map((phase) => renderPhase(phase, "text"))}
            {isAllPhasesDone && <CompletionSummary />}
          </div>
        </div>
      </SplitLayout.Text>
      <SplitLayout.Panel>
        <ActivePhasePanel />
      </SplitLayout.Panel>
    </SplitLayout>
  );
}
