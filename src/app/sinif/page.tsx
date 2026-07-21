import Link from "next/link";
import { SUBJECTS } from "@/lib/content";
import { TeacherPortrait } from "@/components/TeacherPortrait";
import { getDailyTasks, todayDateKey } from "@/lib/dailyTasks";
import { getCompletedTaskIds } from "@/lib/dailyTaskProgress";
import { getProfileId } from "@/lib/session";

export default async function SinifPage() {
  const dateKey = todayDateKey();
  const tasks = getDailyTasks(dateKey);
  const profileId = await getProfileId();
  const completedIds = profileId ? await getCompletedTaskIds(profileId, dateKey) : new Set<string>();
  const completedCount = tasks.filter((t) => completedIds.has(t.id)).length;

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-10 sm:px-8">
      <div className="mb-10 max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold text-sky-950 sm:text-4xl">Sınıfa Hoş Geldin!</h1>
        <p className="mt-2 text-lg text-sky-900/70">
          Duvarları rengarenk, panoları resim dolu sınıfımızda beş öğretmenimiz var. Bugün hangi dersi öğrenmek
          istersin?
        </p>
      </div>

      <Link
        href="/sinif/gorevler"
        className="mb-10 flex w-full max-w-4xl items-center justify-between gap-4 rounded-3xl border-4 border-white bg-emerald-50 p-5 shadow-md transition-all hover:-translate-y-0.5 hover:shadow-xl"
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">📋</span>
          <div>
            <h2 className="text-lg font-bold text-emerald-900">Günlük Görevlerim</h2>
            <p className="text-sm text-emerald-800/70">{completedCount} / {tasks.length} görev tamamlandı · her gün yenilenir</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-500 px-4 py-1.5 text-sm font-bold text-white">
          Görevlere Git
        </span>
      </Link>

      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
        {SUBJECTS.map((subject) => (
          <Link
            key={subject.slug}
            href={`/sinif/${subject.slug}`}
            className="group flex items-center gap-4 rounded-3xl border-4 border-white bg-white/70 p-5 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <TeacherPortrait teacher={subject.teacher} variant={subject.slug} size={90} />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">{subject.name}</p>
              <h2 className="text-xl font-bold text-sky-950">{subject.teacher.name}</h2>
              <p className="mt-1 text-sm text-sky-900/70">{subject.units.length} ünite</p>
              <span className="mt-2 inline-block rounded-full bg-sky-500 px-4 py-1.5 text-sm font-bold text-white group-hover:bg-sky-600">
                Derse Başla
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
