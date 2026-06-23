import type { Problem } from "@/src/features/interactive-note/schema/content-schema";

const PLACEHOLDER = "【___】";

export function hasAnyFilledBlanks(
  filledBlanks: Record<string, string>,
): boolean {
  return Object.keys(filledBlanks).length > 0;
}

export function renderProblemText(
  problem: Problem,
  filledBlanks: Record<string, string>,
): string {
  if (!hasAnyFilledBlanks(filledBlanks)) {
    return problem.initial;
  }

  return problem.template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    const value = filledBlanks[key];
    return value ? `【${value}】` : PLACEHOLDER;
  });
}

export function isProblemComplete(
  problem: Problem,
  filledBlanks: Record<string, string>,
): boolean {
  return problem.completeWhen.every(
    (key) => filledBlanks[key] !== undefined && filledBlanks[key] !== "",
  );
}
