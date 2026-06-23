import { notFound } from "next/navigation";
import { PhasePageView } from "@/src/features/interactive-note/components/phase-view";
import { isCaseId } from "@/src/features/interactive-note/content/cases/catalog";
import { loadContent } from "@/src/features/interactive-note/lib/load-content";
import { isPhaseId } from "@/src/features/interactive-note/lib/note-routes";

type PhasePageProps = {
  params: Promise<{ caseId: string; phaseId: string }>;
};

export default async function PhasePage({ params }: PhasePageProps) {
  const { caseId, phaseId } = await params;

  if (!isCaseId(caseId)) {
    notFound();
  }

  const content = loadContent(caseId);
  if (!isPhaseId(content, phaseId)) {
    notFound();
  }

  return <PhasePageView phaseId={phaseId} />;
}
