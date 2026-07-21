import { getProfileId } from "@/lib/session";
import { getDailyTasks, todayDateKey } from "@/lib/dailyTasks";
import { getCompletedTaskIds } from "@/lib/dailyTaskProgress";
import { TaskItem } from "@/components/TaskItem";

export default async function GorevlerPage() {
  const dateKey = todayDateKey();
  const tasks = getDailyTasks(dateKey);

  const profileId = await getProfileId();
  const completedIds = profileId ? await getCompletedTaskIds(profileId, dateKey) : new Set<string>();

  const dersTasks = tasks.filter((t) => t.category === "ders");
  const sosyalTasks = tasks.filter((t) => t.category === "sosyal");
  const completedCount = tasks.filter((t) => completedIds.has(t.id)).length;

  const formattedDate = new Date(dateKey).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    weekday: "long",
  });

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-10 sm:px-8">
      <div className="mb-8 max-w-xl text-center">
        <h1 className="text-3xl font-extrabold text-sky-950 sm:text-4xl">📋 Günlük Görevlerim</h1>
        <p className="mt-2 text-lg text-sky-900/70">{formattedDate}</p>
        <p className="mt-1 font-semibold text-sky-700">
          {completedCount} / {tasks.length} görev tamamlandı
        </p>
        <p className="mt-1 text-sm text-sky-900/50">Görevler her gün yenilenir, bu listeler sadece bugün için geçerli.</p>
      </div>

      <div className="w-full max-w-xl">
        <h2 className="mb-3 text-lg font-bold text-sky-900">📚 Derslerden Görevler</h2>
        <div className="mb-8 flex flex-col gap-3">
          {dersTasks.map((task) => (
            <TaskItem key={task.id} task={task} dateKey={dateKey} initialCompleted={completedIds.has(task.id)} />
          ))}
        </div>

        <h2 className="mb-3 text-lg font-bold text-sky-900">🤝 Sosyal Gelişim</h2>
        <div className="flex flex-col gap-3">
          {sosyalTasks.map((task) => (
            <TaskItem key={task.id} task={task} dateKey={dateKey} initialCompleted={completedIds.has(task.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}
