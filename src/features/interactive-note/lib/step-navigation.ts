import type { PhaseStatus } from "@/src/features/interactive-note/lib/phase-completion";
import type { NoteProgressState } from "@/src/features/interactive-note/lib/phase-completion";
import type { WriteBlueprintPhase } from "@/src/features/interactive-note/schema/content-schema";

export function getCurrentStepIndex(completedIndexes: number[]): number {
  if (completedIndexes.length === 0) return 0;
  const maxCompleted = Math.max(...completedIndexes);
  return Math.min(maxCompleted + 1, 3);
}

type StepBackGuard = {
  phaseStatus: PhaseStatus;
  viewPhaseId: string;
  activePhaseId: string;
};

function isStepBackAllowed({ phaseStatus, viewPhaseId, activePhaseId }: StepBackGuard): boolean {
  return phaseStatus === "active" && viewPhaseId === activePhaseId;
}

export function canGoBackPlanning(
  progress: NoteProgressState["planning"],
  guard: StepBackGuard,
): boolean {
  if (!isStepBackAllowed(guard)) return false;

  const { completedActionIndexes, zoomLevel } = progress;
  const current = getCurrentStepIndex(completedActionIndexes);

  if (current >= 3) return true;
  if (current === 2) {
    if (zoomLevel > 1) return true;
    return completedActionIndexes.includes(1);
  }
  if (current === 1) return completedActionIndexes.includes(0);
  return false;
}

export function applyGoBackPlanning(
  progress: NoteProgressState["planning"],
): NoteProgressState["planning"] | null {
  const { completedActionIndexes, zoomLevel } = progress;
  const current = getCurrentStepIndex(completedActionIndexes);

  if (current === 3) {
    return {
      ...progress,
      completedActionIndexes: completedActionIndexes.filter((index) => index !== 2),
      zoomLevel: 3,
      filledBlanks: {},
      carriedStumbleIds: [],
    };
  }

  if (current === 2) {
    if (zoomLevel === 3) {
      return { ...progress, zoomLevel: 2 };
    }
    if (zoomLevel === 2) {
      return { ...progress, zoomLevel: 1 };
    }
    return {
      ...progress,
      completedActionIndexes: completedActionIndexes.filter((index) => index !== 1),
      zoomLevel: 1,
    };
  }

  if (current === 1) {
    return {
      ...progress,
      completedActionIndexes: completedActionIndexes.filter((index) => index !== 0),
      zoomLevel: 1,
    };
  }

  return null;
}

export function canGoBackReqWrite(
  progress: NoteProgressState["reqWrite"],
  guard: StepBackGuard,
): boolean {
  if (!isStepBackAllowed(guard)) return false;

  const { completedStepIndexes, zoomLevel, writtenActionIndexes } = progress;
  const current = getCurrentStepIndex(completedStepIndexes);

  if (current >= 3) return true;
  if (current === 2) {
    if (writtenActionIndexes.length > 0) return true;
    if (zoomLevel > 1) return true;
    return completedStepIndexes.includes(1);
  }
  if (current === 1) return completedStepIndexes.includes(0);
  return false;
}

export function applyGoBackReqWrite(
  progress: NoteProgressState["reqWrite"],
  writePhase: WriteBlueprintPhase,
): NoteProgressState["reqWrite"] | null {
  const { completedStepIndexes, zoomLevel, writtenActionIndexes, flags } = progress;
  const current = getCurrentStepIndex(completedStepIndexes);

  if (current === 3) {
    return {
      ...progress,
      completedStepIndexes: completedStepIndexes.filter((index) => index !== 2),
    };
  }

  if (current === 2) {
    if (writtenActionIndexes.length > 0) {
      const lastIndex = Math.max(...writtenActionIndexes);
      const action = writePhase.writeActions[lastIndex];
      const nextWritten = writtenActionIndexes.filter((index) => index !== lastIndex);
      const nextFlags =
        action?.flag && flags.length > 0 ? flags.slice(0, -1) : flags;

      return {
        ...progress,
        writtenActionIndexes: nextWritten,
        flags: nextFlags,
      };
    }

    if (zoomLevel === 3) {
      return { ...progress, zoomLevel: 2 };
    }
    if (zoomLevel === 2) {
      return { ...progress, zoomLevel: 1 };
    }

    return {
      ...progress,
      completedStepIndexes: completedStepIndexes.filter((index) => index !== 1),
      zoomLevel: 1,
    };
  }

  if (current === 1) {
    return {
      ...progress,
      completedStepIndexes: completedStepIndexes.filter((index) => index !== 0),
      zoomLevel: 1,
    };
  }

  return null;
}
