"use client";

import { useCallback, type RefObject } from "react";

type ConfirmActionDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  description: string;
  titleId: string;
  descId: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
};

export function ConfirmActionDialog({
  dialogRef,
  title,
  description,
  titleId,
  descId,
  confirmLabel = "実行する",
  cancelLabel = "キャンセル",
  onConfirm,
}: ConfirmActionDialogProps) {
  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, [dialogRef]);

  const handleConfirm = useCallback(() => {
    closeDialog();
    onConfirm();
  }, [closeDialog, onConfirm]);

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onCancel={closeDialog}
      className="fixed inset-0 m-auto w-[min(100%-2rem,360px)] rounded-xl border border-black/[0.08] bg-panel p-0 shadow-xl backdrop:bg-black/20 open:flex open:flex-col"
    >
      <div className="space-y-4 px-5 py-4">
        <div className="space-y-2">
          <h2
            id={titleId}
            className="text-[15px] font-semibold tracking-[-0.01em] text-ink"
          >
            {title}
          </h2>
          <p id={descId} className="text-[13px] leading-relaxed text-ink/70">
            {description}
          </p>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={closeDialog}
            className="h-7 rounded-full border border-black/[0.08] bg-white px-3 text-[11px] font-semibold text-ink/70 transition-colors hover:bg-black/3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="h-7 rounded-full bg-ink px-3 text-[11px] font-semibold text-white transition-colors hover:bg-ink/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
