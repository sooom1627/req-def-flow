"use client";

type ToBeNarrativePanelProps = {
  narrative: string;
};

export function ToBeNarrativePanel({ narrative }: ToBeNarrativePanelProps) {
  return (
    <div className="rounded-lg border border-black/6 bg-white px-4 py-3">
      <p className="text-[13px] leading-relaxed text-ink">{narrative}</p>
    </div>
  );
}
