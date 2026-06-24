"use client";

import type { ReactNode } from "react";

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
        <button
          type="button"
          onClick={onGoBack}
          className="rounded-[6px] border border-black/[0.08] bg-white px-4 py-2 text-[13px] font-medium text-ink hover:bg-black/[0.03] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
        >
          {backLabel}
        </button>
      ) : (
        <span aria-hidden="true" />
      )}
      {nextButton}
    </div>
  );
}
