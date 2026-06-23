"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import {
  noteIntroPath,
  notePhasePath,
  parseNoteRoute,
} from "@/src/features/interactive-note/lib/note-routes";

export function NoteRouteGuard() {
  const pathname = usePathname();
  const router = useRouter();
  const { getPhaseStatus, isAllPhasesDone, state } = useNoteState();

  useEffect(() => {
    const parsed = parseNoteRoute(pathname);
    if (parsed.type !== "phase" && parsed.type !== "complete") {
      return;
    }

    if (parsed.type === "phase") {
      const status = getPhaseStatus(parsed.phaseId);
      if (status === "locked") {
        router.replace(noteIntroPath(parsed.caseId));
      }
      return;
    }

    if (!isAllPhasesDone) {
      router.replace(notePhasePath(parsed.caseId, state.activePhaseId));
    }
  }, [
    pathname,
    router,
    getPhaseStatus,
    isAllPhasesDone,
    state.activePhaseId,
  ]);

  return null;
}
