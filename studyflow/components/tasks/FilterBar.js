"use client";

import { useMemo } from "react";

export default function FilterBar({ tasks, filter, setFilter }) {
  const courses = useMemo(() => {
    const set = new Set();
    for (const t of tasks) {
      if (t.course) set.add(t.course);
    }
    return ["all", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [tasks]);

  function update(name, value) {
    setFilter((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="border rounded p-3 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
      <div className="flex flex-col sm:flex-row gap-3">
        <label className="text-sm">
          Course{" "}
          <select
            className="border rounded p-2 ml-2"
            value={filter.course}
            onChange={(e) => update("course", e.target.value)}
          >
            {courses.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All" : c}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          Sort{" "}
          <select
            className="border rounded p-2 ml-2"
            value={filter.sort}
            onChange={(e) => update("sort", e.target.value)}
          >
            <option value="dueDate">Due date</option>
            <option value="createdAt">Newest</option>
            <option value="priority">Priority</option>
          </select>
        </label>
      </div>

      <label className="text-sm flex items-center gap-2">
        <input
          type="checkbox"
          checked={filter.showCompleted}
          onChange={(e) => update("showCompleted", e.target.checked)}
        />
        Show completed
      </label>
    </div>
  );
}
