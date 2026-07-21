import { redirect } from "next/navigation";
import { getProfileId } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const profileId = await getProfileId();

  if (profileId) {
    const profile = await prisma.profile.findUnique({ where: { id: profileId } });
    if (profile) {
      redirect("/sinif");
    }
  }

  redirect("/profil");
}
