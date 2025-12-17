import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LayoutShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto p-4">{children}</main>
      <Footer />
    </div>
  );
}
