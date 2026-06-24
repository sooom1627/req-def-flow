import type { PreviousArtifact } from "@/src/features/interactive-note/lib/previous-artifacts";

type PreviousArtifactBoxProps = {
  artifact: PreviousArtifact;
};

export function PreviousArtifactBox({ artifact }: PreviousArtifactBoxProps) {
  return (
    <div className="mb-6 rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      {artifact.preface && (
        <div className="flex items-center gap-2 mb-3">
          <span className="flex size-5 items-center justify-center rounded bg-black/[0.04] text-[10px] text-ink/40" aria-hidden>
            <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
          </span>
          <span className="font-medium text-[12px] text-ink/50">事象(≠課題)</span>
          <span className="ml-1 text-[13px] text-ink">{artifact.preface}</span>
        </div>
      )}

      <p
        className={`text-[12px] font-medium text-ink/50 ${artifact.preface ? "mt-3 border-t border-black/[0.06] pt-3" : ""}`}
      >
        {artifact.title}
      </p>

      <div className="mt-2 text-[13.5px] leading-relaxed text-ink">
        {artifact.content.type === "text" ? (
          <p>{artifact.content.text}</p>
        ) : artifact.content.items.length === 0 ? (
          <p className="text-ink/40 italic">まだありません</p>
        ) : (
          <ul className="space-y-1.5 pl-1">
            {artifact.content.items.map((item, index) => (
              <li key={index} className="flex gap-2">
                <span className="text-ink/20 mt-0.5" aria-hidden>
                  →
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {artifact.nextFlow && (
        <div className="mt-4 flex items-center gap-2 border-t border-black/[0.06] pt-3">
          <span className="rounded-sm bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
            Next
          </span>
          <span className="text-[13px] font-medium text-ink">{artifact.nextFlow}</span>
        </div>
      )}
    </div>
  );
}
