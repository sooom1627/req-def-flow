"use client";

import { useCallback, useRef } from "react";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

type ResetButtonProps = {
  label?: string;
};

export function ResetButton({ label = "最初から" }: ResetButtonProps) {
  const { resetAll } = useNoteState();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDialog = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const handleConfirm = useCallback(() => {
    closeDialog();
    resetAll();
  }, [closeDialog, resetAll]);

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="h-7 rounded-full border border-black/6 bg-white px-3 text-[11px] font-semibold text-ink/60 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset] transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
      >
        {label}
      </button>

      <dialog
        ref={dialogRef}
        role="alertdialog"
        aria-labelledby="reset-dialog-title"
        aria-describedby="reset-dialog-desc"
        onCancel={closeDialog}
        className="fixed inset-0 m-auto w-[min(100%-2rem,360px)] rounded-2xl border border-black/6 bg-panel p-0 shadow-xl backdrop:bg-black/20 open:flex open:flex-col"
      >
        <div className="space-y-4 px-5 py-4">
          <div className="space-y-2">
            <h2
              id="reset-dialog-title"
              className="text-[15px] font-semibold tracking-[-0.01em] text-ink"
            >
              最初からやり直しますか？
            </h2>
            <p id="reset-dialog-desc" className="text-[13px] leading-relaxed text-ink/70">
              すべての進捗が消えます。この操作は取り消せません。
            </p>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closeDialog}
              className="h-7 rounded-full border border-black/6 bg-white px-3 text-[11px] font-semibold text-ink/70 transition-colors hover:bg-black/3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
            >
              キャンセル
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="h-7 rounded-full bg-ink px-3 text-[11px] font-semibold text-white transition-colors hover:bg-ink/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
            >
              やり直す
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
