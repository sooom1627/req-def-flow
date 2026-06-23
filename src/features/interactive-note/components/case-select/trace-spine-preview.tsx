import { NOTE_TRACE_LAYERS } from "@/src/features/interactive-note/content/note-meta";

export function TraceSpinePreview() {
  return (
    <div className="rounded-xl border border-black/[0.08] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
        <div>
          <p className="text-[12px] font-medium text-ink">一本線のイメージ</p>
          <p className="mt-0.5 text-[11px] text-ink/50">
            前のフェーズの成果物が、次の入力としてつながっていきます。
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-start md:gap-0">
        {NOTE_TRACE_LAYERS.map((item, index) => (
          <div key={item.layer} className="relative flex flex-1 items-start">
            {/* Desktop Connector */}
            {index < NOTE_TRACE_LAYERS.length - 1 && (
              <div className="absolute left-[calc(50%+12px)] top-[9px] hidden h-px w-[calc(100%-24px)] bg-black/[0.08] md:block" />
            )}
            
            <div className="relative z-10 flex w-full flex-row items-center gap-3 md:flex-col md:gap-2 md:text-center">
              <div className="flex size-[18px] shrink-0 items-center justify-center rounded-full border border-black/[0.12] bg-white shadow-sm">
                <div className="size-1.5 rounded-full bg-ink/20" />
              </div>
              <div className="flex flex-col md:items-center">
                <p className="text-[12px] font-medium tracking-tight text-ink">{item.layer}</p>
                <p className="text-[11px] text-ink/40">{item.hint}</p>
              </div>
            </div>
            
            {/* Mobile Connector */}
            {index < NOTE_TRACE_LAYERS.length - 1 && (
              <div className="absolute left-[9px] top-[26px] h-[calc(100%-8px)] w-px bg-black/[0.08] md:hidden" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
