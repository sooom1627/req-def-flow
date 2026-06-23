import type {
  Content,
  RulesPhase,
} from "@/src/features/interactive-note/schema/content-schema";
import type { NoteProgressState } from "@/src/features/interactive-note/lib/phase-completion";

export function resolveTraceItems(
  phase: RulesPhase,
  content: Content,
  progress: NoteProgressState,
): string[] {
  const { values } = progress.rules;
  const { decisions } = progress.reqDecide;

  return phase.trace.map((item) => {
    if (item.from === "case.kpi") return content.case.kpi;
    if (item.from === "decisions") {
      return (
        Object.entries(decisions)
          .map(([id, val]) => `${id}:${val}`)
          .join(", ") || "—"
      );
    }
    if (item.from === "rules.max") {
      return values.max ?? phase.rules[0]?.default ?? "—";
    }
    return item.value ?? "—";
  });
}
