"use client";

import { useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import type { CaseId } from "@/src/features/interactive-note/content/cases/catalog";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { isPhaseComplete } from "@/src/features/interactive-note/lib/phase-completion";
import {
  homePath,
  noteCompletePath,
  noteIntroPath,
  notePhasePath,
} from "@/src/features/interactive-note/lib/note-routes";

export function useNoteNavigation() {
  const router = useRouter();
  const params = useParams();
  const caseId = params.caseId as CaseId;
  const {
    content,
    state,
    startLesson,
    navigatePhase,
    completePhase,
    resetAll,
    getPhaseStatus,
    isAllPhasesDone,
  } = useNoteState();

  const goHome = useCallback(() => {
    router.push(homePath());
  }, [router]);

  const goIntro = useCallback(() => {
    router.push(noteIntroPath(caseId));
  }, [router, caseId]);

  const handleStartLesson = useCallback(() => {
    const firstPhaseId = content.phases[0]?.id ?? "";
    startLesson();
    router.push(notePhasePath(caseId, firstPhaseId));
  }, [caseId, content.phases, startLesson, router]);

  const handleNavigatePhase = useCallback(
    (phaseId: string) => {
      if (getPhaseStatus(phaseId) === "locked") {
        return;
      }
      navigatePhase(phaseId);
      router.push(notePhasePath(caseId, phaseId));
    },
    [caseId, getPhaseStatus, navigatePhase, router],
  );

  const handleCompletePhase = useCallback(
    (phaseId: string) => {
      const phase = content.phases.find((item) => item.id === phaseId);
      if (!phase) {
        return;
      }

      const phaseIndex = content.phases.findIndex((item) => item.id === phaseId);
      const nextPhase = content.phases[phaseIndex + 1];
      const status = state.phaseStatuses[phaseId];

      // 完了済みフェーズに戻ったあと「次へ」→ 完了処理は不要、次 URL へ進むだけ
      if (status === "done") {
        if (!nextPhase) {
          if (isAllPhasesDone) {
            router.push(noteCompletePath(caseId));
          }
          return;
        }
        navigatePhase(nextPhase.id);
        router.push(notePhasePath(caseId, nextPhase.id));
        return;
      }

      if (status !== "active") {
        return;
      }
      if (!isPhaseComplete(phase, state.progress)) {
        return;
      }

      completePhase(phaseId);

      if (!nextPhase) {
        router.push(noteCompletePath(caseId));
        return;
      }

      router.push(notePhasePath(caseId, nextPhase.id));
    },
    [
      caseId,
      content.phases,
      state.phaseStatuses,
      state.progress,
      isAllPhasesDone,
      completePhase,
      navigatePhase,
      router,
    ],
  );

  const handleResetAll = useCallback(() => {
    resetAll();
    router.push(noteIntroPath(caseId));
  }, [caseId, resetAll, router]);

  return {
    goHome,
    goIntro,
    handleStartLesson,
    handleNavigatePhase,
    handleCompletePhase,
    handleResetAll,
  };
}
