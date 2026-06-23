"use client";

import { IntroBanner } from "@/src/features/interactive-note/components/intro-banner";
import { NextStepButton } from "@/src/features/interactive-note/components/next-step-button";
import { NoteScreenHeader } from "@/src/features/interactive-note/components/note-screen-header";
import { ProductPreamble } from "@/src/features/interactive-note/components/product-preamble";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";

function IntroSystemPreview() {
  const { content } = useNoteState();

  return (
    <aside className="fine-card relative overflow-hidden rounded-2xl p-4 md:p-5">
      <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-white to-transparent" />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
              Flow preview
            </p>
            <h2 className="mt-1 text-[15px] font-semibold tracking-[-0.01em] text-ink">
              企画から要件までを一本線にする
            </h2>
          </div>
          <span className="rounded-full border border-black/6 bg-white px-2 py-1 font-mono text-[10px] text-ink/40">
            1/5
          </span>
        </div>

        <div className="rounded-xl border border-black/6 bg-white p-3 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]">
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-3">
            {content.phases.map((phase, index) => {
              const isLast = index === content.phases.length - 1;

              return (
                <div key={phase.id} className="contents">
                  <div className="flex flex-col items-center">
                    <span
                      className="grid size-6 place-items-center rounded-full border border-white text-[10px] font-semibold text-white shadow-sm"
                      style={{ backgroundColor: phase.color }}
                    >
                      {index + 1}
                    </span>
                    {!isLast && <span className="mt-1 h-7 w-px bg-black/8" />}
                  </div>
                  <div className="min-w-0 pb-2">
                    <p className="truncate text-[12px] font-medium text-ink">
                      {phase.title.split(" — ")[0]}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-ink/40">
                      成果物: {"output" in phase ? phase.output : "—"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {["目標", "課題", "ルール"].map((label) => (
            <div key={label} className="rounded-lg border border-black/6 bg-white px-2 py-2">
              <p className="text-[10px] font-semibold text-ink/40">{label}</p>
              <div className="mt-2 h-1.5 rounded-full bg-black/6" />
              <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-black/4" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export function IntroScreen() {
  const { startLesson } = useNoteState();

  return (
    <div className="flex h-full flex-col overflow-hidden bg-canvas">
      <header className="shrink-0 border-b border-black/6 bg-white px-4 py-3 md:px-6">
        <NoteScreenHeader />
      </header>
      <div className="surface-grid min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto grid min-h-full max-w-[1040px] content-center gap-6 px-6 py-8 md:grid-cols-[minmax(0,1fr)_360px] md:px-8">
          <div className="space-y-5">
            <ProductPreamble />
            <IntroBanner />
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <NextStepButton label="はじめる" onClick={startLesson} />
            </div>
          </div>
          <IntroSystemPreview />
        </div>
      </div>
    </div>
  );
}
