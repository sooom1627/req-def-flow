type MockPreviewProps = {
  slots: { label: string; decision: string }[];
};

export function MockPreview({ slots }: MockPreviewProps) {
  return (
    <div className="mx-auto w-[224px] rounded-[22px] border border-black/10 bg-white p-2 shadow-[0_1px_0_rgb(255_255_255/0.9)_inset,0_18px_44px_rgb(15_23_42/0.12)]">
      <div className="rounded-[18px] border border-black/[0.08] bg-surface-muted p-2">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex gap-1">
            <span className="size-1.5 rounded-full bg-black/10" />
            <span className="size-1.5 rounded-full bg-black/8" />
            <span className="size-1.5 rounded-full bg-black/8" />
          </div>
          <div className="h-1.5 w-10 rounded-full bg-black/8" />
        </div>

        <div className="rounded-xl border border-black/[0.08] bg-white p-2">
          <div className="flex items-center justify-between border-b border-black/[0.08] pb-2">
            <div>
              <div className="h-2 w-16 rounded-full bg-ink/10" />
              <div className="mt-1.5 h-1.5 w-10 rounded-full bg-black/6" />
            </div>
            <div className="h-5 w-12 rounded-full bg-ink" />
          </div>
          <div className="mt-2 grid grid-cols-[52px_1fr] gap-2">
            <div className="space-y-1.5 border-r border-black/[0.08] pr-2">
              {[0, 1, 2].map((item) => (
                <div key={item} className="h-1.5 rounded-full bg-black/6" />
              ))}
            </div>
            <div className="space-y-1.5">
              {slots.slice(0, 3).map((slot, index) => (
                <div
                  key={slot.label}
                  className={`rounded-lg border border-black/[0.08] bg-surface-muted px-2 py-1.5 ${
                    index === 0 ? "min-h-10" : "min-h-7"
                  }`}
                >
                  <p className="truncate text-[9px] font-semibold text-ink/50">
                    {slot.label}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[9px] leading-snug text-ink/70">
                    {slot.decision}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
