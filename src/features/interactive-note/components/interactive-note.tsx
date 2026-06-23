"use client";

import { CompletionSummary } from "@/src/features/interactive-note/components/completion-summary";
import { IntroScreen } from "@/src/features/interactive-note/components/intro-screen";
import { NoteScreenHeader } from "@/src/features/interactive-note/components/note-screen-header";
import { LessonLayout } from "@/src/features/interactive-note/components/lesson-layout";
import { DiscoveryLoopPhaseView } from "@/src/features/interactive-note/components/phases/discovery-loop-phase";
import { MockupPhaseView } from "@/src/features/interactive-note/components/phases/mockup-phase";
import { ResolveIssuesPhaseView } from "@/src/features/interactive-note/components/phases/resolve-issues-phase";
import { RulesPhaseView } from "@/src/features/interactive-note/components/phases/rules-phase";
import { WriteBlueprintPhaseView } from "@/src/features/interactive-note/components/phases/write-blueprint-phase";
import { PhasePanelFooter } from "@/src/features/interactive-note/components/phase-panel-footer";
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

export function InteractiveNote() {
  const { content, viewMode, viewPhaseId } = useNoteState();

  if (viewMode === "intro") {
    return <IntroScreen />;
  }

  if (viewMode === "complete") {
    return (
      <LessonLayout header={<NoteScreenHeader />}>
        <div className="w-full overflow-y-auto px-6 py-8 md:px-8">
          <div className="mx-auto max-w-[720px]">
            <CompletionSummary />
          </div>
        </div>
      </LessonLayout>
    );
  }

  const phase = content.phases.find((p) => p.id === viewPhaseId);
  if (!phase) return null;

  return (
    <LessonLayout header={<NoteScreenHeader />}>
      <LessonLayout.Text>{renderPhase(phase, "text")}</LessonLayout.Text>
      <LessonLayout.Panel footer={<PhasePanelFooter phase={phase} />}>
        {renderPhase(phase, "panel")}
      </LessonLayout.Panel>
    </LessonLayout>
  );
}
