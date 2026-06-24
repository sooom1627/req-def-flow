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
      className="fixed inset-0 m-auto w-[min(100%-2rem,360px)] rounded-lg border border-black/[0.08] bg-white p-0 shadow-lg backdrop:bg-black/[0.15] open:flex open:flex-col"
    >
      <div className="space-y-4 px-5 py-4">
        <div className="space-y-2">
          <h2
            id={titleId}
            className="text-[14px] font-semibold tracking-[-0.01em] text-ink"
          >
            {title}
          </h2>
          <p id={descId} className="text-[12.5px] leading-relaxed text-ink/70">
            {description}
          </p>
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={closeDialog}
            className="rounded-[4px] border border-black/[0.08] bg-white px-3 py-1.5 text-[12px] font-medium text-ink/70 transition-colors hover:bg-black/[0.03] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="rounded-[4px] border border-[#d9554f] bg-[#d9554f] px-3 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[#c9453f] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d9554f]/40 shadow-sm"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
