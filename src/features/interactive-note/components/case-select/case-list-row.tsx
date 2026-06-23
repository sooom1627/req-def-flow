import type { CaseCatalogEntry } from "@/src/features/interactive-note/content/cases/catalog";
import { CASE_ACCENTS } from "@/src/features/interactive-note/content/cases/case-accents";

type CaseListRowProps = {
  entry: CaseCatalogEntry;
};

export function CaseListRow({ entry }: CaseListRowProps) {
  const accent = CASE_ACCENTS[entry.id];

  return (
    <div
      className="group flex items-center gap-4 border-l-[3px] py-3 pl-4 pr-2 transition-colors hover:bg-black/3 motion-reduce:transition-none"
      style={{ borderLeftColor: accent.accentColor }}
    >
      <span
        className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-black/6 bg-white"
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke={accent.accentColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={accent.icon} />
        </svg>
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-ink/50">{entry.theme}</p>
        <h3 className="mt-0.5 text-[13px] font-semibold tracking-[-0.01em] text-ink">
          {entry.name}
        </h3>
        <p className="mt-0.5 line-clamp-1 text-[13px] text-ink/65">{entry.tagline}</p>
      </div>

      <svg
        viewBox="0 0 20 20"
        className="size-4 shrink-0 text-ink/30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M7.5 5l5 5-5 5" />
      </svg>
    </div>
  );
}
