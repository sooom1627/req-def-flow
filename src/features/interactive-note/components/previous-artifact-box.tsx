import type { PreviousArtifact } from "@/src/features/interactive-note/lib/previous-artifacts";

type PreviousArtifactBoxProps = {
  artifact: PreviousArtifact;
};

export function PreviousArtifactBox({ artifact }: PreviousArtifactBoxProps) {
  return (
    <div className="mb-4 rounded-xl border border-black/[0.08] bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      {artifact.preface && (
        <p className="text-[13px] leading-relaxed text-ink/70">
          <span className="font-semibold text-ink/60">事象(≠課題)：</span>
          {artifact.preface}
        </p>
      )}

      <p
        className={`text-[11px] font-semibold text-ink/40 ${artifact.preface ? "mt-3 border-t border-black/[0.08] pt-3" : ""}`}
      >
        {artifact.title}
      </p>

      <div className="mt-1.5 text-[13px] leading-relaxed text-ink/70">
        {artifact.content.type === "text" ? (
          <p>{artifact.content.text}</p>
        ) : artifact.content.items.length === 0 ? (
          <p className="text-ink/50">まだありません</p>
        ) : (
          <ul className="space-y-1">
            {artifact.content.items.map((item, index) => (
              <li key={index} className="flex gap-2">
                <span className="text-ink/30" aria-hidden>
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {artifact.nextFlow && (
        <p className="mt-3 border-t border-black/[0.08] pt-3 text-[13px] leading-relaxed">
          <span className="font-semibold text-ink">Next：</span>
          <span className="font-semibold text-ink">{artifact.nextFlow}</span>
        </p>
      )}
    </div>
  );
}
