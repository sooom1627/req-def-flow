import type { CaseId } from "@/src/features/interactive-note/content/cases/catalog";

type CaseAccent = {
  ring: string;
  surface: string;
  icon: string;
};

export const CASE_ACCENTS: Record<CaseId, CaseAccent> = {
  "online-learning": {
    ring: "border-[#2c9883]/25 bg-[#2c9883]/8 text-[#2c9883]",
    surface: "from-[#2c9883]/6 to-white",
    icon: "M8 5v14l11-7L8 5z",
  },
  ec: {
    ring: "border-primary/25 bg-primary/8 text-primary",
    surface: "from-primary/6 to-white",
    icon: "M6 6h12l-1.5 9H7.5L6 6zm0 0L5 3H3M9 18a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z",
  },
  chat: {
    ring: "border-[#7c5cdb]/25 bg-[#7c5cdb]/8 text-[#7c5cdb]",
    surface: "from-[#7c5cdb]/6 to-white",
    icon: "M8 10h8M8 14h5M6 4h12a2 2 0 012 2v8a2 2 0 01-2 2H9l-5 3V6a2 2 0 012-2z",
  },
  media: {
    ring: "border-[#d97706]/25 bg-[#d97706]/8 text-[#d97706]",
    surface: "from-[#d97706]/6 to-white",
    icon: "M5 5h14v14H5V5zm2 2v10h10V7H7zm2 2h6v2H9V9zm0 3h4v2H9v-2z",
  },
};
