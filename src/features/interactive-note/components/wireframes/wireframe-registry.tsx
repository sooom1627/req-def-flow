import type { ComponentType } from "react";
import {
  BarWireframe,
  BreadcrumbWireframe,
  ChapterListWireframe,
  DetailLinkWireframe,
  ExampleWireframe,
  ExamplesWireframe,
  FaqWireframe,
  Grid3ColWireframe,
  IconWireframe,
  LabelWireframe,
  OneLinerWireframe,
  OperatorWireframe,
  PercentWireframe,
  PersonalWireframe,
  PopularFirstWireframe,
  PresetWireframe,
  RankingWireframe,
  RenameWireframe,
  RowsWireframe,
  SectionsWireframe,
  SingleLevelWireframe,
  Tiles2ColWireframe,
  TilesWireframe,
  WireframeSizeProvider,
} from "@/src/features/interactive-note/components/wireframes/wireframe-variants";

const WIREFRAME_REGISTRY: Record<string, ComponentType> = {
  rows: RowsWireframe,
  "tiles-2col": Tiles2ColWireframe,
  "grid-3col": Grid3ColWireframe,
  bar: BarWireframe,
  percent: PercentWireframe,
  "chapter-list": ChapterListWireframe,
  personal: PersonalWireframe,
  ranking: RankingWireframe,
  sections: SectionsWireframe,
  label: LabelWireframe,
  "one-liner": OneLinerWireframe,
  "detail-link": DetailLinkWireframe,
  tiles: TilesWireframe,
  examples: ExamplesWireframe,
  preset: PresetWireframe,
  operator: OperatorWireframe,
  faq: FaqWireframe,
  rename: RenameWireframe,
  icon: IconWireframe,
  example: ExampleWireframe,
  breadcrumb: BreadcrumbWireframe,
  "single-level": SingleLevelWireframe,
  "popular-first": PopularFirstWireframe,
};

type WireframeVariantProps = {
  wireframeKey?: string;
  className?: string;
  size?: "sm" | "lg";
};

export function WireframeVariant({
  wireframeKey,
  className = "",
  size = "sm",
}: WireframeVariantProps) {
  if (!wireframeKey) {
    return null;
  }

  const Component = WIREFRAME_REGISTRY[wireframeKey];
  if (!Component) {
    return null;
  }

  return (
    <WireframeSizeProvider size={size}>
      <div className={`h-full w-full ${className}`} aria-hidden="true">
        <Component />
      </div>
    </WireframeSizeProvider>
  );
}

export function hasWireframeVariant(wireframeKey?: string): boolean {
  return Boolean(wireframeKey && WIREFRAME_REGISTRY[wireframeKey]);
}
