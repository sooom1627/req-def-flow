type MockPreviewProps = {
  slots: { label: string; decision: string }[];
};

export function MockPreview({ slots }: MockPreviewProps) {
  return (
    <div className="mx-auto w-[200px] rounded-2xl border border-black/10 bg-white p-3 shadow-sm">
      <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-black/10" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-paper" />
        {slots.map((slot, index) => (
          <div
            key={slot.label}
            className={`flex items-center justify-center rounded bg-paper/80 text-[10px] text-ink/40 ${
              index === 0 ? "h-16" : "h-8"
            }`}
          >
            {slot.label}: {slot.decision}
          </div>
        ))}
      </div>
    </div>
  );
}
