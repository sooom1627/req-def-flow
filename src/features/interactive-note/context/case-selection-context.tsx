"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CaseId } from "@/src/features/interactive-note/content/cases/catalog";

type CaseSelectionContextValue = {
  selectedCaseId: CaseId | null;
  selectCase: (caseId: CaseId) => void;
  clearCase: () => void;
};

const CaseSelectionContext = createContext<CaseSelectionContextValue | null>(null);

export function CaseSelectionProvider({ children }: { children: ReactNode }) {
  const [selectedCaseId, setSelectedCaseId] = useState<CaseId | null>(null);

  const selectCase = useCallback((caseId: CaseId) => {
    setSelectedCaseId(caseId);
  }, []);

  const clearCase = useCallback(() => {
    setSelectedCaseId(null);
  }, []);

  const value = useMemo(
    () => ({
      selectedCaseId,
      selectCase,
      clearCase,
    }),
    [selectedCaseId, selectCase, clearCase],
  );

  return (
    <CaseSelectionContext.Provider value={value}>
      {children}
    </CaseSelectionContext.Provider>
  );
}

export function useCaseSelection(): CaseSelectionContextValue {
  const context = useContext(CaseSelectionContext);
  if (!context) {
    throw new Error("useCaseSelection must be used within CaseSelectionProvider");
  }
  return context;
}
