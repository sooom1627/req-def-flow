import type { Content } from "@/src/features/interactive-note/schema/content-schema";

export type MockSlot = {
  id: string;
  label: string;
  decision: string;
};

const MOCK_SLOT_IDS = ["list", "prog"] as const;

export function getMockSlots(
  content: Content,
  decisions: Record<string, string>,
): MockSlot[] {
  const decidePhase = content.phases.find((p) => p.kind === "resolve_issues");
  if (!decidePhase || decidePhase.kind !== "resolve_issues") {
    return MOCK_SLOT_IDS.map((id) => ({
      id,
      label: id,
      decision: decisions[id] ?? "未決定",
    }));
  }

  return MOCK_SLOT_IDS.map((id) => {
    const issue = decidePhase.issues.find((item) => item.id === id);
    return {
      id,
      label: issue?.title ?? id,
      decision: decisions[id] ?? "未決定",
    };
  });
}

export function formatMockSlotsSummary(slots: MockSlot[]): string {
  return slots.map((slot) => `${slot.label}: ${slot.decision}`).join(" / ");
}
