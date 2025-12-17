import "./globals.css";
import LayoutShell from "@/components/layout/LayoutShell";
import { TasksProvider } from "@/context/TasksContext";

export const metadata = {
  title: "StudyFlow",
  description: "Tasks + study sessions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <TasksProvider>
          <LayoutShell>{children}</LayoutShell>
        </TasksProvider>
      </body>
    </html>
  );
}
