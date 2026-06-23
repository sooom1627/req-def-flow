"use client";

type AsisNarrativePanelProps = {
  narrative: string;
};

export function AsisNarrativePanel({ narrative }: AsisNarrativePanelProps) {
  return (
    <div className="rounded-lg border border-black/6 bg-white px-4 py-3">
      <p className="text-[13px] leading-relaxed text-ink">{narrative}</p>
    </div>
  );
}
