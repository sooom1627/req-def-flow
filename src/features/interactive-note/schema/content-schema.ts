import { z } from "zod";

const stumbleSchema = z.object({
  id: z.string(),
  layer: z.enum(["action", "backstage"]),
  col: z.number(),
  label: z.string(),
  fills: z.record(z.string(), z.string()),
});

const problemSchema = z.object({
  initial: z.string(),
  template: z.string(),
  blanks: z.array(z.string()),
  completeWhen: z.array(z.string()),
});

const discoveryLoopPhaseSchema = z.object({
  id: z.string(),
  kind: z.literal("discovery_loop"),
  title: z.string(),
  color: z.string(),
  mode: z.string(),
  output: z.string(),
  blueprint: z.object({
    stepsByZoom: z.record(z.string(), z.array(z.string())),
    backCells: z.array(z.string()),
    stumbles: z.array(stumbleSchema),
  }),
  problem: problemSchema,
});

const flagSchema = z.object({
  id: z.string(),
  q: z.string(),
});

const writeBlueprintPhaseSchema = z.object({
  id: z.string(),
  kind: z.literal("write_blueprint"),
  title: z.string(),
  color: z.string(),
  mode: z.string(),
  output: z.string(),
  rule: z.string(),
  actions: z.array(
    z.object({
      act: z.string(),
      flag: flagSchema.nullable(),
    }),
  ),
  completeWhen: z.literal("all_written"),
});

const issueOptionSchema = z.object({
  key: z.string(),
  desc: z.string(),
  imageUrl: z.string(),
});

const resolveIssuesPhaseSchema = z.object({
  id: z.string(),
  kind: z.literal("resolve_issues"),
  title: z.string(),
  color: z.string(),
  rule: z.string(),
  issues: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      options: z.array(issueOptionSchema),
    }),
  ),
  completeWhen: z.literal("all_decided"),
});

const mockupPhaseSchema = z.object({
  id: z.string(),
  kind: z.literal("mockup"),
  title: z.string(),
  color: z.string(),
  device: z.string(),
  bindings: z.record(
    z.string(),
    z.object({
      source: z.string(),
      render: z.record(z.string(), z.string()),
    }),
  ),
  referenceSlot: z.object({
    note: z.string(),
    imageUrl: z.string(),
  }),
  completeWhen: z.literal("always"),
});

const rulesPhaseSchema = z.object({
  id: z.string(),
  kind: z.literal("rules"),
  title: z.string(),
  color: z.string(),
  rules: z.array(
    z.object({
      key: z.string(),
      element: z.string(),
      label: z.string(),
      default: z.string(),
      suffix: z.string().optional(),
    }),
  ),
  trace: z.array(
    z.object({
      layer: z.string(),
      from: z.string().optional(),
      value: z.string().optional(),
    }),
  ),
});

export const phaseSchema = z.discriminatedUnion("kind", [
  discoveryLoopPhaseSchema,
  writeBlueprintPhaseSchema,
  resolveIssuesPhaseSchema,
  mockupPhaseSchema,
  rulesPhaseSchema,
]);

export const contentSchema = z.object({
  version: z.string(),
  id: z.string(),
  meta: z.object({
    title: z.string(),
    subtitle: z.string(),
    audience: z.string(),
    value: z.string(),
    intro: z.object({
      term: z.string(),
      plain: z.string(),
    }),
  }),
  engine: z.object({
    name: z.string(),
    loop: z.array(z.string()),
    zoomLevels: z.array(z.string()),
    note: z.string(),
  }),
  case: z.object({
    name: z.string(),
    toBe: z.string(),
    kpi: z.string(),
  }),
  phases: z.array(phaseSchema),
  ui: z.object({
    gating: z.literal("linear"),
    rail: z.object({
      connectedColor: z.string(),
      lockedColor: z.string(),
    }),
    palette: z.object({
      planning: z.string(),
      requirements: z.string(),
      design: z.string(),
      system: z.string(),
      stumble: z.string(),
      paper: z.string(),
      panel: z.string(),
      ink: z.string(),
    }),
    motion: z.object({
      respectReducedMotion: z.boolean(),
    }),
  }),
});

export type Content = z.infer<typeof contentSchema>;
export type Phase = z.infer<typeof phaseSchema>;
export type DiscoveryLoopPhase = z.infer<typeof discoveryLoopPhaseSchema>;
export type WriteBlueprintPhase = z.infer<typeof writeBlueprintPhaseSchema>;
export type ResolveIssuesPhase = z.infer<typeof resolveIssuesPhaseSchema>;
export type MockupPhase = z.infer<typeof mockupPhaseSchema>;
export type RulesPhase = z.infer<typeof rulesPhaseSchema>;
export type Stumble = z.infer<typeof stumbleSchema>;
export type Problem = z.infer<typeof problemSchema>;
export type PhaseKind = Phase["kind"];
