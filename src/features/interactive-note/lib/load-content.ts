import {
  CASE_CATALOG,
  getCaseRawContent,
  isCaseId,
  type CaseCatalogEntry,
  type CaseId,
} from "@/src/features/interactive-note/content/cases/catalog";
import {
  contentSchema,
  type Content,
} from "@/src/features/interactive-note/schema/content-schema";

const contentCache = new Map<CaseId, Content>();

export function listCases(): CaseCatalogEntry[] {
  return CASE_CATALOG;
}

export function loadContent(caseId: CaseId): Content {
  const cached = contentCache.get(caseId);
  if (cached) return cached;

  const raw = getCaseRawContent(caseId);
  const result = contentSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Invalid content for case "${caseId}": ${result.error.issues.map((i) => i.message).join(", ")}`,
    );
  }

  contentCache.set(caseId, result.data);
  return result.data;
}

export function parseCaseId(value: string): CaseId | null {
  return isCaseId(value) ? value : null;
}
