import { SUBJECTS } from "@/lib/content";
import { getProfileId } from "@/lib/session";
import { getSubjectProgress } from "@/lib/progress";
import { TeacherPortrait } from "@/components/TeacherPortrait";

export default async function IlerlemePage() {
  const profileId = await getProfileId();

  const subjectsWithProgress = await Promise.all(
    SUBJECTS.map(async (subject) => ({
      subject,
      progress: profileId ? await getSubjectProgress(profileId, subject.slug) : {},
    }))
  );

  const totalUnits = SUBJECTS.reduce((sum, s) => sum + s.units.filter((u) => u.topic !== null).length, 0);
  const totalStars = subjectsWithProgress.reduce(
    (sum, { progress }) => sum + Object.values(progress).reduce((s, p) => s + p.stars, 0),
    0
  );
  const completedUnits = subjectsWithProgress.reduce(
    (sum, { progress }) => sum + Object.values(progress).filter((p) => p.completed).length,
    0
  );

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-10 sm:px-8">
      <div className="mb-8 max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold text-sky-950 sm:text-4xl">İlerleme Karnem</h1>
        <p className="mt-2 text-lg text-sky-900/70">
          {completedUnits} / {totalUnits} ünite tamamlandı · Toplam {totalStars} ★ topladın
        </p>
      </div>

      <div className="flex w-full max-w-3xl flex-col gap-6">
        {subjectsWithProgress.map(({ subject, progress }) => {
          const subjectStars = Object.values(progress).reduce((s, p) => s + p.stars, 0);
          return (
            <div key={subject.slug} className="rounded-3xl border-4 border-white bg-white/80 p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-4">
                <TeacherPortrait teacher={subject.teacher} variant={subject.slug} size={56} />
                <div>
                  <p className="text-sm font-semibold uppercase text-sky-600">{subject.name}</p>
                  <h2 className="text-lg font-bold text-sky-950">{subject.teacher.name}</h2>
                </div>
                <span className="ml-auto rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">
                  {subjectStars} ★
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {subject.units.map((unit) => {
                  const stars = progress[unit.number]?.stars ?? 0;
                  const completed = progress[unit.number]?.completed ?? false;
                  return (
                    <div
                      key={unit.number}
                      className="flex items-center justify-between rounded-xl bg-sky-50/60 px-4 py-2"
                    >
                      <span className="font-medium text-sky-950">
                        {unit.number}. {unit.title}
                      </span>
                      {completed ? (
                        <span aria-label={`${stars} yıldız`}>
                          {[1, 2, 3].map((i) => (
                            <span key={i} className={i <= stars ? "text-amber-400" : "text-slate-200"}>
                              ★
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="text-sm text-slate-400">Henüz tamamlanmadı</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
