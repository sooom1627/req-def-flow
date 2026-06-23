import type { Content } from "@/src/features/interactive-note/schema/content-schema";

const ISSUE_TO_BINDING: Record<string, string> = {
  list: "list",
  prog: "progress",
};

const MOCK_SLOT_IDS = ["list", "prog"] as const;

function getMockupPhase(content: Content) {
  return content.phases.find((phase) => phase.kind === "mockup");
}

export function getWireframeKey(
  content: Content,
  issueId: string,
  optionKey: string,
): string | undefined {
  const mockPhase = getMockupPhase(content);
  if (!mockPhase || mockPhase.kind !== "mockup") {
    return undefined;
  }

  const bindingKey = ISSUE_TO_BINDING[issueId] ?? issueId;
  const binding = mockPhase.bindings[bindingKey];
  return binding?.render[optionKey];
}

export function getSelectedWireframeKeys(
  content: Content,
  decisions: Record<string, string>,
): string[] {
  const mockPhase = getMockupPhase(content);
  if (!mockPhase || mockPhase.kind !== "mockup") {
    return [];
  }

  return MOCK_SLOT_IDS.flatMap((issueId) => {
    const decision = decisions[issueId];
    if (!decision) {
      return [];
    }

    const key = getWireframeKey(content, issueId, decision);
    return key ? [key] : [];
  });
}
