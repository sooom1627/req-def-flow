type MockPreviewProps = {
  listDecision: string;
  progDecision: string;
};

export function MockPreview({ listDecision, progDecision }: MockPreviewProps) {
  return (
    <div className="mx-auto w-[200px] rounded-2xl border border-black/10 bg-white p-3 shadow-sm">
      <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-black/10" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-paper" />
        <div className="flex h-16 items-center justify-center rounded bg-paper/80 text-[10px] text-ink/40">
          list: {listDecision}
        </div>
        <div className="flex h-8 items-center justify-center rounded bg-paper/80 text-[10px] text-ink/40">
          prog: {progDecision}
        </div>
      </div>
    </div>
  );
}
