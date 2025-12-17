import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onEdit, editingTaskId }) {
  if (!tasks.length) {
    return <p className="opacity-75">No tasks yet. Add one above.</p>;
  }

  return (
    <ul className="space-y-3">
      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onEdit={onEdit}
          isEditing={editingTaskId === t.id}
        />
      ))}
    </ul>
  );
}
