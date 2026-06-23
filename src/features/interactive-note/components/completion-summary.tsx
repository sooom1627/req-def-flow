"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { useCaseSelection } from "@/src/features/interactive-note/context/case-selection-context";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { ReferenceScreenSlot } from "@/src/features/interactive-note/components/wireframes/wireframe-slot";
import { getMockSlots } from "@/src/features/interactive-note/lib/mock-slots";
import { buildRequirementsDocument } from "@/src/features/interactive-note/lib/requirements-document";
import { getSelectedWireframeKeys } from "@/src/features/interactive-note/lib/wireframe-key";

function DocumentSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
        {title}
      </h3>
      {children}
    </section>
  );
}

function LabeledPanel({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-black/6 bg-white px-4 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
      <p className="text-[11px] font-semibold text-ink/40">{label}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export function CompletionSummary() {
  const { content, state } = useNoteState();
  const { clearCase } = useCaseSelection();
  const sectionRef = useRef<HTMLElement>(null);
  const hasScrolledRef = useRef(false);

  const document = useMemo(
    () => buildRequirementsDocument(content, state.progress),
    [content, state.progress],
  );

  const mockSlots = useMemo(
    () => getMockSlots(content, state.progress.reqDecide.decisions),
    [content, state.progress.reqDecide.decisions],
  );

  const referenceWireframeKeys = useMemo(
    () => getSelectedWireframeKeys(content, state.progress.reqDecide.decisions),
    [content, state.progress.reqDecide.decisions],
  );

  const mockPhase = content.phases.find((phase) => phase.kind === "mockup");
  const referenceImageUrl =
    mockPhase && mockPhase.kind === "mockup" && mockPhase.referenceSlot.imageUrl
      ? mockPhase.referenceSlot.imageUrl
      : undefined;

  useEffect(() => {
    if (hasScrolledRef.current || !sectionRef.current) return;
    hasScrolledRef.current = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    sectionRef.current.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const { planning, currentIssues, futureVision, concreteImage, systemRequirements } =
    document.sections;

  return (
    <section
      ref={sectionRef}
      id="completion-summary"
      className="fine-card rounded-2xl px-4 py-5 md:px-5"
      aria-labelledby="completion-summary-title"
    >
      <div className="space-y-5">
        <div className="space-y-2">
          <h2
            id="completion-summary-title"
            className="text-[21px] font-semibold tracking-[-0.02em] text-ink"
          >
            {document.title}
          </h2>
          <p className="text-[13px] leading-relaxed text-ink/70">
            5フェーズを完了しました。企画からシステム要件までつながった要件定義書ができました。
          </p>
        </div>

        {document.summaryTrace.length > 0 && (
          <LabeledPanel label="企画→要件の繋がりの全体像">
            <div className="flex flex-wrap items-center gap-1 text-[12px] text-ink/70">
              {document.summaryTrace.map((item, index) => (
                <span key={item.layer} className="flex items-center gap-1">
                  {index > 0 && <span className="text-ink/30">→</span>}
                  <span className="font-medium">{item.layer}</span>
                  <span className="text-ink/50">({item.value})</span>
                </span>
              ))}
            </div>
          </LabeledPanel>
        )}

        <div className="space-y-6 divide-y divide-black/6">
          <DocumentSection title="1. 企画">
            <div className="space-y-3">
              <LabeledPanel label="題材">
                <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                  {planning.caseName}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/80">
                  {planning.overview}
                </p>
              </LabeledPanel>
              <LabeledPanel label="現状の事象">
                <p className="text-[13px] leading-relaxed text-ink/80">
                  {planning.challenge}
                </p>
              </LabeledPanel>
              <LabeledPanel label="目指す姿 / KPI">
                <p className="text-[13px] text-ink/80">目指す姿: {planning.toBe}</p>
                <p className="mt-1 text-[12px] text-ink/60">KPI: {planning.kpi}</p>
              </LabeledPanel>
              <LabeledPanel label="As Is（現状の体験）">
                <p className="text-[13px] leading-relaxed text-ink/80">
                  {planning.asIsNarrative}
                </p>
              </LabeledPanel>
            </div>
          </DocumentSection>

          <DocumentSection title="2. 現状課題">
            <div className="space-y-3 pt-3">
              <LabeledPanel label="定めた課題">
                <p className="text-[13px] leading-relaxed text-ink/80">
                  {currentIssues.problemText}
                </p>
              </LabeledPanel>
              {currentIssues.stumbles.length > 0 && (
                <LabeledPanel label="見つけたつまずき">
                  <ul className="list-inside list-disc space-y-1 text-[13px] text-ink/80">
                    {currentIssues.stumbles.map((stumble) => (
                      <li key={stumble}>{stumble}</li>
                    ))}
                  </ul>
                </LabeledPanel>
              )}
            </div>
          </DocumentSection>

          <DocumentSection title="3. 将来の姿">
            <div className="space-y-3 pt-3">
              <LabeledPanel label="To Be">
                <p className="text-[13px] leading-relaxed text-ink/80">
                  {futureVision.narrative}
                </p>
              </LabeledPanel>
              {futureVision.actions.length > 0 && (
                <LabeledPanel label="行動フロー">
                  <ol className="list-inside list-decimal space-y-1 text-[13px] text-ink/80">
                    {futureVision.actions.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ol>
                </LabeledPanel>
              )}
              {futureVision.decisions.length > 0 && (
                <LabeledPanel label="論点の決定">
                  <ul className="space-y-2">
                    {futureVision.decisions.map((decision) => (
                      <li key={decision.title} className="text-[13px] text-ink/80">
                        <span className="font-medium">{decision.title}</span>
                        {": "}
                        {decision.choice}
                        {decision.desc && (
                          <span className="text-ink/60"> — {decision.desc}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </LabeledPanel>
              )}
            </div>
          </DocumentSection>

          <DocumentSection title="4. 将来の姿の具体的なイメージ">
            <div className="space-y-3 pt-3">
              <LabeledPanel label="画面構成">
                <p className="text-[13px] text-ink/80">
                  {mockSlots.map((slot) => `${slot.label}: ${slot.decision}`).join(" / ")}
                </p>
              </LabeledPanel>
              {concreteImage.mockNote && (
                <ReferenceScreenSlot
                  imageUrl={referenceImageUrl}
                  wireframeKeys={referenceWireframeKeys}
                  note={concreteImage.mockNote}
                />
              )}
            </div>
          </DocumentSection>

          <DocumentSection title="5. システム要件">
            <div className="space-y-3 pt-3">
              {systemRequirements.normalRules.length > 0 && (
                <LabeledPanel label="正常系">
                  <ul className="space-y-2">
                    {systemRequirements.normalRules.map((rule) => (
                      <li
                        key={`normal-${rule.element}-${rule.label}`}
                        className="text-[13px] text-ink/80"
                      >
                        {rule.element} — {rule.label}: {rule.choice}
                        {rule.desc ? `（${rule.desc}）` : ""}
                      </li>
                    ))}
                  </ul>
                </LabeledPanel>
              )}
              {systemRequirements.abnormalRules.length > 0 && (
                <LabeledPanel label="異常系">
                  <ul className="space-y-2">
                    {systemRequirements.abnormalRules.map((rule) => (
                      <li
                        key={`abnormal-${rule.element}-${rule.label}`}
                        className="text-[13px] text-ink/80"
                      >
                        {rule.element} — {rule.label}: {rule.choice}
                        {rule.desc ? `（${rule.desc}）` : ""}
                      </li>
                    ))}
                  </ul>
                </LabeledPanel>
              )}
              {systemRequirements.trace.length > 0 && (
                <LabeledPanel label="企画→要件の繋がり">
                  <div className="flex flex-wrap items-center gap-1 text-[12px] text-ink/70">
                    {systemRequirements.trace.map((item, index) => (
                      <span key={item.layer} className="flex items-center gap-1">
                        {index > 0 && <span className="text-ink/30">→</span>}
                        <span className="font-medium">{item.layer}</span>
                        <span className="text-ink/50">({item.value})</span>
                      </span>
                    ))}
                  </div>
                </LabeledPanel>
              )}
            </div>
          </DocumentSection>
        </div>

        <div className="flex justify-center border-t border-black/6 pt-5">
          <NextStepButton
            label="コース選択画面に戻る"
            variant="secondary"
            onClick={clearCase}
          />
        </div>
      </div>
    </section>
  );
}
