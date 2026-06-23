"use client";

import type { ReactNode } from "react";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";

type PhaseFooterActionsProps = {
  canGoBack: boolean;
  backLabel: string;
  onGoBack: () => void;
  nextButton: ReactNode;
};

export function PhaseFooterActions({
  canGoBack,
  backLabel,
  onGoBack,
  nextButton,
}: PhaseFooterActionsProps) {
  return (
    <div className="flex w-full items-center justify-between gap-3">
      {canGoBack ? (
        <NextStepButton variant="secondary" label={backLabel} onClick={onGoBack} />
      ) : (
        <span aria-hidden="true" />
      )}
      {nextButton}
    </div>
  );
}
