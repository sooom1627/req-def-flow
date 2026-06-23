"use client";

import { CaseCard } from "@/src/features/interactive-note/components/case-select/case-card";
import { LearningFlowStrip } from "@/src/features/interactive-note/components/case-select/learning-flow-strip";
import { TraceSpinePreview } from "@/src/features/interactive-note/components/case-select/trace-spine-preview";
import { CASE_CATALOG } from "@/src/features/interactive-note/content/cases/catalog";
import { NOTE_META } from "@/src/features/interactive-note/content/note-meta";
import { useCaseSelection } from "@/src/features/interactive-note/context/case-selection-context";

function TopNav() {
  return (
    <header className="shrink-0 border-b border-black/6 backdrop-frosted">
      <div className="mx-auto flex max-w-[960px] items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className="flex size-7 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-[11px] font-bold text-primary"
            aria-hidden
          >
            IN
          </span>
          <span className="text-[13px] font-semibold tracking-[-0.01em] text-ink">
            {NOTE_META.productName}
          </span>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          {[NOTE_META.duration, NOTE_META.phases, NOTE_META.audience].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-black/6 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink/60"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center md:gap-10">
      <div className="space-y-5">
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">
            上流の歩き方
          </p>
          <div className="space-y-2">
            <h1 className="text-[21px] font-semibold tracking-[-0.02em] text-ink md:text-[24px]">
              {NOTE_META.title}
            </h1>
            <p className="max-w-[36rem] text-[13px] leading-relaxed text-ink/70 md:text-[14px]">
              {NOTE_META.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:hidden">
            {[NOTE_META.duration, NOTE_META.phases, NOTE_META.audience].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-black/6 bg-white px-2.5 py-1 text-[11px] font-medium text-ink/60"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <ul className="space-y-2.5">
          {NOTE_META.valueProps.map((prop) => (
            <li key={prop} className="flex gap-2.5 text-[13px] leading-relaxed text-ink/75">
              <span
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                aria-hidden
              />
              {prop}
            </li>
          ))}
        </ul>

        <p className="rounded-xl border border-black/6 bg-white/70 px-3.5 py-2.5 text-[12px] leading-relaxed text-ink/55">
          {NOTE_META.sampleNote}
        </p>
      </div>

      <TraceSpinePreview />
    </section>
  );
}

export function CaseSelectScreen() {
  const { selectCase } = useCaseSelection();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-canvas">
      <TopNav />

      <div className="surface-grid min-h-0 flex-1 overflow-y-auto">
        <main className="mx-auto w-full max-w-[960px] px-6 py-8 md:py-10">
          <div className="space-y-10 md:space-y-12">
            <HeroSection />
            <LearningFlowStrip />

            <section className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                  体験する題材を選ぶ
                </h2>
                <p className="text-[13px] text-ink/60">
                  4つのサンプルサービスから、上流工程の流れを体験できます。
                </p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 sm:items-stretch">
                {CASE_CATALOG.map((entry) => (
                  <li key={entry.id} className="flex">
                    <CaseCard entry={entry} onSelect={() => selectCase(entry.id)} />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>

        <footer className="border-t border-black/6 bg-white/50 px-6 py-4">
          <p className="mx-auto max-w-[960px] text-center text-[11px] text-ink/45">
            インタラクティブノート — 企画からシステム要件まで、操作しながら学ぶ
          </p>
        </footer>
      </div>
    </div>
  );
}
