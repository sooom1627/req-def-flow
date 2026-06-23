import type {
  Problem,
  Stumble,
} from "@/src/features/interactive-note/schema/content-schema";

const PLACEHOLDER = "【___】";

export type ProblemTextPart = {
  text: string;
  highlight: boolean;
};

export function mergeStumbleFills(stumbles: Stumble[]): Record<string, string> {
  const merged: Record<string, string> = {};

  for (const stumble of stumbles) {
    for (const [key, value] of Object.entries(stumble.fills)) {
      if (value) {
        merged[key] = value;
      }
    }
  }

  return merged;
}

export function hasAnyFilledBlanks(
  filledBlanks: Record<string, string>,
): boolean {
  return Object.keys(filledBlanks).length > 0;
}

export function splitProblemText(
  problem: Problem,
  filledBlanks: Record<string, string>,
): ProblemTextPart[] {
  const parts: ProblemTextPart[] = [];
  const template = problem.template;
  const pattern = /\{(\w+)\}/g;
  let lastIndex = 0;

  for (const match of template.matchAll(pattern)) {
    const matchIndex = match.index ?? 0;

    if (matchIndex > lastIndex) {
      parts.push({
        text: template.slice(lastIndex, matchIndex),
        highlight: false,
      });
    }

    const key = match[1];
    const value = filledBlanks[key];
    parts.push({
      text: value ? `【${value}】` : PLACEHOLDER,
      highlight: Boolean(value),
    });
    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < template.length) {
    parts.push({
      text: template.slice(lastIndex),
      highlight: false,
    });
  }

  return parts;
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
