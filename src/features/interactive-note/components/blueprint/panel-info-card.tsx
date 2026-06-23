type PanelInfoCardProps = {
  title: string;
  body: string;
};

export function PanelInfoCard({ title, body }: PanelInfoCardProps) {
  return (
    <div className="rounded-2xl border border-black/6 bg-white/80 px-3.5 py-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
      <p className="text-[13px] font-semibold tracking-[-0.01em] text-ink">{title}</p>
      <p className="mt-1 text-[13px] leading-relaxed text-ink/60">{body}</p>
    </div>
  );
}
