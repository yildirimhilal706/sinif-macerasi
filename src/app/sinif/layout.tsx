import { redirect } from "next/navigation";
import Link from "next/link";
import { getProfileId } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { Avatar, getAvatar } from "@/lib/avatars";
import { logout } from "./actions";

export default async function SinifLayout({ children }: { children: React.ReactNode }) {
  const profileId = await getProfileId();
  if (!profileId) redirect("/profil");

  const profile = await prisma.profile.findUnique({ where: { id: profileId } });
  if (!profile) redirect("/profil");

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-sky-100 to-amber-50">
      <header className="flex items-center justify-between gap-3 border-b-4 border-white bg-white/70 px-4 py-3 backdrop-blur sm:px-8">
        <Link href="/sinif" className="text-xl font-extrabold text-orange-900 sm:text-2xl">
          🎒 Sınıf Macerası
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/sinif/gorevler"
            className="rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-200"
          >
            📋 Görevlerim
          </Link>
          <Link
            href="/sinif/ilerleme"
            className="rounded-full bg-sky-100 px-3 py-1.5 text-sm font-semibold text-sky-800 hover:bg-sky-200"
          >
            🏆 İlerlemem
          </Link>
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm">
            <Avatar def={getAvatar(profile.avatarId)} size={32} />
            <span className="font-semibold text-orange-950">{profile.fullName}</span>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-orange-100 px-3 py-1.5 text-sm font-semibold text-orange-800 hover:bg-orange-200"
            >
              Profili Değiştir
            </button>
          </form>
        </div>
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
