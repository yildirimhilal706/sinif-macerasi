import Link from "next/link";
import { notFound } from "next/navigation";
import { getSubject } from "@/lib/content";
import { getProfileId } from "@/lib/session";
import { getSubjectProgress, isUnitUnlocked } from "@/lib/progress";
import { TeacherPortrait } from "@/components/TeacherPortrait";

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject: subjectSlug } = await params;
  const subject = getSubject(subjectSlug);
  if (!subject) notFound();

  const profileId = await getProfileId();
  const progress = profileId ? await getSubjectProgress(profileId, subject.slug) : {};

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-10 sm:px-8">
      <div className="mb-8 flex max-w-2xl flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <TeacherPortrait teacher={subject.teacher} variant={subject.slug} size={100} />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">{subject.name}</p>
          <h1 className="text-2xl font-extrabold text-sky-950 sm:text-3xl">{subject.teacher.name}</h1>
          <p className="mt-1 text-sky-900/70">{subject.teacher.description}</p>
        </div>
      </div>

      <div className="flex w-full max-w-2xl flex-col gap-4">
        {subject.units.map((unit) => {
          const unlocked = isUnitUnlocked(unit.number, progress);
          const stars = progress[unit.number]?.stars ?? 0;
          const hasContent = unit.topic !== null;
          const clickable = unlocked && hasContent;

          const card = (
            <div
              className={`flex items-center justify-between gap-4 rounded-2xl border-4 p-5 shadow-sm transition-all ${
                clickable
                  ? "border-white bg-white/80 hover:-translate-y-0.5 hover:shadow-lg"
                  : "border-transparent bg-white/40 opacity-70"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-white ${
                    unlocked ? "bg-sky-500" : "bg-slate-400"
                  }`}
                >
                  {unlocked ? unit.number : "🔒"}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-sky-950">{unit.title}</h2>
                  {!unlocked && <p className="text-sm text-slate-500">Önceki üniteyi bitirince açılır</p>}
                  {unlocked && !hasContent && <p className="text-sm text-slate-500">Yakında ekleniyor</p>}
                  {unlocked && hasContent && (
                    <div className="mt-1 flex gap-0.5 text-lg" aria-label={`${stars} yıldız`}>
                      {[1, 2, 3].map((i) => (
                        <span key={i} className={i <= stars ? "text-amber-400" : "text-slate-300"}>
                          ★
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {clickable && (
                <span className="shrink-0 rounded-full bg-sky-500 px-4 py-1.5 text-sm font-bold text-white">
                  {stars > 0 ? "Tekrar Et" : "Başla"}
                </span>
              )}
            </div>
          );

          return clickable ? (
            <Link key={unit.number} href={`/sinif/${subject.slug}/${unit.number}`}>
              {card}
            </Link>
          ) : (
            <div key={unit.number}>{card}</div>
          );
        })}
      </div>
    </div>
  );
}
