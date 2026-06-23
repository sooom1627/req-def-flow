"use client";

import { LessonLayout } from "@/src/features/interactive-note/components/lesson-layout";
import { NoteScreenHeader } from "@/src/features/interactive-note/components/note-screen-header";
import { DiscoveryLoopPhaseView } from "@/src/features/interactive-note/components/phases/discovery-loop-phase";
import { MockupPhaseView } from "@/src/features/interactive-note/components/phases/mockup-phase";
import { ResolveIssuesPhaseView } from "@/src/features/interactive-note/components/phases/resolve-issues-phase";
import { RulesPhaseView } from "@/src/features/interactive-note/components/phases/rules-phase";
import { WriteBlueprintPhaseView } from "@/src/features/interactive-note/components/phases/write-blueprint-phase";
import { PhasePanelFooter } from "@/src/features/interactive-note/components/phase-panel-footer";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import type { Content } from "@/src/features/interactive-note/schema/content-schema";

export type PhaseSlot = "text" | "panel";

export function renderPhase(phase: Content["phases"][number], slot: PhaseSlot) {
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

type PhasePageViewProps = {
  phaseId: string;
};

export function PhasePageView({ phaseId }: PhasePageViewProps) {
  const { content } = useNoteState();
  const phase = content.phases.find((item) => item.id === phaseId);

  if (!phase) {
    return null;
  }

  return (
    <LessonLayout header={<NoteScreenHeader />}>
      <LessonLayout.Text>{renderPhase(phase, "text")}</LessonLayout.Text>
      <LessonLayout.Panel footer={<PhasePanelFooter phase={phase} />}>
        {renderPhase(phase, "panel")}
      </LessonLayout.Panel>
    </LessonLayout>
  );
}
