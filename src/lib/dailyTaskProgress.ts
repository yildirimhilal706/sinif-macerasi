import { prisma } from "@/lib/prisma";

export async function getCompletedTaskIds(profileId: string, dateKey: string): Promise<Set<string>> {
  const rows = await prisma.dailyTaskCompletion.findMany({
    where: { profileId, date: dateKey },
    select: { taskId: true },
  });
  return new Set(rows.map((r) => r.taskId));
}

export async function toggleTaskCompletion(profileId: string, dateKey: string, taskId: string): Promise<boolean> {
  const existing = await prisma.dailyTaskCompletion.findUnique({
    where: {
      profileId_date_taskId: { profileId, date: dateKey, taskId },
    },
  });

  if (existing) {
    await prisma.dailyTaskCompletion.delete({ where: { id: existing.id } });
    return false;
  }

  await prisma.dailyTaskCompletion.create({
    data: { profileId, date: dateKey, taskId },
  });
  return true;
}
