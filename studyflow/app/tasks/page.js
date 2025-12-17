"use client";

import { useMemo, useState } from "react";
import { useTasks } from "@/context/TasksContext";
import TaskForm from "@/components/tasks/TaskForm";
import FilterBar from "@/components/tasks/FilterBar";
import TaskList from "@/components/tasks/TaskList";

export default function TasksPage() {
  const { tasks } = useTasks();

  const [filter, setFilter] = useState({
    course: "all",
    showCompleted: true,
    sort: "dueDate",
  });

  const [editingTaskId, setEditingTaskId] = useState(null);

  const editingTask = useMemo(
    () => tasks.find((t) => t.id === editingTaskId) || null,
    [tasks, editingTaskId]
  );

  const visibleTasks = useMemo(() => {
    const filtered = tasks
      .filter((t) => (filter.course === "all" ? true : t.course === filter.course))
      .filter((t) => (filter.showCompleted ? true : !t.completed));

    const sorted = [...filtered].sort((a, b) => {
      if (filter.sort === "createdAt") return b.createdAt - a.createdAt;

      if (filter.sort === "priority") {
        const rank = { high: 3, medium: 2, low: 1 };
        return (rank[b.priority] || 0) - (rank[a.priority] || 0);
      }

      const aDate = a.dueDate || "9999-12-31";
      const bDate = b.dueDate || "9999-12-31";
      return aDate.localeCompare(bDate);
    });

    return sorted;
  }, [tasks, filter]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Tasks</h1>

      <TaskForm
        editingTask={editingTask}
        onDoneEditing={() => setEditingTaskId(null)}
      />

      <FilterBar tasks={tasks} filter={filter} setFilter={setFilter} />

      <TaskList
        tasks={visibleTasks}
        onEdit={(taskId) => setEditingTaskId(taskId)}
        editingTaskId={editingTaskId}
      />
    </div>
  );
}
