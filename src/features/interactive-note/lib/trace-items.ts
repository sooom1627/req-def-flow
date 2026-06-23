import type {
  Content,
  RulesPhase,
} from "@/src/features/interactive-note/schema/content-schema";
import type { NoteProgressState } from "@/src/features/interactive-note/lib/phase-completion";

function formatRuleValue(phase: RulesPhase, key: string, value: string): string {
  const rule = phase.rules.find((item) => item.key === key);
  const option = rule?.options.find((item) => item.key === value);
  if (option) return `${option.key}（${option.desc}）`;
  return value;
}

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
    if (item.from?.startsWith("rules.")) {
      const key = item.from.slice("rules.".length);
      const value = values[key];
      if (value) return formatRuleValue(phase, key, value);
      return "—";
    }
    return item.value ?? "—";
  });
}
