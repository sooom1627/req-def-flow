"use client";

import { useCallback, useEffect, useRef } from "react";
import { ConfirmActionDialog } from "@/src/features/interactive-note/components/confirm-action-dialog";
import { useCaseSelection } from "@/src/features/interactive-note/context/case-selection-context";
import {
  useNoteState,
  type ViewMode,
} from "@/src/features/interactive-note/context/note-state-context";

type NoteNavPanelProps = {
  open: boolean;
  onClose: () => void;
  viewMode: ViewMode;
};

function needsLeaveConfirm(viewMode: ViewMode): boolean {
  return viewMode !== "intro";
}

export function NoteNavPanel({ open, onClose, viewMode }: NoteNavPanelProps) {
  const { clearCase } = useCaseSelection();
  const { resetAll } = useNoteState();
  const leaveDialogRef = useRef<HTMLDialogElement>(null);
  const resetDialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
  }, [open]);

  const handleLeaveCase = useCallback(() => {
    onClose();
    if (needsLeaveConfirm(viewMode)) {
      leaveDialogRef.current?.showModal();
      return;
    }
    clearCase();
  }, [clearCase, onClose, viewMode]);

  const handleConfirmLeave = useCallback(() => {
    clearCase();
  }, [clearCase]);

  const handleReset = useCallback(() => {
    onClose();
    resetDialogRef.current?.showModal();
  }, [onClose]);

  const handleConfirmReset = useCallback(() => {
    resetAll();
  }, [resetAll]);

  const showReset = viewMode === "lesson" || viewMode === "complete";

  return (
    <>
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-200 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label="メニューを閉じる"
          onClick={onClose}
          className="absolute inset-0 bg-black/20"
        />
        <div
          ref={panelRef}
          id="note-nav-panel"
          role="dialog"
          aria-modal="true"
          aria-label="メニュー"
          tabIndex={-1}
          className={`absolute inset-y-0 right-0 flex w-[min(320px,calc(100vw-2rem))] flex-col border-l border-black/6 bg-white shadow-xl transition-transform duration-200 ease-out motion-reduce:transition-none ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-black/6 px-4 py-3">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
              メニュー
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="h-7 rounded-full border border-black/6 bg-white px-3 text-[11px] font-semibold text-ink/60 transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
            >
              閉じる
            </button>
          </div>

          <nav className="divide-y divide-black/6 px-4">
            <button
              type="button"
              onClick={handleLeaveCase}
              className="w-full py-3 text-left text-[13px] text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
            >
              題材選択に戻る
            </button>
            {showReset && (
              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 text-left text-[13px] text-ink/70 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
              >
                最初からやり直す
              </button>
            )}
          </nav>
        </div>
      </div>

      <ConfirmActionDialog
        dialogRef={leaveDialogRef}
        titleId="leave-case-dialog-title"
        descId="leave-case-dialog-desc"
        title="題材選択に戻りますか？"
        description="現在の進捗は失われます。この操作は取り消せません。"
        confirmLabel="戻る"
        onConfirm={handleConfirmLeave}
      />

      <ConfirmActionDialog
        dialogRef={resetDialogRef}
        titleId="reset-dialog-title"
        descId="reset-dialog-desc"
        title="最初からやり直しますか？"
        description="すべての進捗が消えます。この操作は取り消せません。"
        confirmLabel="やり直す"
        onConfirm={handleConfirmReset}
      />
    </>
  );
}
