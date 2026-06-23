"use client";

import type { ReactNode } from "react";

function Header({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

function Text({ children }: { children: ReactNode }) {
  return (
    <div className="w-full overflow-y-auto border-black/6 px-6 py-6 md:w-[45%] md:shrink-0 md:border-r md:px-8 md:py-8">
      {children}
    </div>
  );
}

type PanelProps = {
  children: ReactNode;
  footer?: ReactNode;
};

function Panel({ children, footer }: PanelProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-paper/30 max-md:min-h-[50vh]">
      <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8 md:py-8">{children}</div>
      {footer && (
        <div className="hidden shrink-0 border-t border-black/6 bg-panel/95 px-6 py-4 backdrop-blur-sm has-[button]:flex md:px-8">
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
    <div className="flex h-full flex-col overflow-hidden">
      <header className="shrink-0 border-b border-black/6 bg-panel px-4 py-3 md:px-6">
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
