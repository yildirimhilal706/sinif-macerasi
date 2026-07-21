import { prisma } from "@/lib/prisma";

export type UnitProgressMap = Record<number, { stars: number; completed: boolean }>;

export async function getSubjectProgress(
  profileId: string,
  subjectSlug: string
): Promise<UnitProgressMap> {
  const rows = await prisma.unitProgress.findMany({
    where: { profileId, subject: subjectSlug },
  });

  const map: UnitProgressMap = {};
  for (const row of rows) {
    map[row.unitNumber] = { stars: row.stars, completed: row.completedAt !== null };
  }
  return map;
}

export function isUnitUnlocked(unitNumber: number, progress: UnitProgressMap): boolean {
  if (unitNumber === 1) return true;
  return progress[unitNumber - 1]?.completed ?? false;
}

export async function saveUnitCompletion(
  profileId: string,
  subjectSlug: string,
  unitNumber: number,
  stars: number
) {
  const existing = await prisma.unitProgress.findUnique({
    where: {
      profileId_subject_unitNumber: {
        profileId,
        subject: subjectSlug,
        unitNumber,
      },
    },
  });

  const bestStars = Math.max(stars, existing?.stars ?? 0);

  await prisma.unitProgress.upsert({
    where: {
      profileId_subject_unitNumber: {
        profileId,
        subject: subjectSlug,
        unitNumber,
      },
    },
    create: {
      profileId,
      subject: subjectSlug,
      unitNumber,
      stars: bestStars,
      completedAt: new Date(),
    },
    update: {
      stars: bestStars,
      completedAt: new Date(),
    },
  });
}
