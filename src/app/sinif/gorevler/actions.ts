"use server";

import { getProfileId } from "@/lib/session";
import { toggleTaskCompletion } from "@/lib/dailyTaskProgress";
import { revalidatePath } from "next/cache";

export async function toggleTask(dateKey: string, taskId: string): Promise<boolean> {
  const profileId = await getProfileId();
  if (!profileId) return false;

  const nowCompleted = await toggleTaskCompletion(profileId, dateKey, taskId);
  revalidatePath("/sinif/gorevler");
  revalidatePath("/sinif");
  return nowCompleted;
}
