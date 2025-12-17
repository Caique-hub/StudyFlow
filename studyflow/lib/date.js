export function todayISO() {
  // YYYY-MM-DD in local time
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isOverdue(dueDateISO, completed) {
  if (completed) return false;
  if (!dueDateISO) return false;
  return dueDateISO < todayISO();
}

export function isDueToday(dueDateISO, completed) {
  if (completed) return false;
  if (!dueDateISO) return false;
  return dueDateISO === todayISO();
}
