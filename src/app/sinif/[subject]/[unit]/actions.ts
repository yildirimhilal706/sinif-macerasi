"use server";

import { getProfileId } from "@/lib/session";
import { saveUnitCompletion } from "@/lib/progress";
import { revalidatePath } from "next/cache";

export async function completeUnit(subjectSlug: string, unitNumber: number, stars: number) {
  const profileId = await getProfileId();
  if (!profileId) return;

  await saveUnitCompletion(profileId, subjectSlug, unitNumber, stars);
  revalidatePath(`/sinif/${subjectSlug}`);
}
