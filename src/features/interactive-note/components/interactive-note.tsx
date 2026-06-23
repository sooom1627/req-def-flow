"use client";

import { CompletionSummary } from "@/src/features/interactive-note/components/completion-summary";
import { ProductPreamble } from "@/src/features/interactive-note/components/product-preamble";
import { IntroBanner } from "@/src/features/interactive-note/components/intro-banner";
import { DiscoveryLoopPhaseView } from "@/src/features/interactive-note/components/phases/discovery-loop-phase";
import { MockupPhaseView } from "@/src/features/interactive-note/components/phases/mockup-phase";
import { ResolveIssuesPhaseView } from "@/src/features/interactive-note/components/phases/resolve-issues-phase";
import { RulesPhaseView } from "@/src/features/interactive-note/components/phases/rules-phase";
import { WriteBlueprintPhaseView } from "@/src/features/interactive-note/components/phases/write-blueprint-phase";
import { ResetButton } from "@/src/features/interactive-note/components/reset-button";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { PageContainer } from "@/src/shared/components/layout/page-container";

function PhaseRouter() {
  const { content, isAllPhasesDone } = useNoteState();

  return (
    <div className="space-y-4">
      {content.phases.map((phase) => {
        switch (phase.kind) {
          case "discovery_loop":
            return <DiscoveryLoopPhaseView key={phase.id} phase={phase} />;
          case "write_blueprint":
            return <WriteBlueprintPhaseView key={phase.id} phase={phase} />;
          case "resolve_issues":
            return <ResolveIssuesPhaseView key={phase.id} phase={phase} />;
          case "mockup":
            return <MockupPhaseView key={phase.id} phase={phase} />;
          case "rules":
            return <RulesPhaseView key={phase.id} phase={phase} />;
          default: {
            const _exhaustive: never = phase;
            return _exhaustive;
          }
        }
      })}
      {isAllPhasesDone && <CompletionSummary />}
    </div>
  );
}

export function InteractiveNote() {
  return (
    <PageContainer>
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <ProductPreamble />
          <ResetButton />
        </div>
        <IntroBanner />
        <PhaseRouter />
      </div>
    </PageContainer>
  );
}
