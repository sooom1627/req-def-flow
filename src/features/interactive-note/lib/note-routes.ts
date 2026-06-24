import {
  isCaseId,
  type CaseId,
} from "@/src/features/interactive-note/content/cases/catalog";
import type { Content } from "@/src/features/interactive-note/schema/content-schema";

export function homePath(): string {
  return "/";
}

export function noteIntroPath(caseId: CaseId): string {
  return `/note/${caseId}`;
}

export function notePhasePath(caseId: CaseId, phaseId: string): string {
  return `/note/${caseId}/${phaseId}`;
}

export function noteCompletePath(caseId: CaseId): string {
  return `/note/${caseId}/complete`;
}

export function isPhaseId(content: Content, phaseId: string): boolean {
  return content.phases.some((phase) => phase.id === phaseId);
}

export type ParsedNoteRoute =
  | { type: "home" }
  | { type: "intro"; caseId: CaseId }
  | { type: "phase"; caseId: CaseId; phaseId: string }
  | { type: "complete"; caseId: CaseId }
  | { type: "invalid" };

export function parseNoteRoute(pathname: string): ParsedNoteRoute {
  if (pathname === "/") {
    return { type: "home" };
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] !== "note" || segments.length < 2) {
    return { type: "invalid" };
  }

  const caseId = segments[1];
  if (!isCaseId(caseId)) {
    return { type: "invalid" };
  }

  if (segments.length === 2) {
    return { type: "intro", caseId };
  }

  if (segments.length === 3 && segments[2] === "complete") {
    return { type: "complete", caseId };
  }

  if (segments.length === 3) {
    return { type: "phase", caseId, phaseId: segments[2] };
  }

  return { type: "invalid" };
}
