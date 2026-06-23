"use client";

import { createContext, useContext, type ReactNode } from "react";

const SplitLayoutContext = createContext(false);

function Text({ children }: { children: ReactNode }) {
  const isSplit = useContext(SplitLayoutContext);
  if (!isSplit) return <>{children}</>;
  return (
    <div className="w-1/2 shrink-0 overflow-y-auto border-r border-black/6 px-6 pt-6 pb-8 md:px-8">
      {children}
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  const isSplit = useContext(SplitLayoutContext);
  if (!isSplit) return <>{children}</>;
  return (
    <div className="flex flex-1 items-start overflow-y-auto bg-paper/30 px-6 pt-6 pb-8 md:px-8">
      <div className="sticky top-0 w-full">{children}</div>
    </div>
  );
}

type SplitLayoutProps = {
  children: ReactNode;
};

function SplitLayoutRoot({ children }: SplitLayoutProps) {
  return (
    <SplitLayoutContext.Provider value={true}>
      <div className="flex h-full max-md:flex-col">{children}</div>
    </SplitLayoutContext.Provider>
  );
}

export const SplitLayout = Object.assign(SplitLayoutRoot, { Text, Panel });
