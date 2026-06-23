"use client";

import { useCallback, useRef } from "react";
import { ConfirmActionDialog } from "@/src/features/interactive-note/components/confirm-action-dialog";
import { useNoteNavigation } from "@/src/features/interactive-note/hooks/use-note-navigation";

type ResetButtonProps = {
  label?: string;
};

export function ResetButton({ label = "最初から" }: ResetButtonProps) {
  const { handleResetAll } = useNoteNavigation();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDialog = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const handleConfirm = useCallback(() => {
    handleResetAll();
  }, [handleResetAll]);

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="h-7 rounded-full border border-black/6 bg-white px-3 text-[11px] font-semibold text-ink/60 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset] transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
      >
        {label}
      </button>

      <ConfirmActionDialog
        dialogRef={dialogRef}
        titleId="reset-button-dialog-title"
        descId="reset-button-dialog-desc"
        title="最初からやり直しますか？"
        description="すべての進捗が消えます。この操作は取り消せません。"
        confirmLabel="やり直す"
        onConfirm={handleConfirm}
      />
    </>
  );
}
