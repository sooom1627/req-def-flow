"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { parseNoteRoute } from "@/src/features/interactive-note/lib/note-routes";

export function NoteRouteSync() {
  const pathname = usePathname();
  const { syncFromRoute } = useNoteState();

  useEffect(() => {
    const parsed = parseNoteRoute(pathname);

    if (parsed.type === "intro") {
      syncFromRoute({ view: "intro" });
      return;
    }

    if (parsed.type === "phase") {
      syncFromRoute({ view: "phase", phaseId: parsed.phaseId });
      return;
    }

    if (parsed.type === "complete") {
      syncFromRoute({ view: "complete" });
    }
  }, [pathname, syncFromRoute]);

  return null;
}
