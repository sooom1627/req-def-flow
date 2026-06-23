"use client";

import Link from "next/link";
import { CaseListRow } from "@/src/features/interactive-note/components/case-select/case-list-row";
import { LearningFlowStrip } from "@/src/features/interactive-note/components/case-select/learning-flow-strip";
import { ReferenceLinksSection } from "@/src/features/interactive-note/components/case-select/reference-links-section";
import { TraceSpinePreview } from "@/src/features/interactive-note/components/case-select/trace-spine-preview";
import { CASE_CATALOG } from "@/src/features/interactive-note/content/cases/catalog";
import { NOTE_META } from "@/src/features/interactive-note/content/note-meta";
import { noteIntroPath } from "@/src/features/interactive-note/lib/note-routes";

function TopNav() {
  return (
    <header className="shrink-0 border-b border-black/[0.06] bg-white">
      <div className="mx-auto flex max-w-[720px] items-center px-6 py-3.5">
        <span className="text-[13px] font-medium tracking-tight text-ink">
          {NOTE_META.productName}
        </span>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="space-y-8">
      <div className="space-y-4">
        <p className="text-[11px] font-medium text-ink/40">上流の歩き方</p>
        <div className="space-y-2.5">
          <h1 className="text-[22px] font-semibold tracking-tight text-ink md:text-[24px]">
            {NOTE_META.title}
          </h1>
          <p className="text-[13.5px] leading-relaxed text-ink/70 md:text-[14.5px]">
            {NOTE_META.subtitle}
          </p>
        </div>
        <div className="rounded-md bg-black/[0.03] px-3 py-2.5 text-[12px] leading-relaxed text-ink/60">
          {NOTE_META.sampleNote}
        </div>
      </div>

      <div className="space-y-6">
        <TraceSpinePreview />
        <LearningFlowStrip />
      </div>
    </section>
  );
}

export function CaseSelectScreen() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#fafbfc]">
      <TopNav />

      <div className="min-h-0 flex-1 overflow-y-auto">
        <main className="mx-auto w-full max-w-[720px] px-6 py-10 md:py-12">
          <div className="space-y-12">
            <HeroSection />

            <section className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded bg-black/[0.04] text-[10px] text-ink/40" aria-hidden>
                    <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><path d="M3 9h18M9 21V9" /></svg>
                  </span>
                  <h2 className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
                    体験する題材を選ぶ
                  </h2>
                </div>
                <p className="pl-7 text-[12.5px] text-ink/60">
                  4つのサンプルサービスから、上流工程の流れを体験できます。
                </p>
              </div>
              <div className="overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <ul className="divide-y divide-black/[0.06]">
                  {CASE_CATALOG.map((entry) => (
                    <li key={entry.id}>
                      <Link
                        href={noteIntroPath(entry.id)}
                        className="block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40"
                      >
                        <CaseListRow entry={entry} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <ReferenceLinksSection />
          </div>
        </main>

        <footer className="border-t border-black/[0.06] bg-white px-6 py-5">
          <p className="mx-auto max-w-[720px] text-center text-[11px] text-ink/40">
            {NOTE_META.productName} — 企画からシステム要件まで、操作しながら学ぶ
          </p>
        </footer>
      </div>
    </div>
  );
}
