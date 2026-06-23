import type { NoteProgressState } from "@/src/features/interactive-note/lib/phase-completion";
import type {
  Content,
  Stumble,
  WriteAction,
} from "@/src/features/interactive-note/schema/content-schema";

export type StumbleResolution = {
  stumbleId: string;
  stumbleLabel: string;
  actionAct: string;
};

function getPlanningStumbles(content: Content): Stumble[] {
  const planningPhase = content.phases.find((phase) => phase.kind === "discovery_loop");
  if (!planningPhase || planningPhase.kind !== "discovery_loop") return [];
  return planningPhase.blueprint.stumbles;
}

function getWriteActions(content: Content): WriteAction[] {
  const writePhase = content.phases.find((phase) => phase.kind === "write_blueprint");
  if (!writePhase || writePhase.kind !== "write_blueprint") return [];
  return writePhase.writeActions;
}

export function getStumbleResolutions(
  content: Content,
  progress: NoteProgressState,
): StumbleResolution[] {
  const stumbles = getPlanningStumbles(content);
  const writeActions = getWriteActions(content);
  const carriedIds = progress.planning.carriedStumbleIds;

  return writeActions.flatMap((action) => {
    const stumbleId = action.resolvesStumbleId;
    if (!stumbleId || !carriedIds.includes(stumbleId)) return [];

    const stumble = stumbles.find((item) => item.id === stumbleId);
    if (!stumble) return [];

    return [
      {
        stumbleId,
        stumbleLabel: stumble.label,
        actionAct: action.act,
      },
    ];
  });
}

export function getResolvedStumbleLabel(
  content: Content,
  progress: NoteProgressState,
  resolvesStumbleId: string | undefined,
): string | null {
  if (!resolvesStumbleId) return null;
  if (!progress.planning.carriedStumbleIds.includes(resolvesStumbleId)) return null;

  const stumble = getPlanningStumbles(content).find(
    (item) => item.id === resolvesStumbleId,
  );
  return stumble?.label ?? null;
}

export function formatResolveInlineMessage(
  template: string,
  stumbleLabel: string,
): string {
  return template.replace("{stumble}", stumbleLabel);
}
