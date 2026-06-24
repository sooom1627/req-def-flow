type PanelInfoCardProps = {
  title: string;
  body: string;
};

export function PanelInfoCard({ title, body }: PanelInfoCardProps) {
  return (
    <div className="rounded-lg border border-black/[0.08] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <p className="text-[13.5px] font-semibold tracking-[-0.01em] text-ink">{title}</p>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/60">{body}</p>
    </div>
  );
}
