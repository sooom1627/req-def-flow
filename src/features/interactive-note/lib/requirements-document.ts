import type { NoteProgressState } from "@/src/features/interactive-note/lib/phase-completion";
import { renderProblemText } from "@/src/features/interactive-note/lib/problem-template";
import { resolveTraceItems } from "@/src/features/interactive-note/lib/trace-items";
import type { Content } from "@/src/features/interactive-note/schema/content-schema";

export type RequirementsDocument = {
  title: string;
  sections: {
    planning: {
      caseName: string;
      overview: string;
      challenge: string;
      toBe: string;
      kpi: string;
      asIsNarrative: string;
    };
    currentIssues: {
      problemText: string;
      stumbles: string[];
    };
    futureVision: {
      narrative: string;
      actions: string[];
      decisions: { title: string; choice: string; desc: string }[];
    };
    concreteImage: {
      listStyle: string;
      progressStyle: string;
      mockNote: string;
    };
    systemRequirements: {
      rules: { element: string; label: string; value: string; suffix?: string }[];
      trace: { layer: string; value: string }[];
    };
  };
};

export function buildRequirementsDocument(
  content: Content,
  progress: NoteProgressState,
): RequirementsDocument {
  const planningPhase = content.phases.find((p) => p.kind === "discovery_loop");
  const writePhase = content.phases.find((p) => p.kind === "write_blueprint");
  const decidePhase = content.phases.find((p) => p.kind === "resolve_issues");
  const mockPhase = content.phases.find((p) => p.kind === "mockup");
  const rulesPhase = content.phases.find((p) => p.kind === "rules");

  const problemText =
    planningPhase && planningPhase.kind === "discovery_loop"
      ? renderProblemText(planningPhase.problem, progress.planning.filledBlanks)
      : "";

  const stumbles =
    planningPhase && planningPhase.kind === "discovery_loop"
      ? progress.planning.carriedStumbleIds
          .map(
            (id) =>
              planningPhase.blueprint.stumbles.find((s) => s.id === id)?.label,
          )
          .filter((label): label is string => label !== undefined)
      : [];

  const flaggedIds = progress.reqWrite.flags.map((f) => f.id);
  const decisions =
    decidePhase && decidePhase.kind === "resolve_issues"
      ? decidePhase.issues
          .filter((issue) => flaggedIds.includes(issue.id))
          .map((issue) => {
            const choice = progress.reqDecide.decisions[issue.id] ?? "未決定";
            const option = issue.options.find((o) => o.key === choice);
            return {
              title: issue.title,
              choice,
              desc: option?.desc ?? "",
            };
          })
      : [];

  const actions =
    writePhase && writePhase.kind === "write_blueprint"
      ? writePhase.writeActions.map((a) => a.act)
      : [];

  const rules =
    rulesPhase && rulesPhase.kind === "rules"
      ? rulesPhase.rules.map((rule) => ({
          element: rule.element,
          label: rule.label,
          value: progress.rules.values[rule.key] ?? rule.default,
          suffix: rule.suffix,
        }))
      : [];

  const trace =
    rulesPhase && rulesPhase.kind === "rules"
      ? rulesPhase.trace.map((item, index) => ({
          layer: item.layer,
          value: resolveTraceItems(rulesPhase, content, progress)[index] ?? "—",
        }))
      : [];

  return {
    title: `${content.case.name} 要件定義書`,
    sections: {
      planning: {
        caseName: content.case.name,
        overview: content.case.overview,
        challenge: content.case.challenge,
        toBe: content.case.toBe,
        kpi: content.case.kpi,
        asIsNarrative:
          planningPhase && planningPhase.kind === "discovery_loop"
            ? planningPhase.asis.narrative
            : "",
      },
      currentIssues: {
        problemText,
        stumbles,
      },
      futureVision: {
        narrative:
          writePhase && writePhase.kind === "write_blueprint"
            ? writePhase.toBe.narrative
            : "",
        actions,
        decisions,
      },
      concreteImage: {
        listStyle: progress.reqDecide.decisions.list ?? "未決定",
        progressStyle: progress.reqDecide.decisions.prog ?? "未決定",
        mockNote:
          mockPhase && mockPhase.kind === "mockup"
            ? mockPhase.referenceSlot.note
            : "",
      },
      systemRequirements: {
        rules,
        trace,
      },
    },
  };
}
