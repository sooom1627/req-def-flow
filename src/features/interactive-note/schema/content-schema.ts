import { z } from "zod";

const blueprintColumnSchema = z.object({
  id: z.string(),
  action: z.string(),
  touchpoint: z.string(),
  backstage: z.string(),
});

const stumbleSchema = z.object({
  id: z.string(),
  layer: z.enum(["action", "backstage"]),
  columnId: z.string(),
  label: z.string(),
  fills: z.record(z.string(), z.string()),
});

const planningActionSchema = z.object({
  id: z.string(),
  label: z.string(),
  hint: z.string().optional(),
  nextLabel: z.string().nullable(),
});

const problemSchema = z.object({
  initial: z.string(),
  template: z.string(),
  blanks: z.array(z.string()),
  completeWhen: z.array(z.string()),
});

const blueprintBaseSchema = z.object({
  coarseColumnIds: z.array(z.string()),
  detailColumnIds: z.array(z.string()),
  columns: z.array(blueprintColumnSchema),
});

const asIsBlueprintSchema = blueprintBaseSchema.extend({
  stumbles: z.array(stumbleSchema),
});

const flagSchema = z.object({
  id: z.string(),
  q: z.string(),
});

const writeActionSchema = z.object({
  columnId: z.string(),
  act: z.string(),
  flag: flagSchema.nullable(),
  resolvesStumbleId: z.string().optional(),
});

const zoomExplorePanelCopySchema = z.object({
  zoom2HeaderTitle: z.string(),
  zoom2HeaderBody: z.string(),
  zoom2PromptTitle: z.string(),
  zoom2PromptBody: z.string(),
  zoomDeeperLabel: z.string(),
  zoom3InfoTitle: z.string(),
  zoom3InfoBody: z.string(),
});

const discoveryPanelCopySchema = zoomExplorePanelCopySchema.extend({
  stumbleSelectTitle: z.string(),
  stumbleSelectBody: z.string(),
});

const selectionPanelCopySchema = z.object({
  selectTitle: z.string(),
  selectBody: z.string(),
});

const writePanelCopySchema = zoomExplorePanelCopySchema.extend({
  confirmHeaderTitle: z.string(),
  confirmHeaderBody: z.string(),
  confirmHeaderBodyLast: z.string(),
  confirmTitle: z.string(),
  confirmHint: z.string(),
  confirmHintLast: z.string(),
  flagPreviewPrefix: z.string(),
  allDoneTitle: z.string(),
  allDoneBody: z.string(),
  resolveInlineTemplate: z.string(),
  resolveTableTitle: z.string(),
});

const discoveryLoopPhaseSchema = z.object({
  id: z.string(),
  kind: z.literal("discovery_loop"),
  title: z.string(),
  color: z.string(),
  mode: z.string(),
  output: z.string(),
  asis: z.object({
    narrative: z.string(),
  }),
  actions: z.array(planningActionSchema),
  blueprint: asIsBlueprintSchema,
  panelCopy: discoveryPanelCopySchema,
  problem: problemSchema,
});

const writeBlueprintPhaseSchema = z.object({
  id: z.string(),
  kind: z.literal("write_blueprint"),
  title: z.string(),
  color: z.string(),
  mode: z.string(),
  output: z.string(),
  rule: z.string(),
  toBe: z.object({
    narrative: z.string(),
  }),
  steps: z.array(planningActionSchema),
  blueprint: blueprintBaseSchema,
  writeActions: z.array(writeActionSchema),
  panelCopy: writePanelCopySchema,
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
  panelCopy: selectionPanelCopySchema,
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

const ruleOptionSchema = z.object({
  key: z.string(),
  desc: z.string(),
});

const ruleItemSchema = z.object({
  key: z.string(),
  element: z.string(),
  label: z.string(),
  category: z.enum(["normal", "abnormal"]),
  options: z.array(ruleOptionSchema),
});

const rulesPanelCopySchema = selectionPanelCopySchema.extend({
  normalLabel: z.string(),
  abnormalLabel: z.string(),
});

const rulesPhaseSchema = z.object({
  id: z.string(),
  kind: z.literal("rules"),
  title: z.string(),
  color: z.string(),
  panelCopy: rulesPanelCopySchema,
  rules: z.array(ruleItemSchema),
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
    premise: z.object({
      overview: z.string(),
      challenge: z.string(),
    }),
    intro: z.object({
      term: z.string(),
      plain: z.string(),
    }),
    theme: z.string().optional(),
    sampleNote: z.string().optional(),
  }),
  engine: z.object({
    name: z.string(),
    loop: z.array(z.string()),
    zoomLevels: z.array(z.string()),
    note: z.string(),
  }),
  case: z.object({
    name: z.string(),
    overview: z.string(),
    challenge: z.string(),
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
    labels: z.object({
      addStumble: z.string(),
      addedStumble: z.string(),
      originalChallenge: z.string(),
      discoveredChallenge: z.string(),
      confirmWriteAction: z.string(),
      confirmWriteActionLast: z.string(),
      prevStep: z.string(),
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
export type BlueprintColumn = z.infer<typeof blueprintColumnSchema>;
export type BlueprintBase = z.infer<typeof blueprintBaseSchema>;
export type AsIsBlueprint = z.infer<typeof asIsBlueprintSchema>;
export type PlanningAction = z.infer<typeof planningActionSchema>;
export type Problem = z.infer<typeof problemSchema>;
export type WriteAction = z.infer<typeof writeActionSchema>;
export type WritePanelCopy = z.infer<typeof writePanelCopySchema>;
export type ZoomExplorePanelCopy = z.infer<typeof zoomExplorePanelCopySchema>;
export type DiscoveryPanelCopy = z.infer<typeof discoveryPanelCopySchema>;
export type SelectionPanelCopy = z.infer<typeof selectionPanelCopySchema>;
export type Flag = z.infer<typeof flagSchema>;
export type PhaseKind = Phase["kind"];
