import type { CaseId } from "@/src/features/interactive-note/content/cases/catalog";

type CaseAccent = {
  accentColor: string;
  icon: string;
};

export const CASE_ACCENTS: Record<CaseId, CaseAccent> = {
  "online-learning": {
    accentColor: "#2c9883",
    icon: "M8 5v14l11-7L8 5z",
  },
  ec: {
    accentColor: "#007aff",
    icon: "M6 6h12l-1.5 9H7.5L6 6zm0 0L5 3H3M9 18a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z",
  },
  chat: {
    accentColor: "#2563a8",
    icon: "M8 10h8M8 14h5M6 4h12a2 2 0 012 2v8a2 2 0 01-2 2H9l-5 3V6a2 2 0 012-2z",
  },
  media: {
    accentColor: "#d97706",
    icon: "M5 5h14v14H5V5zm2 2v10h10V7H7zm2 2h6v2H9V9zm0 3h4v2H9v-2z",
  },
};
