import type { NoteProgressState } from "@/src/features/interactive-note/lib/phase-completion";
import { renderProblemText } from "@/src/features/interactive-note/lib/problem-template";
import { resolveTraceItems } from "@/src/features/interactive-note/lib/trace-items";
import type { Content } from "@/src/features/interactive-note/schema/content-schema";

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}…`;
}

export type SystemRequirementRule = {
  element: string;
  label: string;
  choice: string;
  desc: string;
  category: "normal" | "abnormal";
};

export type RequirementsDocument = {
  title: string;
  summaryTrace: { layer: string; value: string }[];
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
      normalRules: SystemRequirementRule[];
      abnormalRules: SystemRequirementRule[];
      trace: { layer: string; value: string }[];
    };
  };
};

function buildSystemRequirementRules(
  content: Content,
  progress: NoteProgressState,
): {
  normalRules: SystemRequirementRule[];
  abnormalRules: SystemRequirementRule[];
} {
  const rulesPhase = content.phases.find((p) => p.kind === "rules");
  if (!rulesPhase || rulesPhase.kind !== "rules") {
    return { normalRules: [], abnormalRules: [] };
  }

  const mapRule = (rule: (typeof rulesPhase.rules)[number]): SystemRequirementRule | null => {
    const choice = progress.rules.values[rule.key];
    if (!choice) return null;
    const option = rule.options.find((item) => item.key === choice);
    return {
      element: rule.element,
      label: rule.label,
      choice,
      desc: option?.desc ?? "",
      category: rule.category,
    };
  };

  const normalRules = rulesPhase.rules
    .filter((rule) => rule.category === "normal")
    .map(mapRule)
    .filter((rule): rule is SystemRequirementRule => rule !== null);

  const abnormalRules = rulesPhase.rules
    .filter((rule) => rule.category === "abnormal")
    .map(mapRule)
    .filter((rule): rule is SystemRequirementRule => rule !== null);

  return { normalRules, abnormalRules };
}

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

  const { normalRules, abnormalRules } = buildSystemRequirementRules(
    content,
    progress,
  );

  const trace =
    rulesPhase && rulesPhase.kind === "rules"
      ? rulesPhase.trace.map((item, index) => ({
          layer: item.layer,
          value: resolveTraceItems(rulesPhase, content, progress)[index] ?? "—",
        }))
      : [];

  const listStyle = progress.reqDecide.decisions.list ?? "未決定";
  const progressStyle = progress.reqDecide.decisions.prog ?? "未決定";
  const decisionsSummary =
    decisions.length > 0
      ? decisions.map((d) => `${d.title}: ${d.choice}`).join(", ")
      : "—";

  const traceRuleItem = rulesPhase?.kind === "rules"
    ? rulesPhase.trace.find((item) => item.from?.startsWith("rules."))
    : undefined;
  const traceRuleKey = traceRuleItem?.from?.slice("rules.".length);
  const traceRuleChoice = traceRuleKey
    ? progress.rules.values[traceRuleKey]
    : undefined;
  const traceRuleDefinition =
    traceRuleKey && rulesPhase?.kind === "rules"
      ? rulesPhase.rules.find((item) => item.key === traceRuleKey)
      : undefined;
  const traceRuleOption = traceRuleDefinition?.options.find(
    (item) => item.key === traceRuleChoice,
  );
  const primaryRule =
    traceRuleChoice && traceRuleOption
      ? {
          choice: traceRuleChoice,
          desc: traceRuleOption.desc,
        }
      : normalRules[0]
        ? { choice: normalRules[0].choice, desc: normalRules[0].desc }
        : null;

  const summaryTrace = [
    { layer: "目標", value: content.case.kpi },
    { layer: "課題", value: truncateText(problemText || "—", 40) },
    { layer: "論点", value: truncateText(decisionsSummary, 40) },
    { layer: "画面", value: `${listStyle} / ${progressStyle}` },
    {
      layer: "ルール",
      value: primaryRule
        ? truncateText(`${primaryRule.choice}（${primaryRule.desc}）`, 40)
        : "—",
    },
  ];

  return {
    title: `${content.case.name} 要件定義書`,
    summaryTrace,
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
        listStyle,
        progressStyle,
        mockNote:
          mockPhase && mockPhase.kind === "mockup"
            ? mockPhase.referenceSlot.note
            : "",
      },
      systemRequirements: {
        normalRules,
        abnormalRules,
        trace,
      },
    },
  };
}
