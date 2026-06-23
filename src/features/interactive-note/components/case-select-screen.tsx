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
    <header className="shrink-0 border-b border-black/6 bg-white">
      <div className="mx-auto flex max-w-[720px] items-center px-6 py-3">
        <span className="text-[13px] font-semibold tracking-[-0.01em] text-ink">
          {NOTE_META.productName}
        </span>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <p className="text-[11px] text-ink/50">上流の歩き方</p>
        <div className="space-y-2">
          <h1 className="text-[21px] font-semibold tracking-[-0.02em] text-ink">
            {NOTE_META.title}
          </h1>
          <p className="text-[13px] leading-relaxed text-ink/70 md:text-[14px]">
            {NOTE_META.subtitle}
          </p>
        </div>
        <p className="border-l-2 border-black/10 pl-3 text-[12px] leading-relaxed text-ink/55">
          {NOTE_META.sampleNote}
        </p>
      </div>

      <LearningFlowStrip />
      <TraceSpinePreview />
    </section>
  );
}

export function CaseSelectScreen() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-canvas">
      <TopNav />

      <div className="min-h-0 flex-1 overflow-y-auto">
        <main className="mx-auto w-full max-w-[720px] px-6 py-8 md:py-10">
          <div className="space-y-10">
            <HeroSection />

            <section className="space-y-3">
              <div className="space-y-1">
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                  体験する題材を選ぶ
                </h2>
                <p className="text-[13px] text-ink/60">
                  4つのサンプルサービスから、上流工程の流れを体験できます。
                </p>
              </div>
              <ul className="divide-y divide-black/6 border-y border-black/6">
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
            </section>

            <ReferenceLinksSection />
          </div>
        </main>

        <footer className="border-t border-black/6 bg-white px-6 py-4">
          <p className="mx-auto max-w-[720px] text-center text-[11px] text-ink/45">
            {NOTE_META.productName} — 企画からシステム要件まで、操作しながら学ぶ
          </p>
        </footer>
      </div>
    </div>
  );
}
