import { notFound, redirect } from "next/navigation";
import { getSubject, getUnit } from "@/lib/content";
import { getProfileId } from "@/lib/session";
import { getSubjectProgress, isUnitUnlocked } from "@/lib/progress";
import { UnitRunner } from "./UnitRunner";

export default async function UnitPage({
  params,
}: {
  params: Promise<{ subject: string; unit: string }>;
}) {
  const { subject: subjectSlug, unit: unitParam } = await params;
  const subject = getSubject(subjectSlug);
  const unitNumber = Number(unitParam);
  const unit = subject && getUnit(subjectSlug, unitNumber);

  if (!subject || !unit || unit.topic === null) notFound();

  const profileId = await getProfileId();
  if (!profileId) redirect("/profil");

  const progress = await getSubjectProgress(profileId, subject.slug);
  if (!isUnitUnlocked(unitNumber, progress)) {
    redirect(`/sinif/${subject.slug}`);
  }

  return <UnitRunner subject={subject} unit={unit} />;
}
