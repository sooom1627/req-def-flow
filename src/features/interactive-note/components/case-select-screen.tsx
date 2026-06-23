"use client";

import { NOTE_META } from "@/src/features/interactive-note/content/note-meta";
import { CASE_CATALOG } from "@/src/features/interactive-note/content/cases/catalog";
import { useCaseSelection } from "@/src/features/interactive-note/context/case-selection-context";

function MetaChips() {
  return (
    <div className="flex flex-wrap gap-2">
      {[NOTE_META.duration, NOTE_META.phases, NOTE_META.audience].map((chip) => (
        <span
          key={chip}
          className="rounded-full border border-black/6 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-ink/60 shadow-[0_1px_0_rgb(255_255_255/0.75)_inset]"
        >
          {chip}
        </span>
      ))}
    </div>
  );
}

export function CaseSelectScreen() {
  const { selectCase } = useCaseSelection();

  return (
    <div className="surface-grid h-full overflow-y-auto">
      <div className="mx-auto max-w-[640px] space-y-6 px-6 py-8">
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
            {NOTE_META.productName}
          </p>
          <div className="space-y-1">
            <h1 className="text-[21px] font-semibold tracking-[-0.02em] text-ink">
              {NOTE_META.title}
            </h1>
            <p className="text-[13px] leading-relaxed text-ink/70">{NOTE_META.subtitle}</p>
          </div>
          <MetaChips />
          <p className="text-[12px] leading-relaxed text-ink/50">{NOTE_META.sampleNote}</p>
        </div>

        <div className="space-y-3">
          <p className="text-[11px] font-semibold text-ink/50">題材を選ぶ</p>
          <ul className="fine-card divide-y divide-black/6 overflow-hidden rounded-2xl">
            {CASE_CATALOG.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => selectCase(entry.id)}
                  className="group flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-black/3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                        {entry.name}
                      </span>
                      <span className="rounded-full border border-primary/10 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        {entry.theme}
                      </span>
                    </div>
                    <span className="block text-[13px] leading-relaxed text-ink/70">
                      {entry.tagline}
                    </span>
                  </div>
                  <span
                    className="shrink-0 text-[13px] text-ink/30 transition-colors group-hover:text-primary"
                    aria-hidden
                  >
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
