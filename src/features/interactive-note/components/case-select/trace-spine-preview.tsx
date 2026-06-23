import { NOTE_TRACE_LAYERS } from "@/src/features/interactive-note/content/note-meta";

export function TraceSpinePreview() {
  return (
    <div
      className="fine-card relative overflow-hidden rounded-2xl p-4 md:p-5"
      aria-hidden
    >
      <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-primary/8 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-6 size-28 rounded-full bg-[#2c9883]/10 blur-2xl" />

      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/40">
        一本線のイメージ
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-ink/70">
        各フェーズの成果物が、次の入力としてつながっていきます。
      </p>

      <ol className="mt-4 space-y-0">
        {NOTE_TRACE_LAYERS.map((item, index) => (
          <li key={item.layer} className="relative flex gap-3">
            {index < NOTE_TRACE_LAYERS.length - 1 && (
              <span
                className="absolute left-[11px] top-6 h-[calc(100%-4px)] w-px bg-gradient-to-b from-primary/30 to-primary/5"
                aria-hidden
              />
            )}
            <span className="relative z-10 mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full border border-primary/15 bg-white text-[10px] font-semibold text-primary shadow-[0_1px_0_rgb(255_255_255/0.9)_inset]">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1 pb-3">
              <p className="text-[13px] font-semibold tracking-[-0.01em] text-ink">
                {item.layer}
              </p>
              <p className="text-[11px] text-ink/50">{item.hint}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
