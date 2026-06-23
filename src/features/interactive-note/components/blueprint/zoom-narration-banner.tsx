type ZoomNarrationBannerProps = {
  message: string;
  onDismiss: () => void;
};

export function ZoomNarrationBanner({ message, onDismiss }: ZoomNarrationBannerProps) {
  return (
    <div
      role="status"
      className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2"
    >
      <p className="text-[13px] text-ink/80">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="mt-1.5 text-[11px] text-primary hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
      >
        閉じる
      </button>
    </div>
  );
}
