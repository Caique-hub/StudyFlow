import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">StudyFlow</h1>

      <p className="opacity-80">
        A simple task manager with focused study sessions.
      </p>

      <div className="flex gap-3">
        <Link
          href="/tasks"
          className="border rounded px-3 py-2 hover:bg-gray-50"
        >
          Go to Tasks
        </Link>

        <Link
          href="/session"
          className="border rounded px-3 py-2 hover:bg-gray-50"
        >
          Go to Session
        </Link>
      </div>
    </div>
  );
}
