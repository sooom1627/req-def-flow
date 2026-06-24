import { NOTE_META } from "@/src/features/interactive-note/content/note-meta";

export function MobileUnsupportedScreen() {
  return (
    <div className="surface-grid flex h-full flex-col overflow-y-auto">
      <div className="mx-auto flex min-h-full max-w-[420px] flex-col items-center justify-center px-6 py-10 text-center">
        <div className="fine-card flex size-16 items-center justify-center rounded-2xl">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-8 text-primary"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          >
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8" />
            <path d="M12 17v4" />
          </svg>
        </div>

        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/40">
          {NOTE_META.productName}
        </p>
        <h1 className="mt-2 text-[21px] font-semibold tracking-[-0.02em] text-ink">
          PCでご覧ください
        </h1>
        <p className="mt-3 text-[13px] leading-relaxed text-ink/60">
          このノートは操作しながら学ぶ体験のため、パソコン（768px以上の画面幅）での利用をおすすめしています。
        </p>

        <div className="mt-6 w-full rounded-2xl border border-black/6 bg-white px-4 py-4 text-left shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
          <p className="text-[11px] font-semibold text-ink/40">ご利用方法</p>
          <ol className="mt-2 space-y-2 text-[13px] leading-relaxed text-ink/70">
            <li>1. パソコンのブラウザで同じURLを開いてください</li>
            <li>2. 画面幅が狭い場合は、ブラウザウィンドウを広げてください</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
