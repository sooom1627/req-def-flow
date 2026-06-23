"use client";

import type { ReactNode } from "react";
import type { Content } from "@/src/features/interactive-note/schema/content-schema";
import { DiscoveryLoopPhaseFooter } from "@/src/features/interactive-note/components/phases/discovery-loop-phase";
import { MockupPhaseFooter } from "@/src/features/interactive-note/components/phases/mockup-phase";
import { ResolveIssuesPhaseFooter } from "@/src/features/interactive-note/components/phases/resolve-issues-phase";
import { RulesPhaseFooter } from "@/src/features/interactive-note/components/phases/rules-phase";
import { WriteBlueprintPhaseFooter } from "@/src/features/interactive-note/components/phases/write-blueprint-phase";

type PhasePanelFooterProps = {
  phase: Content["phases"][number];
};

export function PhasePanelFooter({ phase }: PhasePanelFooterProps): ReactNode {
  switch (phase.kind) {
    case "discovery_loop":
      return <DiscoveryLoopPhaseFooter phase={phase} />;
    case "write_blueprint":
      return <WriteBlueprintPhaseFooter phase={phase} />;
    case "resolve_issues":
      return <ResolveIssuesPhaseFooter phase={phase} />;
    case "mockup":
      return <MockupPhaseFooter phase={phase} />;
    case "rules":
      return <RulesPhaseFooter phase={phase} />;
    default: {
      const _exhaustive: never = phase;
      return _exhaustive;
    }
  }
}
