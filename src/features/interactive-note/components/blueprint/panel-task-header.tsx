type PanelTaskHeaderProps = {
  title: string;
  body: string;
  progress?: string;
};

export function PanelTaskHeader({ title, body, progress }: PanelTaskHeaderProps) {
  return (
    <div className="rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13.5px] font-semibold tracking-[-0.01em] text-ink">{title}</p>
        {progress && (
          <span className="shrink-0 rounded-sm bg-black/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink/50">
            {progress}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/60">{body}</p>
    </div>
  );
}
