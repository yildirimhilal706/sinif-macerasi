"use client";

import { useState, useTransition } from "react";
import type { DailyTask } from "@/lib/dailyTasks";
import { toggleTask } from "@/app/sinif/gorevler/actions";

export function TaskItem({
  task,
  dateKey,
  initialCompleted,
}: {
  task: DailyTask;
  dateKey: string;
  initialCompleted: boolean;
}) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [pending, startTransition] = useTransition();

  function handleToggle() {
    const optimistic = !completed;
    setCompleted(optimistic);
    startTransition(async () => {
      const actual = await toggleTask(dateKey, task.id);
      setCompleted(actual);
    });
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={pending}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition-colors disabled:cursor-wait ${
        completed ? "border-green-300 bg-green-50" : "border-slate-200 bg-white hover:border-sky-300"
      }`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${
          completed ? "border-green-500 bg-green-500 text-white" : "border-slate-300 text-transparent"
        }`}
      >
        ✓
      </span>
      <span className="text-xl">{task.emoji}</span>
      <span className={`flex-1 font-medium ${completed ? "text-green-800 line-through" : "text-sky-950"}`}>
        {task.label}
      </span>
    </button>
  );
}
