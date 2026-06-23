import { NOTE_REFERENCE_LINKS } from "@/src/features/interactive-note/content/note-meta";

export function ReferenceLinksSection() {
  return (
    <section className="space-y-3">
      <div className="space-y-1">
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
          もっと深く知る
        </h2>
        <p className="text-[13px] text-ink/60">参考リンク集</p>
      </div>
      <ul className="divide-y divide-black/6 border-y border-black/6">
        {NOTE_REFERENCE_LINKS.map((link) => (
          <li key={`${link.phase}-${link.label}`}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 py-3 transition-colors hover:bg-black/3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 motion-reduce:transition-none"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[11px] text-ink/50">{link.phase}</p>
                <p className="mt-0.5 text-[13px] font-semibold tracking-[-0.01em] text-ink group-hover:underline">
                  {link.label}
                </p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-ink/65">
                  {link.description}
                </p>
              </div>
              <span
                className="mt-0.5 flex size-7 shrink-0 items-center justify-center text-ink/40"
                aria-hidden
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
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
    </section>
  );
}
