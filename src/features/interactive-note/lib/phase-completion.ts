import type {
  Content,
  Phase,
} from "@/src/features/interactive-note/schema/content-schema";
import { isProblemComplete } from "@/src/features/interactive-note/lib/problem-template";

export type PhaseStatus = "locked" | "active" | "done";

export type NoteProgressState = {
  planning: {
    completedActionIndexes: number[];
    zoomLevel: 1 | 2 | 3;
    carriedStumbleIds: string[];
    filledBlanks: Record<string, string>;
  };
  reqWrite: {
    completedStepIndexes: number[];
    zoomLevel: 1 | 2 | 3;
    writtenActionIndexes: number[];
    flags: { id: string; q: string }[];
  };
  reqDecide: {
    decisions: Record<string, string>;
  };
  rules: {
    values: Record<string, string>;
  };
};

export function isPhaseComplete(
  phase: Phase,
  progress: NoteProgressState,
): boolean {
  switch (phase.kind) {
    case "discovery_loop":
      return isProblemComplete(phase.problem, progress.planning.filledBlanks);
    case "write_blueprint":
      return (
        progress.reqWrite.writtenActionIndexes.length === phase.writeActions.length
      );
    case "resolve_issues": {
      const flaggedIds = progress.reqWrite.flags.map((f) => f.id);
      const relevantIssues = phase.issues.filter((issue) =>
        flaggedIds.includes(issue.id),
      );
      return relevantIssues.every(
        (issue) => progress.reqDecide.decisions[issue.id] !== undefined,
      );
    }
    case "mockup":
      return phase.completeWhen === "always";
    case "rules":
      return phase.rules.every(
        (rule) => progress.rules.values[rule.key] !== undefined,
      );
    default: {
      const _exhaustive: never = phase;
      return _exhaustive;
    }
  }
}

export function getPhaseById(
  content: Content,
  phaseId: string,
): Phase | undefined {
  return content.phases.find((p) => p.id === phaseId);
}

export function isAllPhasesDone(
  content: Content,
  phaseStatuses: Record<string, PhaseStatus>,
): boolean {
  return content.phases.every((p) => phaseStatuses[p.id] === "done");
}
