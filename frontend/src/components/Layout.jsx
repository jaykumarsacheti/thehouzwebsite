import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8] font-body">
      <Navbar />
      <main data-testid="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
