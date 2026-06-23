import type { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
};

export function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="mx-auto max-w-[720px] px-6 pt-8 pb-5">{children}</div>
  );
}
