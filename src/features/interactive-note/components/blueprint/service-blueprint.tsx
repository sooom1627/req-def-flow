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

type LaneId = "action" | "touchpoint" | "backstage";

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
  layer: Stumble["layer"],
): Stumble[] {
  return stumbles.filter((s) => s.columnId === columnId && s.layer === layer);
}

function getCellText(column: BlueprintColumn, lane: LaneId): string {
  if (lane === "action") return column.action;
  if (lane === "touchpoint") return column.touchpoint;
  return column.backstage;
}

type LaneLabelProps = {
  label: string;
};

function LaneLabel({ label }: LaneLabelProps) {
  return (
    <div className="flex items-center justify-center rounded-lg bg-black/[0.03] px-1 py-2 text-center text-[10.5px] font-medium tracking-tight text-ink/50">
      {label}
    </div>
  );
}

type BlueprintCellProps = {
  text: string;
  lane: LaneId;
  stumbles: Stumble[];
  showStumbles: boolean;
  mode: "as_is" | "to_be";
  isWritten?: boolean;
  isActive?: boolean;
  flag?: Flag;
};

function BlueprintCell({
  text,
  lane,
  stumbles,
  showStumbles,
  mode,
  isWritten = false,
  isActive = false,
  flag,
}: BlueprintCellProps) {
  const isBackstage = lane === "backstage";
  const baseCell =
    "min-h-[46px] rounded-xl border px-2.5 py-2 text-center text-[12px] leading-snug shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors";

  const cellClass =
    mode === "to_be" && lane === "action" && isActive
      ? `${baseCell} border-primary/30 bg-primary/10 text-ink ring-1 ring-primary/20`
        : mode === "to_be" && lane === "action" && isWritten
          ? `${baseCell} border-black/[0.08] bg-white text-ink/50`
          : mode === "to_be" && lane === "touchpoint" && isActive
            ? `${baseCell} border-primary/25 bg-primary/5 text-ink ring-1 ring-primary/15`
            : isBackstage
              ? `${baseCell} border-dashed border-black/10 bg-white/60 text-ink/60`
              : lane === "touchpoint"
                ? `${baseCell} border-black/[0.08] bg-white/60 text-ink/60`
                : `${baseCell} border-black/[0.12] bg-white text-ink shadow-[0_1px_3px_rgba(0,0,0,0.04)]`;

  return (
    <div className={`flex min-w-0 flex-col items-stretch justify-center ${cellClass}`}>
      <span className="w-full text-center">{text}</span>
      {mode === "as_is" &&
        showStumbles &&
        stumbles.map((stumble) => (
          <StumbleMarker key={stumble.id} stumble={stumble} visible />
        ))}
      {mode === "to_be" && lane === "action" && flag && <FlagMarker flag={flag} />}
    </div>
  );
}

type LineOfVisibilityProps = {
  visible: boolean;
  transitionClass: string;
};

function LineOfVisibility({ visible, transitionClass }: LineOfVisibilityProps) {
  if (!visible) return null;

  return (
    <div
      className={`col-span-full flex items-center gap-2 py-1.5 ${transitionClass}`}
      style={{ gridColumn: "1 / -1" }}
    >
      <div className="h-px flex-1 border-t border-dashed border-black/15" />
      <span className="shrink-0 rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-medium text-ink/40 backdrop-blur-sm">
        可視化のライン (line of visibility)
      </span>
      <div className="h-px flex-1 border-t border-dashed border-black/15" />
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
  const showTouchpoint = zoomLevel >= 2;
  const showBackstage = zoomLevel >= 3;
  const showStumbles = mode === "as_is" && zoomLevel >= 2;
  const reducedMotion = useReducedMotion(content.ui.motion.respectReducedMotion);
  const transitionClass = reducedMotion ? "" : "transition-all duration-300";

  const gridTemplateColumns = `58px repeat(${columns.length}, minmax(0, 1fr))`;

  function renderLaneRow(lane: LaneId, label: string) {
    return (
      <>
        <LaneLabel label={label} />
        {columns.map((column) => {
          const columnStumbles = getStumblesForColumn(
            visibleStumbles,
            column.id,
            lane === "backstage" ? "backstage" : "action",
          );
          const isWritten = writtenColumnIds.includes(column.id);
          const isActive = activeColumnId === column.id;

          return (
            <BlueprintCell
              key={`${lane}-${column.id}`}
              text={getCellText(column, lane)}
              lane={lane}
              stumbles={lane === "touchpoint" ? [] : columnStumbles}
              showStumbles={showStumbles && lane !== "touchpoint"}
              mode={mode}
              isWritten={isWritten}
              isActive={isActive}
              flag={flagsByColumnId[column.id]}
            />
          );
        })}
      </>
    );
  }

  return (
    <div className={`w-full overflow-x-auto rounded-xl bg-white/50 p-4 shadow-sm backdrop-blur-sm ${transitionClass}`}>
      <div
        className="grid w-full min-w-[360px] gap-x-2 gap-y-3"
        style={{ gridTemplateColumns }}
      >
        {zoomLevel >= 2 && (
          <>
            <div />
            {columns.map((column, index) => (
              <div key={`time-${column.id}`} className="min-w-0">
                {index === columns.length - 1 && (
                  <p className="rounded-full px-2 py-0.5 text-right text-[10px] font-medium text-ink/40">
                    時間の流れ →
                  </p>
                )}
              </div>
            ))}
          </>
        )}

        {renderLaneRow("action", "行動")}
        {showTouchpoint && renderLaneRow("touchpoint", "接点")}

        {showBackstage && (
          <>
            <LineOfVisibility visible transitionClass={transitionClass} />
            {renderLaneRow("backstage", "裏側")}
          </>
        )}
      </div>
    </div>
  );
}
