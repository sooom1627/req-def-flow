"use client";

import type { ReactNode } from "react";
import type { CaseId } from "@/src/features/interactive-note/content/cases/catalog";
import { NoteRouteGuard } from "@/src/features/interactive-note/components/note-route-guard";
import { NoteRouteSync } from "@/src/features/interactive-note/components/note-route-sync";
import { NoteStateProvider } from "@/src/features/interactive-note/context/note-state-context";
import { AppShell } from "@/src/shared/components/layout/app-shell";

type NoteLayoutClientProps = {
  caseId: CaseId;
  children: ReactNode;
};

export function NoteLayoutClient({ caseId, children }: NoteLayoutClientProps) {
  return (
    <NoteStateProvider caseId={caseId}>
      <NoteRouteSync />
      <NoteRouteGuard />
      <AppShell>{children}</AppShell>
    </NoteStateProvider>
  );
}
