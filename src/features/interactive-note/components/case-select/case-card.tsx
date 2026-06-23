"use client";

import type { CaseCatalogEntry } from "@/src/features/interactive-note/content/cases/catalog";
import { CASE_ACCENTS } from "@/src/features/interactive-note/content/cases/case-accents";

type CaseCardProps = {
  entry: CaseCatalogEntry;
  onSelect: () => void;
};

export function CaseCard({ entry, onSelect }: CaseCardProps) {
  const accent = CASE_ACCENTS[entry.id];

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group fine-card flex h-full w-full min-h-[220px] flex-col rounded-2xl bg-gradient-to-br ${accent.surface} p-4 text-left transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/15 hover:shadow-[0_1px_0_rgb(255_255_255/0.8)_inset,0_20px_40px_rgb(15_23_42/0.08)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:min-h-[236px] md:p-5`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${accent.ring}`}
          aria-hidden
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={accent.icon} />
          </svg>
        </span>
        <span className="max-w-[58%] rounded-full border border-primary/10 bg-primary/10 px-2 py-0.5 text-right text-[10px] font-semibold leading-snug text-primary">
          {entry.theme}
        </span>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col space-y-2">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
          {entry.name}
        </h3>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-ink/75">
          {entry.tagline}
        </p>
        <p className="line-clamp-2 text-[12px] leading-relaxed text-ink/50">
          {entry.overview}
        </p>
      </div>

      <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary transition-colors group-hover:text-primary/80">
        この題材ではじめる
        <span
          className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          aria-hidden
        >
          →
        </span>
      </span>
    </button>
  );
}
