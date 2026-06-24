"use client";

type AsisNarrativePanelProps = {
  narrative: string;
};

export function AsisNarrativePanel({ narrative }: AsisNarrativePanelProps) {
  return (
    <div className="rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-2 mb-2">
        <span className="flex size-5 items-center justify-center rounded bg-black/[0.04] text-[10px] text-ink/40" aria-hidden>
          <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
        </span>
        <span className="font-medium text-[12px] text-ink/50">事象(≠課題)</span>
      </div>
      <p className="text-[13.5px] leading-relaxed text-ink pl-7">
        {narrative}
      </p>
    </div>
  );
}
