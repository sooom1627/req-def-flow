type PanelTaskHeaderProps = {
  title: string;
  body: string;
  progress?: string;
};

export function PanelTaskHeader({ title, body, progress }: PanelTaskHeaderProps) {
  return (
    <div className="space-y-1">
      <p className="text-[13px] font-medium text-ink">
        {title}
        {progress && (
          <span className="ml-1.5 font-semibold text-primary">{progress}</span>
        )}
      </p>
      <p className="text-[13px] text-ink/60">{body}</p>
    </div>
  );
}
