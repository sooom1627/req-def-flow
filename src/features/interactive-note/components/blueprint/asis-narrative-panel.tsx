"use client";

type AsisNarrativePanelProps = {
  narrative: string;
};

export function AsisNarrativePanel({ narrative }: AsisNarrativePanelProps) {
  return (
    <div className="rounded-2xl border border-black/6 bg-white px-4 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
      <p className="text-[13px] leading-relaxed text-ink">
        <span className="font-semibold text-ink/60">事象(≠課題)：</span>
        {narrative}
      </p>
    </div>
  );
}
