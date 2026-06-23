"use client";

import type { ReactNode } from "react";
import { CaseSelectScreen } from "@/src/features/interactive-note/components/case-select-screen";
import { CaseSelectionProvider, useCaseSelection } from "@/src/features/interactive-note/context/case-selection-context";
import { NoteStateProvider } from "@/src/features/interactive-note/context/note-state-context";
import { AppShell } from "@/src/shared/components/layout/app-shell";

type NoteAppShellProps = {
  children: ReactNode;
};

function NoteAppShellInner({ children }: NoteAppShellProps) {
  const { selectedCaseId } = useCaseSelection();

  if (!selectedCaseId) {
    return <CaseSelectScreen />;
  }

  return (
    <NoteStateProvider key={selectedCaseId} caseId={selectedCaseId}>
      <AppShell>{children}</AppShell>
    </NoteStateProvider>
  );
}

export function NoteAppShell({ children }: NoteAppShellProps) {
  return (
    <CaseSelectionProvider>
      <NoteAppShellInner>{children}</NoteAppShellInner>
    </CaseSelectionProvider>
  );
}
