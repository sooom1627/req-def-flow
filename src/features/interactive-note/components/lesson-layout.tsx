"use client";

import type { ReactNode } from "react";

function Header({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

function Text({ children }: { children: ReactNode }) {
  return (
    <div className="w-full overflow-y-auto border-black/[0.08] bg-[#fafbfc] px-6 py-6 md:w-[42%] md:shrink-0 md:border-r md:px-8 md:py-8">
      <div className="mx-auto max-w-[520px]">{children}</div>
    </div>
  );
}

type PanelProps = {
  children: ReactNode;
  footer?: ReactNode;
};

function Panel({ children, footer }: PanelProps) {
  return (
    <div className="surface-grid flex min-h-0 flex-1 flex-col max-md:min-h-[50vh] bg-white">
      <div className="flex-1 overflow-y-auto px-5 py-5 md:px-8 md:py-8">
        <div className="mx-auto max-w-[860px]">{children}</div>
      </div>
      {footer && (
        <div className="flex w-full shrink-0 items-center justify-end border-t border-black/[0.08] bg-[#fafbfc] px-6 py-4 md:px-8">
          {footer}
        </div>
      )}
    </div>
  );
}

type LessonLayoutProps = {
  header: ReactNode;
  children: ReactNode;
};

function LessonLayoutRoot({ header, children }: LessonLayoutProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-white">
      <header className="shrink-0 border-b border-black/[0.08] bg-[#fafbfc] px-4 py-3 md:px-6">
        {header}
      </header>
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">{children}</div>
    </div>
  );
}

export const LessonLayout = Object.assign(LessonLayoutRoot, {
  Header,
  Text,
  Panel,
});
