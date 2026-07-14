import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import Footer from "./Footer.jsx";

export default function AppLayout() {
  return (
    <div className="min-h-screen">
      <div className="ambient-bg" />
      <Navbar />
      <div className="mx-auto flex max-w-7xl">
        <aside className="sticky top-[61px] hidden h-[calc(100vh-61px)] w-64 shrink-0 overflow-y-auto md:block">
          <Sidebar />
        </aside>
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-6">
          <Outlet />
          <Footer />
        </main>
      </div>
    </div>
  );
}
