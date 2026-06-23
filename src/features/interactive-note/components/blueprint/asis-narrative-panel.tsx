"use client";

type AsisNarrativePanelProps = {
  narrative: string;
  nextLabel: string;
  onComplete: () => void;
};

export function AsisNarrativePanel({
  narrative,
  nextLabel,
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
        className="h-auto min-h-7 rounded-full bg-black/5 px-3 py-1.5 text-left text-[11px] font-semibold whitespace-normal text-primary hover:bg-black/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
      >
        {nextLabel}
      </button>
    </div>
  );
}
