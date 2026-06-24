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
        className="rounded-[4px] border border-black/[0.08] bg-white px-2.5 py-1 text-[11.5px] font-medium text-ink/60 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors hover:bg-black/[0.03] hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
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
