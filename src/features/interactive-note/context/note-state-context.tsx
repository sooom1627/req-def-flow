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
import {
  isPhaseComplete,
  type NoteProgressState,
} from "@/src/features/interactive-note/lib/phase-completion";
import type {
  Content,
  Stumble,
} from "@/src/features/interactive-note/schema/content-schema";

export type PhaseStatus = "locked" | "active" | "done";

type NoteState = {
  phaseStatuses: Record<string, PhaseStatus>;
  activePhaseId: string;
  expandedPhaseIds: string[];
  progress: NoteProgressState;
};

type NoteAction =
  | { type: "ZOOM_DEEPER" }
  | { type: "COMPLETE_PLANNING_ACTION"; actionIndex: number }
  | { type: "CARRY_STUMBLE"; stumble: Stumble }
  | { type: "COMPLETE_PHASE"; phaseId: string }
  | { type: "EXPAND_PHASE"; phaseId: string }
  | { type: "COLLAPSE_PHASE"; phaseId: string }
  | { type: "SET_ACTIVE_PHASE"; phaseId: string }
  | { type: "WRITE_ACTION"; actionIndex: number; flag: { id: string; q: string } | null }
  | { type: "DECIDE_ISSUE"; issueId: string; optionKey: string }
  | { type: "UPDATE_RULE"; ruleKey: string; value: string }
  | { type: "RESET_ALL" };

function createInitialProgress(content: Content): NoteProgressState {
  const rulesPhase = content.phases.find((p) => p.kind === "rules");
  const ruleValues: Record<string, string> = {};

  if (rulesPhase && rulesPhase.kind === "rules") {
    for (const rule of rulesPhase.rules) {
      ruleValues[rule.key] = rule.default;
    }
  }

  return {
    planning: {
      completedActionIndexes: [],
      zoomLevel: 1,
      carriedStumbleIds: [],
      filledBlanks: {},
    },
    reqWrite: {
      writtenActionIndexes: [],
      flags: [],
    },
    reqDecide: {
      decisions: {},
    },
    rules: {
      values: ruleValues,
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
    expandedPhaseIds: [],
    progress: createInitialProgress(content),
  };
}

function noteReducer(state: NoteState, action: NoteAction, content: Content): NoteState {
  switch (action.type) {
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

      if (actionIndex === 0) {
        nextZoomLevel = 1;
      } else if (actionIndex === 1) {
        nextZoomLevel = 2;
      }

      return {
        ...state,
        progress: {
          ...state.progress,
          planning: {
            ...state.progress.planning,
            completedActionIndexes: nextCompleted,
            zoomLevel: nextZoomLevel,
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

      const phaseStatuses = { ...state.phaseStatuses };
      phaseStatuses[action.phaseId] = "done";

      if (nextPhase) {
        phaseStatuses[nextPhase.id] = "active";
      }

      return {
        ...state,
        phaseStatuses,
        activePhaseId: nextPhase?.id ?? action.phaseId,
        expandedPhaseIds: state.expandedPhaseIds.filter(
          (id) => id !== action.phaseId,
        ),
      };
    }

    case "EXPAND_PHASE":
      if (state.expandedPhaseIds.includes(action.phaseId)) return state;
      return {
        ...state,
        expandedPhaseIds: [...state.expandedPhaseIds, action.phaseId],
        activePhaseId: action.phaseId,
      };

    case "COLLAPSE_PHASE":
      return {
        ...state,
        expandedPhaseIds: state.expandedPhaseIds.filter(
          (id) => id !== action.phaseId,
        ),
      };

    case "SET_ACTIVE_PHASE": {
      const status = state.phaseStatuses[action.phaseId];
      if (status === "locked") return state;
      return { ...state, activePhaseId: action.phaseId };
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

    case "RESET_ALL":
      return createInitialState(content);

    default:
      return state;
  }
}

type NoteContextValue = {
  content: Content;
  state: NoteState;
  zoomDeeper: () => void;
  completePlanningAction: (actionIndex: number) => void;
  carryStumble: (stumble: Stumble) => void;
  completePhase: (phaseId: string) => void;
  expandPhase: (phaseId: string) => void;
  collapsePhase: (phaseId: string) => void;
  setActivePhase: (phaseId: string) => void;
  writeAction: (
    actionIndex: number,
    flag: { id: string; q: string } | null,
  ) => void;
  decideIssue: (issueId: string, optionKey: string) => void;
  updateRule: (ruleKey: string, value: string) => void;
  resetAll: () => void;
  getPhaseStatus: (phaseId: string) => PhaseStatus;
  isPhaseExpanded: (phaseId: string) => boolean;
};

const NoteContext = createContext<NoteContextValue | null>(null);

export function NoteStateProvider({ children }: { children: ReactNode }) {
  const content = useMemo(() => loadContent(), []);
  const [state, dispatch] = useReducer(
    (s: NoteState, a: NoteAction) => noteReducer(s, a, content),
    content,
    createInitialState,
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
  const expandPhase = useCallback(
    (phaseId: string) => dispatch({ type: "EXPAND_PHASE", phaseId }),
    [],
  );
  const collapsePhase = useCallback(
    (phaseId: string) => dispatch({ type: "COLLAPSE_PHASE", phaseId }),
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
  const decideIssue = useCallback(
    (issueId: string, optionKey: string) =>
      dispatch({ type: "DECIDE_ISSUE", issueId, optionKey }),
    [],
  );
  const updateRule = useCallback(
    (ruleKey: string, value: string) =>
      dispatch({ type: "UPDATE_RULE", ruleKey, value }),
    [],
  );
  const resetAll = useCallback(() => dispatch({ type: "RESET_ALL" }), []);

  const getPhaseStatus = useCallback(
    (phaseId: string) => state.phaseStatuses[phaseId] ?? "locked",
    [state.phaseStatuses],
  );

  const isPhaseExpanded = useCallback(
    (phaseId: string) => state.expandedPhaseIds.includes(phaseId),
    [state.expandedPhaseIds],
  );

  const value = useMemo(
    () => ({
      content,
      state,
      zoomDeeper,
      completePlanningAction,
      carryStumble,
      completePhase,
      expandPhase,
      collapsePhase,
      setActivePhase,
      writeAction,
      decideIssue,
      updateRule,
      resetAll,
      getPhaseStatus,
      isPhaseExpanded,
    }),
    [
      content,
      state,
      zoomDeeper,
      completePlanningAction,
      carryStumble,
      completePhase,
      expandPhase,
      collapsePhase,
      setActivePhase,
      writeAction,
      decideIssue,
      updateRule,
      resetAll,
      getPhaseStatus,
      isPhaseExpanded,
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
