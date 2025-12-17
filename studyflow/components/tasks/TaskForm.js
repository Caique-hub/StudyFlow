"use client";

import { useEffect, useState } from "react";
import { useTasks } from "@/context/TasksContext";

const EMPTY_FORM = {
  title: "",
  course: "",
  estimatedMinutes: 25,
  dueDate: "",
  priority: "medium",
};

export default function TaskForm({ editingTask, onDoneEditing }) {
  const { addTask, updateTask } = useTasks();

  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  const isEditing = Boolean(editingTask);

  // When user clicks Edit on a task, load that task into the form.
  useEffect(() => {
    if (!editingTask) return;

    setForm({
      title: editingTask.title || "",
      course: editingTask.course || "",
      estimatedMinutes: editingTask.estimatedMinutes || 25,
      dueDate: editingTask.dueDate || "",
      priority: editingTask.priority || "medium",
    });

    setError("");
  }, [editingTask]);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate(f) {
    if (!f.title.trim()) return "Title is required.";
    const mins = Number(f.estimatedMinutes);
    if (Number.isNaN(mins) || mins < 5) return "Estimated minutes must be at least 5.";
    return "";
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const msg = validate(form);
    if (msg) {
      setError(msg);
      return;
    }

    if (isEditing) {
      updateTask(editingTask.id, {
        title: form.title.trim(),
        course: form.course.trim(),
        estimatedMinutes: Number(form.estimatedMinutes),
        dueDate: form.dueDate,
        priority: form.priority,
      });

      onDoneEditing?.();
      setForm(EMPTY_FORM);
      return;
    }

    const ok = addTask(form);
    if (!ok) {
      setError("Title is required.");
      return;
    }

    // nice UX: keep course, reset rest
    setForm((prev) => ({
      ...EMPTY_FORM,
      course: prev.course,
    }));
  }

  function cancelEdit() {
    setError("");
    setForm(EMPTY_FORM);
    onDoneEditing?.();
  }

  return (
    <form onSubmit={handleSubmit} className="border rounded p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">{isEditing ? "Edit Task" : "Add Task"}</h2>
        {isEditing ? (
          <button
            type="button"
            className="text-sm hover:underline"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        ) : null}
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Task title</label>
        <input
          className="w-full border rounded p-2"
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="e.g., Finish Chapter 5 notes"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-sm font-medium">Course</label>
          <input
            className="w-full border rounded p-2"
            value={form.course}
            onChange={(e) => updateField("course", e.target.value)}
            placeholder="e.g., Web Dev II"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Estimated minutes</label>
          <input
            type="number"
            min="5"
            step="5"
            className="w-full border rounded p-2"
            value={form.estimatedMinutes}
            onChange={(e) => updateField("estimatedMinutes", e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Due date</label>
          <input
            type="date"
            className="w-full border rounded p-2"
            value={form.dueDate}
            onChange={(e) => updateField("dueDate", e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Priority</label>
          <select
            className="w-full border rounded p-2"
            value={form.priority}
            onChange={(e) => updateField("priority", e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="flex gap-2">
        <button className="border rounded px-3 py-2 text-sm hover:bg-gray-50" type="submit">
          {isEditing ? "Save Changes" : "Add Task"}
        </button>

        {isEditing ? (
          <button
            type="button"
            className="border rounded px-3 py-2 text-sm hover:bg-gray-50"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
