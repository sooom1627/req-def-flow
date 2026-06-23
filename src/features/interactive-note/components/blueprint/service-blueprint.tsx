"use client";

import type {
  DiscoveryLoopPhase,
  Stumble,
} from "@/src/features/interactive-note/schema/content-schema";
import { StumbleMarker } from "@/src/features/interactive-note/components/blueprint/stumble-marker";
import { useNoteState } from "@/src/features/interactive-note/context/note-state-context";
import { useReducedMotion } from "@/src/features/interactive-note/hooks/use-reduced-motion";

type ServiceBlueprintProps = {
  phase: DiscoveryLoopPhase;
};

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
  col: number,
): Stumble[] {
  return stumbles.filter((s) => s.col === col);
}

export function ServiceBlueprint({ phase }: ServiceBlueprintProps) {
  const { state, content } = useNoteState();
  const { zoomLevel } = state.progress.planning;
  const { blueprint } = phase;
  const steps = blueprint.stepsByZoom[String(zoomLevel)] ?? [];
  const visibleStumbles = getVisibleStumbles(blueprint.stumbles, zoomLevel);
  const showBackstage = zoomLevel >= 3;
  const reducedMotion = useReducedMotion(content.ui.motion.respectReducedMotion);
  const transitionClass = reducedMotion ? "" : "transition-all duration-300";

  return (
    <div className={`overflow-x-auto ${transitionClass}`}>
      <div className="min-w-max space-y-3">
        <div>
          <p className="mb-2 text-[11px] font-semibold text-ink/50">
            ユーザー行動（表）
          </p>
          <div className="flex gap-2">
            {steps.map((step, index) => {
              const col = index + 1;
              const columnStumbles = getStumblesForColumn(visibleStumbles, col);

              return (
                <div
                  key={`front-${col}-${step}`}
                  className="flex w-[100px] flex-col items-center"
                >
                  <div className="w-full rounded border border-black/10 bg-white px-2 py-2 text-center text-[11px] leading-snug text-ink">
                    {step}
                  </div>
                  {columnStumbles.map((stumble) => (
                    <StumbleMarker
                      key={stumble.id}
                      stumble={stumble}
                      visible={
                        stumble.layer === "action" ||
                        (stumble.layer === "backstage" && showBackstage)
                      }
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {showBackstage && (
          <div className={transitionClass}>
            <p className="mb-2 text-[11px] font-semibold text-ink/50">
              裏側（舞台裏）
            </p>
            <div className="flex gap-2">
              {blueprint.backCells.map((cell, index) => {
                const col = index + 1;
                const backstageStumbles = getStumblesForColumn(
                  visibleStumbles.filter((s) => s.layer === "backstage"),
                  col,
                );

                return (
                  <div
                    key={`back-${col}-${cell}`}
                    className="flex w-[100px] flex-col items-center"
                  >
                    <div className="w-full rounded border border-dashed border-black/15 bg-paper/50 px-2 py-2 text-center text-[11px] leading-snug text-ink/70">
                      {cell}
                    </div>
                    {backstageStumbles.map((stumble) => (
                      <StumbleMarker
                        key={stumble.id}
                        stumble={stumble}
                        visible
                      />
                    ))}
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
