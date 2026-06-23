type PanelInfoCardProps = {
  title: string;
  body: string;
};

export function PanelInfoCard({ title, body }: PanelInfoCardProps) {
  return (
    <div className="rounded-xl border border-black/[0.08] bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <p className="text-[13px] font-semibold tracking-[-0.01em] text-ink">{title}</p>
      <p className="mt-1 text-[13px] leading-relaxed text-ink/60">{body}</p>
    </div>
  );
}
