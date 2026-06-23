import type { ReactNode } from "react";

import { MobileUnsupportedScreen } from "@/src/shared/components/layout/mobile-unsupported-screen";

type DesktopOnlyGateProps = {
  children: ReactNode;
};

export function DesktopOnlyGate({ children }: DesktopOnlyGateProps) {
  return (
    <>
      <div className="h-full md:hidden">
        <MobileUnsupportedScreen />
      </div>
      <div className="contents max-md:hidden">{children}</div>
    </>
  );
}
