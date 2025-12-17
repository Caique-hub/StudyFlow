"use client";

import Link from "next/link";
import { useMemo } from "react";
import StatsCard from "@/components/ui/StatsCard";
import { useTasks } from "@/context/TasksContext";
import { isDueToday, isOverdue } from "@/lib/date";

export default function HomePage() {
  const { tasks } = useTasks();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const dueToday = tasks.filter((t) => isDueToday(t.dueDate, t.completed)).length;
    const overdue = tasks.filter((t) => isOverdue(t.dueDate, t.completed)).length;

    const upcoming = tasks
      .filter((t) => !t.completed && t.dueDate)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 5);

    const overdueList = tasks
      .filter((t) => isOverdue(t.dueDate, t.completed))
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 5);

    return { total, completed, dueToday, overdue, upcoming, overdueList };
  }, [tasks]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="opacity-80">Quick overview of your tasks.</p>
        </div>

        <Link className="border rounded px-3 py-2 hover:bg-gray-50" href="/tasks">
          Manage Tasks
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatsCard label="Total Tasks" value={stats.total} />
        <StatsCard label="Completed" value={stats.completed} />
        <StatsCard label="Due Today" value={stats.dueToday} />
        <StatsCard label="Overdue" value={stats.overdue} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="border rounded p-4">
          <h2 className="font-semibold mb-3">Upcoming</h2>
          {stats.upcoming.length === 0 ? (
            <p className="opacity-75 text-sm">No upcoming tasks with due dates.</p>
          ) : (
            <ul className="space-y-2">
              {stats.upcoming.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium">{t.title}</div>
                    <div className="text-sm opacity-75">{t.course || "No course"}</div>
                  </div>
                  <div className="text-sm opacity-75">{t.dueDate}</div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border rounded p-4">
          <h2 className="font-semibold mb-3">Overdue</h2>
          {stats.overdueList.length === 0 ? (
            <p className="opacity-75 text-sm">No overdue tasks. Nice.</p>
          ) : (
            <ul className="space-y-2">
              {stats.overdueList.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium">{t.title}</div>
                    <div className="text-sm opacity-75">{t.course || "No course"}</div>
                  </div>
                  <div className="text-sm text-red-600">{t.dueDate}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
