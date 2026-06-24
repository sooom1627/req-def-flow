import type { CaseCatalogEntry } from "@/src/features/interactive-note/content/cases/catalog";
import { CASE_ACCENTS } from "@/src/features/interactive-note/content/cases/case-accents";

type CaseListRowProps = {
  entry: CaseCatalogEntry;
};

export function CaseListRow({ entry }: CaseListRowProps) {
  const accent = CASE_ACCENTS[entry.id];

  return (
    <div className="group flex items-center gap-4 p-4 transition-colors hover:bg-black/[0.03] motion-reduce:transition-none">
      <span
        className="flex size-[42px] shrink-0 items-center justify-center rounded-lg border border-black/[0.08] bg-white shadow-sm"
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          className="size-[22px]"
          fill="none"
          stroke={accent.accentColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={accent.icon} />
        </svg>
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-ink">
            {entry.name}
          </h3>
          <span className="rounded-sm bg-black/[0.04] px-1.5 py-0.5 text-[9px] font-medium text-ink/50">
            {entry.theme}
          </span>
        </div>
        <p className="mt-1 text-[12.5px] text-ink/60">{entry.tagline}</p>
      </div>

      <span
        className="flex size-6 shrink-0 items-center justify-center rounded-full text-ink/20 transition-colors group-hover:bg-black/[0.04] group-hover:text-ink/60"
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </span>
    </div>
  );
}
