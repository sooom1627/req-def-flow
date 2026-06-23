"use client";

import { useCaseSelection } from "@/src/features/interactive-note/context/case-selection-context";

type ChangeCaseLinkProps = {
  className?: string;
};

export function ChangeCaseLink({ className }: ChangeCaseLinkProps) {
  const { clearCase } = useCaseSelection();

  return (
    <button
      type="button"
      onClick={clearCase}
      className={
        className ??
        "text-[13px] text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
      }
    >
      別の題材を選ぶ
    </button>
  );
}
