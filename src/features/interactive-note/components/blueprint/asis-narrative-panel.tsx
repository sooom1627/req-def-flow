"use client";

type AsisNarrativePanelProps = {
  narrative: string;
};

export function AsisNarrativePanel({ narrative }: AsisNarrativePanelProps) {
  return (
    <div className="rounded-xl border border-black/[0.08] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <p className="text-[13px] leading-relaxed text-ink">
        <span className="font-semibold text-ink/60">事象(≠課題)：</span>
        {narrative}
      </p>
    </div>
  );
}
