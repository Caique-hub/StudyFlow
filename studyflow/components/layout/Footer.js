export default function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-4xl mx-auto p-4 text-sm opacity-75">
        © {new Date().getFullYear()} StudyFlow
      </div>
    </footer>
  );
}
