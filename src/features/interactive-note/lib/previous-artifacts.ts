import { renderProblemText } from "@/src/features/interactive-note/lib/problem-template";
import type { NoteProgressState } from "@/src/features/interactive-note/lib/phase-completion";
import type { Content } from "@/src/features/interactive-note/schema/content-schema";

export type PreviousArtifactContent =
  | { type: "text"; text: string }
  | { type: "list"; items: string[] };

export type PreviousArtifact = {
  title: string;
  borderColor: string;
  preface?: string;
  nextFlow?: string;
  content: PreviousArtifactContent;
};

export function getPreviousArtifact(
  content: Content,
  phaseId: string,
  progress: NoteProgressState,
): PreviousArtifact | null {
  const phaseIndex = content.phases.findIndex((phase) => phase.id === phaseId);
  if (phaseIndex <= 0) return null;

  const phase = content.phases[phaseIndex];
  const prevPhase = content.phases[phaseIndex - 1];
  if (!phase || !prevPhase) return null;

  switch (phase.kind) {
    case "write_blueprint": {
      if (prevPhase.kind !== "discovery_loop") return null;
      return {
        title: "企画で定まった課題",
        borderColor: prevPhase.color,
        preface: prevPhase.asis.narrative,
        nextFlow: "あるべき姿を言語化→具体化",
        content: {
          type: "text",
          text: renderProblemText(prevPhase.problem, progress.planning.filledBlanks),
        },
      };
    }
    case "resolve_issues": {
      const flags = progress.reqWrite.flags;
      return {
        title: "前のフェーズで残した論点",
        borderColor: prevPhase.color,
        content: {
          type: "list",
          items: flags.map((flag) => flag.q),
        },
      };
    }
    case "mockup": {
      const resolvePhase = content.phases.find((item) => item.kind === "resolve_issues");
      if (!resolvePhase || resolvePhase.kind !== "resolve_issues") return null;

      const flaggedIds = progress.reqWrite.flags.map((flag) => flag.id);
      const relevantIssues = resolvePhase.issues.filter((issue) =>
        flaggedIds.includes(issue.id),
      );

      return {
        title: "要件②で決定したこと",
        borderColor: prevPhase.color,
        content: {
          type: "list",
          items: relevantIssues.map((issue) => {
            const decision = progress.reqDecide.decisions[issue.id] ?? "未決定";
            return `${issue.title}: ${decision}`;
          }),
        },
      };
    }
    case "rules": {
      const resolvePhase = content.phases.find((item) => item.kind === "resolve_issues");
      if (!resolvePhase || resolvePhase.kind !== "resolve_issues") return null;

      const flaggedIds = progress.reqWrite.flags.map((flag) => flag.id);
      const relevantIssues = resolvePhase.issues.filter((issue) =>
        flaggedIds.includes(issue.id),
      );

      const summary = relevantIssues
        .map((issue) => {
          const decision = progress.reqDecide.decisions[issue.id] ?? "未決定";
          return `${issue.title}: ${decision}`;
        })
        .join(" / ");

      return {
        title: "デザインモックの概要",
        borderColor: prevPhase.color,
        content: {
          type: "text",
          text: summary || "未決定",
        },
      };
    }
    default:
      return null;
  }
}
