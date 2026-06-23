import { NOTE_REFERENCE_LINKS } from "@/src/features/interactive-note/content/note-meta";

export function ReferenceLinksSection() {
  return (
    <section className="space-y-4">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded bg-black/[0.04] text-[10px] text-ink/40" aria-hidden>
            <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
          </span>
          <h2 className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
            もっと深く知る
          </h2>
        </div>
        <p className="pl-7 text-[12.5px] text-ink/60">参考リンク集</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <ul className="divide-y divide-black/[0.06]">
          {NOTE_REFERENCE_LINKS.map((link) => (
            <li key={`${link.phase}-${link.label}`}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 p-4 transition-colors hover:bg-black/[0.03] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 motion-reduce:transition-none"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-sm bg-black/[0.04] px-1.5 py-0.5 text-[9px] font-medium text-ink/50">
                      {link.phase}
                    </span>
                    <p className="text-[13px] font-medium tracking-tight text-ink group-hover:underline">
                      {link.label}
                    </p>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink/60">
                    {link.description}
                  </p>
                </div>
                <span
                  className="mt-0.5 flex size-6 shrink-0 items-center justify-center text-ink/30 transition-colors group-hover:text-ink/60"
                  aria-hidden
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14 21 3" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
