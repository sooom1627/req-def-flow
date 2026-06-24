import { notFound } from "next/navigation";
import { NoteLayoutClient } from "@/src/features/interactive-note/components/note-layout-client";
import { isCaseId } from "@/src/features/interactive-note/content/cases/catalog";

type NoteLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ caseId: string }>;
};

export default async function NoteLayout({ children, params }: NoteLayoutProps) {
  const { caseId } = await params;

  if (!isCaseId(caseId)) {
    notFound();
  }

  return <NoteLayoutClient caseId={caseId}>{children}</NoteLayoutClient>;
}
