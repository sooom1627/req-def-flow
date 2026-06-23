"use client";

import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import type { RulesPhase } from "@/src/features/interactive-note/schema/content-schema";

type RulesPhaseViewProps = {
  phase: RulesPhase;
};

export function RulesPhaseView({ phase }: RulesPhaseViewProps) {
  const { state, content, updateRule, completePhase } = useNoteState();
  const { values } = state.progress.rules;
  const { decisions } = state.progress.reqDecide;
  const isComplete = isPhaseComplete(phase, state.progress);

  const traceItems = phase.trace.map((item) => {
    if (item.from === "case.kpi") return content.case.kpi;
    if (item.from === "decisions") {
      return Object.entries(decisions)
        .map(([id, val]) => `${id}:${val}`)
        .join(", ") || "—";
    }
    if (item.from === "rules.max") return values.max ?? phase.rules[0]?.default;
    return item.value ?? "—";
  });

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output="ルール"
      summary="システム要件を入力しました"
    >
      <div className="space-y-4">
        <div className="space-y-3">
          {phase.rules.map((rule) => (
            <div key={rule.key} className="flex items-center gap-3">
              <label
                htmlFor={`rule-${rule.key}`}
                className="w-28 shrink-0 text-[13px] text-ink/70"
              >
                {rule.element} — {rule.label}
              </label>
              <input
                id={`rule-${rule.key}`}
                type="text"
                value={values[rule.key] ?? rule.default}
                onChange={(e) => updateRule(rule.key, e.target.value)}
                className="flex-1 rounded border border-black/10 bg-white px-2 py-1 text-[13px] text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
              />
              {rule.suffix && (
                <span className="text-[13px] text-ink/50">{rule.suffix}</span>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-paper/60 px-3 py-2">
          <p className="text-[11px] font-semibold text-ink/50">一本線</p>
          <div className="mt-2 flex flex-wrap items-center gap-1 text-[12px] text-ink/70">
            {phase.trace.map((item, index) => (
              <span key={item.layer} className="flex items-center gap-1">
                {index > 0 && <span className="text-ink/30">→</span>}
                <span className="font-medium">{item.layer}</span>
                <span className="text-ink/50">({traceItems[index]})</span>
              </span>
            ))}
          </div>
        </div>

        {isComplete && (
          <button
            type="button"
            onClick={() => completePhase(phase.id)}
            className="h-7 rounded-full bg-black/5 px-4 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            完了
          </button>
        )}
      </div>
    </PhaseShell>
  );
}
