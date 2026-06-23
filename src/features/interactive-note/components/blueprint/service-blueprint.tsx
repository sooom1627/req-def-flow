"use client";

import type {
  AsIsBlueprint,
  BlueprintBase,
  BlueprintColumn,
  Flag,
  Stumble,
} from "@/src/features/interactive-note/schema/content-schema";
import { FlagMarker } from "@/src/features/interactive-note/components/blueprint/flag-marker";
import { StumbleMarker } from "@/src/features/interactive-note/components/blueprint/stumble-marker";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { useReducedMotion } from "@/src/features/interactive-note/hooks/use-reduced-motion";

type ServiceBlueprintProps = {
  blueprint: BlueprintBase | AsIsBlueprint;
  zoomLevel: 1 | 2 | 3;
  mode?: "as_is" | "to_be";
  writtenColumnIds?: string[];
  activeColumnId?: string | null;
  flagsByColumnId?: Record<string, Flag>;
};

function getColumnIdsForZoom(
  blueprint: BlueprintBase,
  zoomLevel: 1 | 2 | 3,
): string[] {
  if (zoomLevel === 1) return blueprint.coarseColumnIds;
  return blueprint.detailColumnIds;
}

function getColumnsForZoom(
  blueprint: BlueprintBase,
  zoomLevel: 1 | 2 | 3,
): BlueprintColumn[] {
  const ids = getColumnIdsForZoom(blueprint, zoomLevel);
  const columnMap = new Map(blueprint.columns.map((c) => [c.id, c]));
  return ids
    .map((id) => columnMap.get(id))
    .filter((c): c is BlueprintColumn => c !== undefined);
}

function getStumbles(blueprint: BlueprintBase | AsIsBlueprint): Stumble[] {
  if ("stumbles" in blueprint) return blueprint.stumbles;
  return [];
}

function getVisibleStumbles(
  stumbles: Stumble[],
  zoomLevel: 1 | 2 | 3,
): Stumble[] {
  if (zoomLevel === 1) return [];

  return stumbles.filter((stumble) => {
    if (zoomLevel === 2) return stumble.layer === "action";
    return true;
  });
}

function getStumblesForColumn(
  stumbles: Stumble[],
  columnId: string,
): Stumble[] {
  return stumbles.filter((s) => s.columnId === columnId);
}

function FlowArrow() {
  return (
    <div
      className="flex shrink-0 items-center self-center text-[14px] text-ink/30"
      aria-hidden
    >
      →
    </div>
  );
}

type BlueprintColumnCellProps = {
  column: BlueprintColumn;
  index: number;
  columnStumbles: Stumble[];
  showBackstage: boolean;
  showStumbles: boolean;
  mode: "as_is" | "to_be";
  isWritten?: boolean;
  isActive?: boolean;
  flag?: Flag;
};

function BlueprintColumnCell({
  column,
  index,
  columnStumbles,
  showBackstage,
  showStumbles,
  mode,
  isWritten = false,
  isActive = false,
  flag,
}: BlueprintColumnCellProps) {
  const actionStumbles = columnStumbles.filter((s) => s.layer === "action");
  const backstageStumbles = columnStumbles.filter((s) => s.layer === "backstage");

  const actionCellClass =
    mode === "to_be" && isActive
      ? "rounded-lg border border-primary/30 bg-primary/5 px-2.5 py-2.5 text-center text-[12px] leading-snug text-ink ring-1 ring-primary/20"
      : mode === "to_be" && isWritten
        ? "rounded-lg border border-black/10 bg-white px-2.5 py-2.5 text-center text-[12px] leading-snug text-ink/50"
        : "rounded-lg border border-black/10 bg-white px-2.5 py-2.5 text-center text-[12px] leading-snug text-ink";

  return (
    <div className="flex w-[128px] shrink-0 flex-col items-stretch">
      <div className="mb-1.5 flex justify-center">
        <span
          className={`inline-flex size-5 items-center justify-center rounded-full text-[10px] font-semibold ${
            mode === "to_be" && isWritten
              ? "bg-primary/10 text-primary"
              : "bg-black/5 text-ink/50"
          }`}
        >
          {mode === "to_be" && isWritten ? "✓" : index + 1}
        </span>
      </div>

      <div className={actionCellClass}>{column.action}</div>

      {mode === "as_is" &&
        showStumbles &&
        actionStumbles.map((stumble) => (
          <StumbleMarker key={stumble.id} stumble={stumble} visible />
        ))}

      {mode === "to_be" && flag && <FlagMarker flag={flag} />}

      {showBackstage && (
        <div className="mt-3">
          <div className="rounded-lg border border-dashed border-black/15 bg-paper/50 px-2.5 py-2.5 text-center text-[12px] leading-snug text-ink/70">
            {column.backstage}
          </div>
          {mode === "as_is" &&
            showStumbles &&
            backstageStumbles.map((stumble) => (
              <StumbleMarker key={stumble.id} stumble={stumble} visible />
            ))}
        </div>
      )}
    </div>
  );
}

export function ServiceBlueprint({
  blueprint,
  zoomLevel,
  mode = "as_is",
  writtenColumnIds = [],
  activeColumnId = null,
  flagsByColumnId = {},
}: ServiceBlueprintProps) {
  const { content } = useNoteState();
  const columns = getColumnsForZoom(blueprint, zoomLevel);
  const stumbles = getStumbles(blueprint);
  const visibleStumbles = getVisibleStumbles(stumbles, zoomLevel);
  const showBackstage = zoomLevel >= 3;
  const showStumbles = mode === "as_is" && zoomLevel >= 2;
  const reducedMotion = useReducedMotion(content.ui.motion.respectReducedMotion);
  const transitionClass = reducedMotion ? "" : "transition-all duration-300";

  return (
    <div className={`overflow-x-auto ${transitionClass}`}>
      <div className="min-w-max space-y-4">
        <div>
          <p className="mb-2 text-[11px] font-semibold text-ink/50">
            ユーザー行動（表）
            {zoomLevel >= 2 && (
              <span className="ml-2 font-normal text-ink/40">— 時間の流れ →</span>
            )}
          </p>
          <div className="flex items-start gap-1">
            {columns.map((column, index) => {
              const columnStumbles = getStumblesForColumn(visibleStumbles, column.id);
              const isWritten = writtenColumnIds.includes(column.id);
              const isActive = activeColumnId === column.id;

              return (
                <div key={column.id} className="flex items-start gap-1">
                  {index > 0 && <FlowArrow />}
                  <BlueprintColumnCell
                    column={column}
                    index={index}
                    columnStumbles={columnStumbles}
                    showBackstage={false}
                    showStumbles={showStumbles}
                    mode={mode}
                    isWritten={isWritten}
                    isActive={isActive}
                    flag={flagsByColumnId[column.id]}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {showBackstage && (
          <div className={`rounded-lg bg-paper/30 px-3 py-3 ${transitionClass}`}>
            <p className="mb-2 text-[11px] font-semibold text-ink/50">
              裏側（舞台裏）
            </p>
            <div className="flex items-start gap-1">
              {columns.map((column, index) => {
                const backstageStumbles = getStumblesForColumn(
                  visibleStumbles.filter((s) => s.layer === "backstage"),
                  column.id,
                );

                return (
                  <div key={`back-${column.id}`} className="flex items-start gap-1">
                    {index > 0 && <FlowArrow />}
                    <div className="flex w-[128px] shrink-0 flex-col items-stretch">
                      <div className="rounded-lg border border-dashed border-black/15 bg-paper/50 px-2.5 py-2.5 text-center text-[12px] leading-snug text-ink/70">
                        {column.backstage}
                      </div>
                      {showStumbles &&
                        backstageStumbles.map((stumble) => (
                          <StumbleMarker key={stumble.id} stumble={stumble} visible />
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
