type PanelInfoCardProps = {
  title: string;
  body: string;
};

export function PanelInfoCard({ title, body }: PanelInfoCardProps) {
  return (
    <div className="rounded-lg border border-black/6 bg-white px-3 py-2.5">
      <p className="text-[13px] font-medium text-ink">{title}</p>
      <p className="mt-1 text-[13px] text-ink/60">{body}</p>
    </div>
  );
}
