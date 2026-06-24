type WireframePlaceholderProps = {
  note?: string;
  compact?: boolean;
};

export function WireframePlaceholder({ note, compact }: WireframePlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-black/10 bg-paper/60 ${
        compact ? "aspect-[4/3] min-h-[72px] p-2" : "min-h-[120px] px-4 py-6"
      }`}
    >
      <div className="flex h-8 w-12 items-center justify-center rounded-md border border-black/[0.08] bg-white">
        <div className="space-y-0.5">
          <div className="mx-auto h-0.5 w-4 rounded-full bg-black/10" />
          <div className="h-0.5 w-6 rounded-full bg-black/6" />
          <div className="h-0.5 w-5 rounded-full bg-black/6" />
        </div>
      </div>
      <p className="mt-1.5 text-[10px] font-semibold text-ink/40">参考画面</p>
      {note && (
        <p className="mt-0.5 max-w-[180px] text-center text-[9px] leading-relaxed text-ink/35">
          {note}
        </p>
      )}
    </div>
  );
}
