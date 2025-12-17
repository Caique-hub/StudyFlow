import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b">
      <nav className="max-w-4xl mx-auto p-4 flex items-center justify-between">
        <Link href="/" className="font-semibold">
          StudyFlow
        </Link>

        <div className="flex gap-4 text-sm">
          <Link href="/tasks" className="hover:underline">Tasks</Link>
          <Link href="/session" className="hover:underline">Session</Link>
          <Link href="/about" className="hover:underline">About</Link>
        </div>
      </nav>
    </header>
  );
}
