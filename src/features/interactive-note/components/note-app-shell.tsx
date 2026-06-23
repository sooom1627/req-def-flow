"use client";

import type { ReactNode } from "react";
import { ProgressRail } from "@/src/features/interactive-note/components/progress-rail";
import { NoteStateProvider } from "@/src/features/interactive-note/context/note-state-context";
import { AppShell } from "@/src/shared/components/layout/app-shell";

type NoteAppShellProps = {
  children: ReactNode;
};

export function NoteAppShell({ children }: NoteAppShellProps) {
  return (
    <NoteStateProvider>
      <AppShell sidebar={<ProgressRail />}>{children}</AppShell>
    </NoteStateProvider>
  );
}
