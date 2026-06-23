"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { loadContent } from "@/src/features/interactive-note/lib/load-content";
import type { CaseId } from "@/src/features/interactive-note/content/cases/catalog";
import {
  isAllPhasesDone,
  isPhaseComplete,
  type NoteProgressState,
  type PhaseStatus,
} from "@/src/features/interactive-note/lib/phase-completion";
import {
  getPreviousArtifact,
  type PreviousArtifact,
} from "@/src/features/interactive-note/lib/previous-artifacts";
import { mergeStumbleFills } from "@/src/features/interactive-note/lib/problem-template";
import {
  applyGoBackPlanning,
  applyGoBackReqWrite,
  canGoBackPlanning,
  canGoBackReqWrite,
} from "@/src/features/interactive-note/lib/step-navigation";
import type {
  Content,
  Stumble,
} from "@/src/features/interactive-note/schema/content-schema";

export type { PhaseStatus };

export type ViewMode = "intro" | "lesson" | "complete";

type NoteState = {
  phaseStatuses: Record<string, PhaseStatus>;
  activePhaseId: string;
  viewMode: ViewMode;
  viewPhaseId: string;
  progress: NoteProgressState;
};

type NoteAction =
  | { type: "START_LESSON" }
  | { type: "NAVIGATE_PHASE"; phaseId: string }
  | { type: "ZOOM_DEEPER" }
  | { type: "COMPLETE_PLANNING_ACTION"; actionIndex: number }
  | { type: "CARRY_STUMBLE"; stumble: Stumble }
  | { type: "COMPLETE_PHASE"; phaseId: string }
  | { type: "SET_ACTIVE_PHASE"; phaseId: string }
  | { type: "WRITE_ACTION"; actionIndex: number; flag: { id: string; q: string } | null }
  | { type: "COMPLETE_REQ_WRITE_STEP"; stepIndex: number }
  | { type: "REQ_WRITE_ZOOM_DEEPER" }
  | { type: "DECIDE_ISSUE"; issueId: string; optionKey: string }
  | { type: "UPDATE_RULE"; ruleKey: string; value: string }
  | { type: "GO_BACK_PLANNING" }
  | { type: "GO_BACK_REQ_WRITE" }
  | { type: "RESET_ALL" }
  | { type: "SYNC_ROUTE_INTRO" }
  | { type: "SYNC_ROUTE_PHASE"; phaseId: string }
  | { type: "SYNC_ROUTE_COMPLETE" };

function createInitialProgress(): NoteProgressState {
  return {
    planning: {
      completedActionIndexes: [],
      zoomLevel: 1,
      carriedStumbleIds: [],
      filledBlanks: {},
    },
    reqWrite: {
      completedStepIndexes: [],
      zoomLevel: 1,
      writtenActionIndexes: [],
      flags: [],
    },
    reqDecide: {
      decisions: {},
    },
    rules: {
      values: {},
    },
  };
}

function createInitialState(content: Content): NoteState {
  const firstPhaseId = content.phases[0]?.id ?? "";
  const phaseStatuses: Record<string, PhaseStatus> = {};

  content.phases.forEach((phase, index) => {
    if (index === 0) {
      phaseStatuses[phase.id] = "active";
      return;
    }
    phaseStatuses[phase.id] = "locked";
  });

  return {
    phaseStatuses,
    activePhaseId: firstPhaseId,
    viewMode: "intro",
    viewPhaseId: firstPhaseId,
    progress: createInitialProgress(),
  };
}

function noteReducer(state: NoteState, action: NoteAction, content: Content): NoteState {
  switch (action.type) {
    case "START_LESSON": {
      const firstPhaseId = content.phases[0]?.id ?? "";
      return {
        ...state,
        viewMode: "lesson",
        viewPhaseId: firstPhaseId,
      };
    }

    case "NAVIGATE_PHASE": {
      const status = state.phaseStatuses[action.phaseId];
      if (status === "locked") return state;
      return {
        ...state,
        viewMode: "lesson",
        viewPhaseId: action.phaseId,
      };
    }

    case "ZOOM_DEEPER": {
      const { completedActionIndexes, zoomLevel: current } = state.progress.planning;
      const isDetailActive =
        completedActionIndexes.includes(1) && !completedActionIndexes.includes(2);
      if (!isDetailActive || current >= 3) return state;
      return {
        ...state,
        progress: {
          ...state.progress,
          planning: {
            ...state.progress.planning,
            zoomLevel: (current + 1) as 1 | 2 | 3,
          },
        },
      };
    }

    case "COMPLETE_PLANNING_ACTION": {
      const { actionIndex } = action;
      const { completedActionIndexes, zoomLevel } = state.progress.planning;
      if (completedActionIndexes.includes(actionIndex)) return state;

      if (actionIndex === 2 && zoomLevel < 3) return state;

      const nextCompleted = [...completedActionIndexes, actionIndex];
      let nextZoomLevel = zoomLevel;
      let nextFilledBlanks = state.progress.planning.filledBlanks;
      let nextCarriedStumbleIds = state.progress.planning.carriedStumbleIds;

      if (actionIndex === 0) {
        nextZoomLevel = 1;
      } else if (actionIndex === 1) {
        nextZoomLevel = 2;
      } else if (actionIndex === 2) {
        const planningPhase = content.phases.find((phase) => phase.kind === "discovery_loop");
        if (planningPhase?.kind === "discovery_loop") {
          const stumbles = planningPhase.blueprint.stumbles;
          nextFilledBlanks = {
            ...nextFilledBlanks,
            ...mergeStumbleFills(stumbles),
          };
          nextCarriedStumbleIds = [
            ...new Set([
              ...nextCarriedStumbleIds,
              ...stumbles
                .filter((stumble) => Object.keys(stumble.fills).length > 0)
                .map((stumble) => stumble.id),
            ]),
          ];
        }
      }

      return {
        ...state,
        progress: {
          ...state.progress,
          planning: {
            ...state.progress.planning,
            completedActionIndexes: nextCompleted,
            zoomLevel: nextZoomLevel,
            filledBlanks: nextFilledBlanks,
            carriedStumbleIds: nextCarriedStumbleIds,
          },
        },
      };
    }

    case "CARRY_STUMBLE": {
      if (state.progress.planning.carriedStumbleIds.includes(action.stumble.id)) {
        return state;
      }

      return {
        ...state,
        progress: {
          ...state.progress,
          planning: {
            ...state.progress.planning,
            carriedStumbleIds: [
              ...state.progress.planning.carriedStumbleIds,
              action.stumble.id,
            ],
            filledBlanks: {
              ...state.progress.planning.filledBlanks,
              ...action.stumble.fills,
            },
          },
        },
      };
    }

    case "COMPLETE_PHASE": {
      const phase = content.phases.find((p) => p.id === action.phaseId);
      if (!phase) return state;
      if (state.phaseStatuses[action.phaseId] !== "active") return state;
      if (!isPhaseComplete(phase, state.progress)) return state;

      const phaseIndex = content.phases.findIndex((p) => p.id === action.phaseId);
      const nextPhase = content.phases[phaseIndex + 1];
      const isLastPhase = !nextPhase;

      const phaseStatuses = { ...state.phaseStatuses };
      phaseStatuses[action.phaseId] = "done";

      if (nextPhase) {
        phaseStatuses[nextPhase.id] = "active";
      }

      return {
        ...state,
        phaseStatuses,
        activePhaseId: nextPhase?.id ?? action.phaseId,
        viewPhaseId: nextPhase?.id ?? action.phaseId,
        viewMode: isLastPhase ? "complete" : "lesson",
      };
    }

    case "SET_ACTIVE_PHASE": {
      const status = state.phaseStatuses[action.phaseId];
      if (status === "locked") return state;
      return {
        ...state,
        viewMode: "lesson",
        viewPhaseId: action.phaseId,
      };
    }

    case "REQ_WRITE_ZOOM_DEEPER": {
      const { completedStepIndexes, zoomLevel: current } = state.progress.reqWrite;
      const isDetailActive =
        completedStepIndexes.includes(1) && !completedStepIndexes.includes(2);
      if (!isDetailActive || current >= 3) return state;
      return {
        ...state,
        progress: {
          ...state.progress,
          reqWrite: {
            ...state.progress.reqWrite,
            zoomLevel: (current + 1) as 1 | 2 | 3,
          },
        },
      };
    }

    case "COMPLETE_REQ_WRITE_STEP": {
      const writePhase = content.phases.find((p) => p.kind === "write_blueprint");
      if (!writePhase || writePhase.kind !== "write_blueprint") return state;

      const { stepIndex } = action;
      const { completedStepIndexes, zoomLevel, writtenActionIndexes } =
        state.progress.reqWrite;
      if (completedStepIndexes.includes(stepIndex)) return state;

      if (stepIndex === 2) {
        if (zoomLevel < 3) return state;
        if (writtenActionIndexes.length !== writePhase.writeActions.length) {
          return state;
        }
      }

      const nextCompleted = [...completedStepIndexes, stepIndex];
      let nextZoomLevel = zoomLevel;

      if (stepIndex === 0) {
        nextZoomLevel = 1;
      } else if (stepIndex === 1) {
        nextZoomLevel = 2;
      }

      return {
        ...state,
        progress: {
          ...state.progress,
          reqWrite: {
            ...state.progress.reqWrite,
            completedStepIndexes: nextCompleted,
            zoomLevel: nextZoomLevel,
          },
        },
      };
    }

    case "WRITE_ACTION": {
      if (state.progress.reqWrite.writtenActionIndexes.includes(action.actionIndex)) {
        return state;
      }

      const flags = action.flag
        ? [...state.progress.reqWrite.flags, action.flag]
        : state.progress.reqWrite.flags;

      return {
        ...state,
        progress: {
          ...state.progress,
          reqWrite: {
            ...state.progress.reqWrite,
            writtenActionIndexes: [
              ...state.progress.reqWrite.writtenActionIndexes,
              action.actionIndex,
            ],
            flags,
          },
        },
      };
    }

    case "DECIDE_ISSUE":
      return {
        ...state,
        progress: {
          ...state.progress,
          reqDecide: {
            decisions: {
              ...state.progress.reqDecide.decisions,
              [action.issueId]: action.optionKey,
            },
          },
        },
      };

    case "UPDATE_RULE":
      return {
        ...state,
        progress: {
          ...state.progress,
          rules: {
            values: {
              ...state.progress.rules.values,
              [action.ruleKey]: action.value,
            },
          },
        },
      };

    case "GO_BACK_PLANNING": {
      const planningPhase = content.phases.find((phase) => phase.kind === "discovery_loop");
      if (!planningPhase) return state;
      if (state.phaseStatuses[planningPhase.id] !== "active") return state;
      if (state.viewPhaseId !== state.activePhaseId) return state;

      const nextPlanning = applyGoBackPlanning(state.progress.planning);
      if (!nextPlanning) return state;

      return {
        ...state,
        progress: {
          ...state.progress,
          planning: nextPlanning,
        },
      };
    }

    case "GO_BACK_REQ_WRITE": {
      const writePhase = content.phases.find((phase) => phase.kind === "write_blueprint");
      if (!writePhase || writePhase.kind !== "write_blueprint") return state;
      if (state.phaseStatuses[writePhase.id] !== "active") return state;
      if (state.viewPhaseId !== state.activePhaseId) return state;

      const nextReqWrite = applyGoBackReqWrite(state.progress.reqWrite, writePhase);
      if (!nextReqWrite) return state;

      return {
        ...state,
        progress: {
          ...state.progress,
          reqWrite: nextReqWrite,
        },
      };
    }

    case "RESET_ALL":
      return createInitialState(content);

    case "SYNC_ROUTE_INTRO":
      return {
        ...state,
        viewMode: "intro",
      };

    case "SYNC_ROUTE_PHASE": {
      const status = state.phaseStatuses[action.phaseId];
      if (status === "locked") return state;
      return {
        ...state,
        viewMode: "lesson",
        viewPhaseId: action.phaseId,
      };
    }

    case "SYNC_ROUTE_COMPLETE": {
      if (!isAllPhasesDone(content, state.phaseStatuses)) return state;
      const lastPhaseId = content.phases[content.phases.length - 1]?.id ?? state.viewPhaseId;
      return {
        ...state,
        viewMode: "complete",
        viewPhaseId: lastPhaseId,
      };
    }

    default:
      return state;
  }
}

type NoteContextValue = {
  content: Content;
  state: NoteState;
  viewMode: ViewMode;
  viewPhaseId: string;
  startLesson: () => void;
  navigatePhase: (phaseId: string) => void;
  zoomDeeper: () => void;
  completePlanningAction: (actionIndex: number) => void;
  carryStumble: (stumble: Stumble) => void;
  completePhase: (phaseId: string) => void;
  setActivePhase: (phaseId: string) => void;
  writeAction: (
    actionIndex: number,
    flag: { id: string; q: string } | null,
  ) => void;
  completeReqWriteStep: (stepIndex: number) => void;
  reqWriteZoomDeeper: () => void;
  decideIssue: (issueId: string, optionKey: string) => void;
  decideRule: (ruleKey: string, optionKey: string) => void;
  goBackPlanning: () => void;
  goBackReqWrite: () => void;
  canGoBackPlanning: boolean;
  canGoBackReqWrite: boolean;
  resetAll: () => void;
  syncFromRoute: (route: { view: "intro" } | { view: "phase"; phaseId: string } | { view: "complete" }) => void;
  getPhaseStatus: (phaseId: string) => PhaseStatus;
  getPreviousArtifact: (phaseId: string) => PreviousArtifact | null;
  isAllPhasesDone: boolean;
};

const NoteContext = createContext<NoteContextValue | null>(null);

export function NoteStateProvider({
  children,
  caseId,
}: {
  children: ReactNode;
  caseId: CaseId;
}) {
  const content = useMemo(() => loadContent(caseId), [caseId]);
  const [state, dispatch] = useReducer(
    (s: NoteState, a: NoteAction) => noteReducer(s, a, content),
    content,
    createInitialState,
  );

  const startLesson = useCallback(() => dispatch({ type: "START_LESSON" }), []);
  const navigatePhase = useCallback(
    (phaseId: string) => dispatch({ type: "NAVIGATE_PHASE", phaseId }),
    [],
  );
  const zoomDeeper = useCallback(() => dispatch({ type: "ZOOM_DEEPER" }), []);
  const completePlanningAction = useCallback(
    (actionIndex: number) =>
      dispatch({ type: "COMPLETE_PLANNING_ACTION", actionIndex }),
    [],
  );
  const carryStumble = useCallback(
    (stumble: Stumble) => dispatch({ type: "CARRY_STUMBLE", stumble }),
    [],
  );
  const completePhase = useCallback(
    (phaseId: string) => dispatch({ type: "COMPLETE_PHASE", phaseId }),
    [],
  );
  const setActivePhase = useCallback(
    (phaseId: string) => dispatch({ type: "SET_ACTIVE_PHASE", phaseId }),
    [],
  );
  const writeAction = useCallback(
    (actionIndex: number, flag: { id: string; q: string } | null) =>
      dispatch({ type: "WRITE_ACTION", actionIndex, flag }),
    [],
  );
  const completeReqWriteStep = useCallback(
    (stepIndex: number) =>
      dispatch({ type: "COMPLETE_REQ_WRITE_STEP", stepIndex }),
    [],
  );
  const reqWriteZoomDeeper = useCallback(
    () => dispatch({ type: "REQ_WRITE_ZOOM_DEEPER" }),
    [],
  );
  const decideIssue = useCallback(
    (issueId: string, optionKey: string) =>
      dispatch({ type: "DECIDE_ISSUE", issueId, optionKey }),
    [],
  );
  const decideRule = useCallback(
    (ruleKey: string, optionKey: string) =>
      dispatch({ type: "UPDATE_RULE", ruleKey, value: optionKey }),
    [],
  );
  const resetAll = useCallback(() => dispatch({ type: "RESET_ALL" }), []);
  const syncFromRoute = useCallback(
    (route: { view: "intro" } | { view: "phase"; phaseId: string } | { view: "complete" }) => {
      if (route.view === "intro") {
        dispatch({ type: "SYNC_ROUTE_INTRO" });
        return;
      }
      if (route.view === "phase") {
        dispatch({ type: "SYNC_ROUTE_PHASE", phaseId: route.phaseId });
        return;
      }
      dispatch({ type: "SYNC_ROUTE_COMPLETE" });
    },
    [],
  );
  const goBackPlanning = useCallback(
    () => dispatch({ type: "GO_BACK_PLANNING" }),
    [],
  );
  const goBackReqWrite = useCallback(
    () => dispatch({ type: "GO_BACK_REQ_WRITE" }),
    [],
  );

  const planningPhaseId = useMemo(
    () => content.phases.find((phase) => phase.kind === "discovery_loop")?.id ?? "",
    [content.phases],
  );
  const writePhaseId = useMemo(
    () => content.phases.find((phase) => phase.kind === "write_blueprint")?.id ?? "",
    [content.phases],
  );

  const canGoBackPlanningValue = useMemo(
    () =>
      canGoBackPlanning(state.progress.planning, {
        phaseStatus: state.phaseStatuses[planningPhaseId] ?? "locked",
        viewPhaseId: state.viewPhaseId,
        activePhaseId: state.activePhaseId,
      }),
    [
      state.progress.planning,
      state.phaseStatuses,
      state.viewPhaseId,
      state.activePhaseId,
      planningPhaseId,
    ],
  );

  const canGoBackReqWriteValue = useMemo(
    () =>
      canGoBackReqWrite(state.progress.reqWrite, {
        phaseStatus: state.phaseStatuses[writePhaseId] ?? "locked",
        viewPhaseId: state.viewPhaseId,
        activePhaseId: state.activePhaseId,
      }),
    [
      state.progress.reqWrite,
      state.phaseStatuses,
      state.viewPhaseId,
      state.activePhaseId,
      writePhaseId,
    ],
  );

  const getPhaseStatus = useCallback(
    (phaseId: string) => state.phaseStatuses[phaseId] ?? "locked",
    [state.phaseStatuses],
  );

  const getPreviousArtifactForPhase = useCallback(
    (phaseId: string) => getPreviousArtifact(content, phaseId, state.progress),
    [content, state.progress],
  );

  const allPhasesDone = useMemo(
    () => isAllPhasesDone(content, state.phaseStatuses),
    [content, state.phaseStatuses],
  );

  const value = useMemo(
    () => ({
      content,
      state,
      viewMode: state.viewMode,
      viewPhaseId: state.viewPhaseId,
      startLesson,
      navigatePhase,
      zoomDeeper,
      completePlanningAction,
      carryStumble,
      completePhase,
      setActivePhase,
      writeAction,
      completeReqWriteStep,
      reqWriteZoomDeeper,
      decideIssue,
      decideRule,
      goBackPlanning,
      goBackReqWrite,
      canGoBackPlanning: canGoBackPlanningValue,
      canGoBackReqWrite: canGoBackReqWriteValue,
      resetAll,
      syncFromRoute,
      getPhaseStatus,
      getPreviousArtifact: getPreviousArtifactForPhase,
      isAllPhasesDone: allPhasesDone,
    }),
    [
      content,
      state,
      startLesson,
      navigatePhase,
      zoomDeeper,
      completePlanningAction,
      carryStumble,
      completePhase,
      setActivePhase,
      writeAction,
      completeReqWriteStep,
      reqWriteZoomDeeper,
      decideIssue,
      decideRule,
      goBackPlanning,
      goBackReqWrite,
      canGoBackPlanningValue,
      canGoBackReqWriteValue,
      resetAll,
      syncFromRoute,
      getPhaseStatus,
      getPreviousArtifactForPhase,
      allPhasesDone,
    ],
  );

  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
}

export function useNoteState(): NoteContextValue {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error("useNoteState must be used within NoteStateProvider");
  }
  return context;
}
