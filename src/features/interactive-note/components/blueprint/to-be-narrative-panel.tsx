"use client";

type ToBeNarrativePanelProps = {
  narrative: string;
};

export function ToBeNarrativePanel({ narrative }: ToBeNarrativePanelProps) {
  return (
    <div className="rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-2 mb-2">
        <span className="flex size-5 items-center justify-center rounded bg-black/[0.04] text-[10px] text-ink/40" aria-hidden>
          <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
        </span>
        <span className="font-medium text-[12px] text-ink/50">あるべき姿</span>
      </div>
      <p className="text-[13.5px] leading-relaxed text-ink pl-7">
        {narrative}
      </p>
    </div>
  );
}
