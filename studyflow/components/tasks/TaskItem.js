"use client";

import Link from "next/link";
import { useTasks } from "@/context/TasksContext";
import { isOverdue, isDueToday } from "@/lib/date";

export default function TaskItem({ task, onEdit, isEditing }) {
  const { toggleComplete, deleteTask } = useTasks();

  const overdue = isOverdue(task.dueDate, task.completed);
  const dueToday = isDueToday(task.dueDate, task.completed);

  return (
    <li className={`border rounded p-3 flex flex-col gap-2 ${isEditing ? "ring-2 ring-black/10" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(task.id)}
            />
            <h3 className={`font-medium ${task.completed ? "line-through opacity-70" : ""}`}>
              {task.title}
            </h3>
          </div>

          <div className="text-sm opacity-80 mt-1">
            {task.course ? <span>{task.course}</span> : <span>No course</span>}
            {" • "}
            <span>{task.estimatedMinutes} min</span>
            {task.dueDate ? (
              <>
                {" • "}
                <span>
                  Due: {task.dueDate}
                  {overdue ? " (Overdue)" : dueToday ? " (Today)" : ""}
                </span>
              </>
            ) : null}
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            className="border rounded px-2 py-1 text-sm hover:bg-gray-50"
            href={`/session?taskId=${task.id}`}
          >
            Start
          </Link>

          <button
            className="border rounded px-2 py-1 text-sm hover:bg-gray-50"
            onClick={() => onEdit?.(task.id)}
          >
            Edit
          </button>

          <button
            className="border rounded px-2 py-1 text-sm hover:bg-gray-50"
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="text-xs opacity-70">Priority: {task.priority}</div>
    </li>
  );
}
