"use client";

import { createContext, useContext, type ReactNode } from "react";

type WireframeSize = "sm" | "lg";

const WireframeSizeContext = createContext<WireframeSize>("sm");

export function WireframeSizeProvider({
  size,
  children,
}: {
  size: WireframeSize;
  children: ReactNode;
}) {
  return (
    <WireframeSizeContext.Provider value={size}>{children}</WireframeSizeContext.Provider>
  );
}

function useWireframeSize() {
  return useContext(WireframeSizeContext);
}

type WireframeFrameProps = {
  children: ReactNode;
  className?: string;
};

export function WireframeFrame({ children, className = "" }: WireframeFrameProps) {
  const isLg = useWireframeSize() === "lg";

  return (
    <div
      className={`w-full overflow-hidden border border-black/10 bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)] ${
        isLg ? "rounded-xl p-4" : "rounded-lg p-2.5"
      } ${className}`}
    >
      <div className={`flex gap-1 ${isLg ? "mb-2" : "mb-1.5"}`}>
        <span
          className={`rounded-full bg-black/12 ${isLg ? "size-2" : "size-1.5"}`}
        />
        <span
          className={`rounded-full bg-black/10 ${isLg ? "size-2" : "size-1.5"}`}
        />
      </div>
      {children}
    </div>
  );
}

function Line({ w = "w-full", h }: { w?: string; h?: string }) {
  const isLg = useWireframeSize() === "lg";
  const lineHeight = h ?? (isLg ? "h-1.5" : "h-1");

  return <div className={`${lineHeight} ${w} rounded-full bg-black/14`} />;
}

function Block({ className = "" }: { className?: string }) {
  const isLg = useWireframeSize() === "lg";

  return (
    <div className={`rounded ${isLg ? "bg-black/14" : "bg-black/12"} ${className}`} />
  );
}

export function RowsWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-1.5 rounded-md border border-black/[0.08] px-1.5 py-1">
            <Block className="size-3 shrink-0 rounded-sm" />
            <div className="min-w-0 flex-1 space-y-1">
              <Line w="w-3/4" />
              <Line w="w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function Tiles2ColWireframe() {
  return (
    <WireframeFrame>
      <div className="grid grid-cols-2 gap-1">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] p-0.5">
            <Block className="mb-0.5 aspect-[4/3] w-full" />
            <Line w="w-3/4" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function Grid3ColWireframe() {
  return (
    <WireframeFrame>
      <div className="grid grid-cols-3 gap-0.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] p-0.5">
            <Block className="mb-0.5 aspect-square w-full" />
            <Line w="w-full" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function BarWireframe() {
  const isLg = useWireframeSize() === "lg";
  const barHeight = isLg ? "h-2.5" : "h-2";

  return (
    <WireframeFrame>
      <div className={isLg ? "space-y-2" : "space-y-1.5"}>
        <Line w="w-1/3" />
        <div
          className={`relative w-full overflow-hidden rounded-full bg-black/8 ${barHeight}`}
        >
          <div className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-primary/55" />
        </div>
        <Line w="w-1/4" />
      </div>
    </WireframeFrame>
  );
}

export function PercentWireframe() {
  const isLg = useWireframeSize() === "lg";

  return (
    <WireframeFrame>
      <Line w="w-1/3" />
      <p
        className={`mt-1.5 text-center font-semibold leading-none text-ink/75 ${
          isLg ? "text-[22px]" : "text-[18px]"
        }`}
      >
        62%
      </p>
      <Line w="w-1/2" />
    </WireframeFrame>
  );
}

export function ChapterListWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[
          { done: true, active: false },
          { done: true, active: false },
          { done: false, active: true },
          { done: false, active: false },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-1.5 py-0.5">
            <span
              className={`size-2.5 shrink-0 rounded-full border ${
                item.done
                  ? "border-primary/50 bg-primary/40"
                  : item.active
                    ? "border-primary/70 bg-white ring-1 ring-primary/30"
                    : "border-black/12 bg-white"
              }`}
            />
            <Line w={item.active ? "w-3/4" : "w-1/2"} />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function PersonalWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-1 rounded border border-black/[0.08] px-1 py-0.5">
            <Block className="size-2 shrink-0 rounded-full" />
            <Line w="w-2/3" />
            <span className="ml-auto size-1 rounded-full bg-primary/30" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function RankingWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[1, 2, 3].map((rank) => (
          <div key={rank} className="flex items-center gap-1 rounded border border-black/[0.08] px-1 py-0.5">
            <span className="text-[8px] font-semibold text-primary/60">{rank}</span>
            <Line w="w-2/3" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function SectionsWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {["A", "B"].map((section) => (
          <div key={section}>
            <Line w="w-1/3" />
            <div className="mt-0.5 space-y-0.5 pl-1">
              <Line w="w-3/4" />
              <Line w="w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function LabelWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[0, 1].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] p-1">
            <span className="inline-block rounded-full bg-primary/15 px-1 py-px text-[7px] font-semibold text-primary/70">
              あなたへ
            </span>
            <Line w="w-3/4" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function OneLinerWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[0, 1].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] p-1">
            <Line w="w-3/4" />
            <p className="mt-0.5 text-[6px] leading-tight text-ink/45">○○を読んだ人に</p>
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function DetailLinkWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[0, 1].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] p-1">
            <Line w="w-3/4" />
            <p className="mt-0.5 text-[6px] text-primary/60 underline underline-offset-1">
              なぜ出たか
            </p>
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function TilesWireframe() {
  return (
    <WireframeFrame>
      <div className="grid grid-cols-2 gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`rounded border border-black/[0.08] p-1 text-center ${
              i === 2 ? "col-span-2" : ""
            }`}
          >
            <Line w="mx-auto w-2/3" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function ExamplesWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[0, 1].map((i) => (
          <div key={i} className="rounded border border-dashed border-black/10 bg-black/2 p-1">
            <p className="text-[6px] text-ink/40">例:</p>
            <Line w="w-4/5" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function PresetWireframe() {
  const isLg = useWireframeSize() === "lg";

  return (
    <WireframeFrame>
      <Line w="w-1/2" />
      <div className="mt-1 rounded-md border border-black/[0.08] bg-black/2 px-1.5 py-1">
        <p className={`text-ink/50 ${isLg ? "text-[10px]" : "text-[6px]"}`}>
          最初の質問が入ります
        </p>
      </div>
      <div className="mt-1.5 flex justify-end">
        <Block className={`rounded-full bg-ink/20 ${isLg ? "h-3 w-8" : "h-2 w-6"}`} />
      </div>
    </WireframeFrame>
  );
}

export function OperatorWireframe() {
  return (
    <WireframeFrame>
      <div className="flex items-center gap-1 rounded border border-black/[0.08] p-1">
        <Block className="size-3 shrink-0 rounded-full" />
        <div className="space-y-0.5">
          <Line w="w-12" />
          <Line w="w-8" />
        </div>
      </div>
      <Line w="w-3/4" />
    </WireframeFrame>
  );
}

export function FaqWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-0.5">
        <div className="rounded border border-black/[0.08] bg-primary/5 p-1">
          <Line w="w-3/4" />
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] p-1">
            <Line w="w-2/3" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function RenameWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] px-1 py-0.5">
            <Line w="w-2/3" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function IconWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-1 rounded border border-black/[0.08] px-1 py-0.5">
            <Block className="size-2 shrink-0 rounded-sm" />
            <Line w="w-1/2" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function ExampleWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-1">
        {[0, 1].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] px-1 py-0.5">
            <Line w="w-1/2" />
            <p className="mt-0.5 text-[6px] text-ink/40">例: スニーカー</p>
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function BreadcrumbWireframe() {
  return (
    <WireframeFrame>
      <div className="flex flex-wrap items-center gap-0.5">
        <Line w="w-6" />
        <span className="text-[6px] text-ink/30">›</span>
        <Line w="w-8" />
        <span className="text-[6px] text-ink/30">›</span>
        <Line w="w-6" />
      </div>
      <div className="mt-1 space-y-0.5">
        <Line w="w-3/4" />
        <Line w="w-2/3" />
      </div>
    </WireframeFrame>
  );
}

export function SingleLevelWireframe() {
  return (
    <WireframeFrame>
      <Line w="w-1/3" />
      <div className="mt-1 space-y-0.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between rounded border border-black/[0.08] px-1 py-0.5">
            <Line w="w-1/2" />
            <span className="text-[6px] text-ink/30">›</span>
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}

export function PopularFirstWireframe() {
  return (
    <WireframeFrame>
      <div className="space-y-0.5">
        <div className="flex items-center gap-1 rounded border border-primary/20 bg-primary/5 px-1 py-0.5">
          <span className="rounded bg-primary/20 px-0.5 text-[6px] font-semibold text-primary/70">
            人気
          </span>
          <Line w="w-1/2" />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded border border-black/[0.08] px-1 py-0.5">
            <Line w="w-2/3" />
          </div>
        ))}
      </div>
    </WireframeFrame>
  );
}
