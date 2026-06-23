import type { ReactNode } from "react";

type AppShellProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

export function AppShell({ sidebar, children }: AppShellProps) {
  return (
    <div className="flex min-h-screen">
      {sidebar}
      <main className="flex-1 bg-canvas">{children}</main>
    </div>
  );
}
