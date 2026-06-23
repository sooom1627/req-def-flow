import { NOTE_LEARNING_FLOW } from "@/src/features/interactive-note/content/note-meta";

export function LearningFlowStrip() {
  return (
    <div className="fine-card overflow-hidden rounded-2xl">
      <div className="border-b border-black/6 px-4 py-3 md:px-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40">
          学習の流れ
        </p>
        <p className="mt-0.5 text-[13px] text-ink/70">
          企画からシステム要件まで、約15分で一気通貫
        </p>
      </div>
      <ol className="grid divide-y divide-black/6 md:grid-cols-5 md:divide-x md:divide-y-0">
        {NOTE_LEARNING_FLOW.map((item) => (
          <li key={item.step} className="px-4 py-3 md:px-3 md:py-4">
            <span className="text-[10px] font-semibold tabular-nums text-primary/70">
              STEP {item.step}
            </span>
            <p className="mt-1 text-[13px] font-semibold tracking-[-0.01em] text-ink">
              {item.phase}
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-ink/55">
              {item.desc}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
