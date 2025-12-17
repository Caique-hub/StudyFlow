"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loadTasks, saveTasks } from "@/lib/storage";

const TasksContext = createContext(null);

function normalizeTaskInput(input) {
  return {
    title: input.title?.trim() || "",
    course: input.course?.trim() || "",
    estimatedMinutes: Number(input.estimatedMinutes) || 25,
    dueDate: input.dueDate || "",
    priority: input.priority || "medium",
  };
}

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(input) {
    const clean = normalizeTaskInput(input);
    if (!clean.title) return false;

    const newTask = {
      id: crypto.randomUUID(),
      ...clean,
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setTasks((prev) => [newTask, ...prev]);
    return true;
  }

  function updateTask(id, patch) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, ...patch, updatedAt: Date.now() }
          : t
      )
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: Date.now() }
          : t
      )
    );
  }

  const value = useMemo(
    () => ({ tasks, addTask, updateTask, deleteTask, toggleComplete }),
    [tasks]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used inside TasksProvider");
  return ctx;
}
