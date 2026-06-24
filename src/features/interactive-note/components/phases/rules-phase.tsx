"use client";

import type { PhaseSlot } from "@/src/features/interactive-note/components/phase-view";
import { PanelInfoCard } from "@/src/features/interactive-note/components/blueprint/panel-info-card";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { PhaseShell } from "@/src/features/interactive-note/components/phase-shell";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { useNoteNavigation } from "@/src/features/interactive-note/hooks/use-note-navigation";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import { resolveTraceItems } from "@/src/features/interactive-note/lib/trace-items";
import type { RulesPhase } from "@/src/features/interactive-note/schema/content-schema";

type RulesPhaseViewProps = {
  phase: RulesPhase;
  slot: PhaseSlot;
};

function RuleGroup({
  title,
  rules,
  values,
  onSelect,
}: {
  title: string;
  rules: RulesPhase["rules"];
  values: Record<string, string>;
  onSelect: (ruleKey: string, optionKey: string) => void;
}) {
  if (rules.length === 0) return null;

  return (
    <div className="space-y-4">
      <p className="text-[13px] font-semibold text-ink/60">{title}</p>
      {rules.map((rule) => (
        <div key={rule.key} className="space-y-2.5">
          <p className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
            {rule.element} — {rule.label}
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {rule.options.map((option) => {
              const isSelected = values[rule.key] === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => onSelect(rule.key, option.key)}
                  className={`rounded-md border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 ${
                    isSelected
                      ? "border-primary/30 bg-primary/[0.03] shadow-sm"
                      : "border-black/[0.08] bg-white hover:bg-black/[0.02]"
                  }`}
                >
                  <p className="text-[13px] font-medium text-ink">{option.key}</p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink/50">{option.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function RulesPhaseFooter({ phase }: { phase: RulesPhase }) {
  const { state } = useNoteState();
  const { handleCompletePhase } = useNoteNavigation();
  const isComplete = isPhaseComplete(phase, state.progress);

  return (
    <NextStepButton
      label="完了"
      disabled={!isComplete}
      onClick={() => handleCompletePhase(phase.id)}
    />
  );
}

export function RulesPhaseView({ phase, slot }: RulesPhaseViewProps) {
  const { state, content, decideRule } = useNoteState();
  const { values } = state.progress.rules;
  const isComplete = isPhaseComplete(phase, state.progress);
  const traceItems = resolveTraceItems(phase, content, state.progress);

  const normalRules = phase.rules.filter((rule) => rule.category === "normal");
  const abnormalRules = phase.rules.filter(
    (rule) => rule.category === "abnormal",
  );

  const summary = isComplete
    ? phase.rules
        .map((rule) => {
          const choice = values[rule.key];
          return choice ? `${rule.label}: ${choice}` : null;
        })
        .filter((item): item is string => item !== null)
        .join(" / ")
    : undefined;

  if (slot === "panel") {
    return (
      <div className="space-y-4">
        <PanelInfoCard
          title={phase.panelCopy.selectTitle}
          body={phase.panelCopy.selectBody}
        />
        <RuleGroup
          title={phase.panelCopy.normalLabel}
          rules={normalRules}
          values={values}
          onSelect={decideRule}
        />
        <RuleGroup
          title={phase.panelCopy.abnormalLabel}
          rules={abnormalRules}
          values={values}
          onSelect={decideRule}
        />
      </div>
    );
  }

  return (
    <PhaseShell
      phaseId={phase.id}
      title={phase.title}
      color={phase.color}
      output="ルール"
      summary={summary ?? "システム要件を入力しました"}
    >
      <div className="rounded-lg border border-black/[0.08] bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <p className="text-[11px] font-medium text-ink/40">企画→要件の繋がり</p>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[12.5px] text-ink/70">
          {phase.trace.map((item, index) => (
            <span key={item.layer} className="flex items-center gap-1">
              {index > 0 && <span className="text-ink/30">→</span>}
              <span className="font-medium">{item.layer}</span>
              <span className="text-ink/50">({traceItems[index]})</span>
            </span>
          ))}
        </div>
      </div>
    </PhaseShell>
  );
}
