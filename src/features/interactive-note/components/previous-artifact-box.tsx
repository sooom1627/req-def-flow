import type { PreviousArtifact } from "@/src/features/interactive-note/lib/previous-artifacts";

type PreviousArtifactBoxProps = {
  artifact: PreviousArtifact;
};

export function PreviousArtifactBox({ artifact }: PreviousArtifactBoxProps) {
  return (
    <div
      className="mb-4 rounded-2xl border border-black/6 border-l-2 bg-white/70 px-3.5 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]"
      style={{ borderLeftColor: artifact.borderColor }}
    >
      <p className="text-[11px] font-semibold text-ink/40">{artifact.title}</p>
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
    </div>
  );
}
