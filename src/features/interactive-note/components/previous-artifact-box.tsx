import type { PreviousArtifact } from "@/src/features/interactive-note/lib/previous-artifacts";

type PreviousArtifactBoxProps = {
  artifact: PreviousArtifact;
};

export function PreviousArtifactBox({ artifact }: PreviousArtifactBoxProps) {
  return (
    <div
      className="mb-4 rounded-r-lg border-l-2 bg-paper/60 px-3 py-2.5"
      style={{ borderLeftColor: artifact.borderColor }}
    >
      <p className="text-[11px] font-semibold text-ink/50">{artifact.title}</p>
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
