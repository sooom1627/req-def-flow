"use client";

type AsisNarrativePanelProps = {
  narrative: string;
  completeLabel: string;
  onComplete: () => void;
};

export function AsisNarrativePanel({
  narrative,
  completeLabel,
  onComplete,
}: AsisNarrativePanelProps) {
  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-black/6 bg-white px-4 py-3">
        <p className="text-[13px] leading-relaxed text-ink">{narrative}</p>
      </div>
      <button
        type="button"
        onClick={onComplete}
        className="h-7 rounded-full bg-black/5 px-3 text-[11px] font-semibold text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
      >
        {completeLabel}
      </button>
    </div>
  );
}
