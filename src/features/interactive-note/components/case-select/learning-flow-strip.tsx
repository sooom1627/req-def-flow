import { NOTE_LEARNING_FLOW } from "@/src/features/interactive-note/content/note-meta";

export function LearningFlowStrip() {
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-black/[0.02] p-4 text-[12px]">
      <div className="flex items-center gap-2 text-ink/50">
        <svg
          viewBox="0 0 24 24"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span>所要時間: 約15分</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-3">
        {NOTE_LEARNING_FLOW.map((item, index) => (
          <div key={item.phase} className="flex items-center gap-2">
            <span className="flex size-4 items-center justify-center rounded-sm bg-black/[0.06] text-[9px] font-medium text-ink/60">
              {index + 1}
            </span>
            <div>
              <span className="font-medium text-ink">{item.phase}</span>
              <span className="ml-1.5 text-ink/40">{item.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
