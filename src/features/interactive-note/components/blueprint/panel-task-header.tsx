type PanelTaskHeaderProps = {
  title: string;
  body: string;
  progress?: string;
};

export function PanelTaskHeader({ title, body, progress }: PanelTaskHeaderProps) {
  return (
    <div className="rounded-xl border border-black/[0.08] bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-semibold tracking-[-0.01em] text-ink">{title}</p>
        {progress && (
          <span className="shrink-0 rounded-full border border-primary/10 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
            {progress}
          </span>
        )}
      </div>
      <p className="mt-1 text-[13px] leading-relaxed text-ink/60">{body}</p>
    </div>
  );
}
